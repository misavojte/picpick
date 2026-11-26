import { meta, normalization } from '$lib/config';
import type { clickedItemEventType, Dimension, scoreValuesType } from '$lib/types';

const DIMENSIONS = Object.keys(normalization) as Dimension[];

const zeroScores = (): scoreValuesType =>
	Object.fromEntries(DIMENSIONS.map((key) => [key, 0])) as scoreValuesType;

/** Sums the dimension scores of all images the participant picked. */
export const getParticipantScoreSum = (clickedEvents: clickedItemEventType[]): scoreValuesType => {
	const scores = zeroScores();
	for (const event of clickedEvents) {
		for (const key of DIMENSIONS) scores[key] += meta[event.item][key];
	}
	return scores;
};

/** Encodes raw sums for the results-page URL, e.g. `Altruismus=12&Holismus=3&…`. */
export const getScoreSearchString = (scoreSum: scoreValuesType): string =>
	new URLSearchParams(
		Object.entries(scoreSum).map(([key, value]) => [key, value.toString()])
	).toString();

/**
 * Reads raw sums from the results-page URL.
 * @returns null if any dimension is missing or not a number.
 */
export const parseScoreSearchParams = (params: URLSearchParams): scoreValuesType | null => {
	const scores = zeroScores();
	for (const key of DIMENSIONS) {
		const value = Number.parseFloat(params.get(key) ?? '');
		if (Number.isNaN(value)) return null;
		scores[key] = value;
	}
	return scores;
};

/**
 * Min–max normalises raw sums to 0–1. `min` and `max` in normalization.ts are the lowest and
 * highest sum a participant can reach: the sum over all compositions of the lowest (highest)
 * image score in each composition.
 */
export const getParticipantNormalizedScoreSum = (scoreSum: scoreValuesType): scoreValuesType => {
	const result = zeroScores();
	for (const key of DIMENSIONS) {
		const { min, max } = normalization[key];
		result[key] = (scoreSum[key] - min) / (max - min);
	}
	return result;
};
