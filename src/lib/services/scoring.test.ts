import { describe, expect, it } from 'vitest';
import { instructions, meta, normalization, numbers } from '$lib/config';
import type { clickedItemEventType, CompositionId, Dimension, ImageId } from '$lib/types';
import { getImageIds } from './prepareCompositionService';
import {
	getParticipantNormalizedScoreSum,
	getParticipantScoreSum,
	getScoreSearchString,
	parseScoreSearchParams
} from './prepareRadarService';

const compositionIds = Object.keys(instructions) as CompositionId[];
const dimensions = Object.keys(normalization) as Dimension[];

const pick = (item: ImageId): clickedItemEventType => ({
	type: 'clickedItem',
	item,
	positions: [],
	composition: item.split('-')[0],
	timestamp: 0,
	place: 'remote'
});

/** For every composition, the image with the lowest (or highest) score on `dimension`. */
const extremePicks = (dimension: Dimension, direction: 'min' | 'max') =>
	compositionIds.map((id) => {
		const ids = getImageIds(id, numbers.numberOfImages);
		const sorted = [...ids].sort((a, b) => meta[a][dimension] - meta[b][dimension]);
		return pick(direction === 'min' ? sorted[0] : sorted[sorted.length - 1]);
	});

describe('configuration', () => {
	it('has scores for every image of every composition', () => {
		expect(compositionIds).toHaveLength(numbers.numberOfCompositions);
		for (const id of compositionIds) {
			for (const imageId of getImageIds(id, numbers.numberOfImages)) {
				expect(meta[imageId], imageId).toBeDefined();
			}
		}
	});

	it.each(dimensions)('normalisation of %s matches the lowest and highest possible sum', (dim) => {
		expect(getParticipantScoreSum(extremePicks(dim, 'min'))[dim]).toBe(normalization[dim].min);
		expect(getParticipantScoreSum(extremePicks(dim, 'max'))[dim]).toBe(normalization[dim].max);
	});
});

describe('scoring', () => {
	it('normalises the extremes to 0 and 1', () => {
		for (const dim of dimensions) {
			const low = getParticipantNormalizedScoreSum(
				getParticipantScoreSum(extremePicks(dim, 'min'))
			);
			const high = getParticipantNormalizedScoreSum(
				getParticipantScoreSum(extremePicks(dim, 'max'))
			);
			expect(low[dim]).toBe(0);
			expect(high[dim]).toBe(1);
		}
	});

	it('round-trips scores through the results URL', () => {
		const scores = getParticipantScoreSum(compositionIds.map((id) => pick(`${id}-A` as ImageId)));
		const params = new URLSearchParams(getScoreSearchString(scores));
		expect(parseScoreSearchParams(params)).toEqual(scores);
	});

	it('rejects incomplete result links', () => {
		expect(parseScoreSearchParams(new URLSearchParams('Altruismus=3'))).toBeNull();
	});
});
