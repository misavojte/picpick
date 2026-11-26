import { instructions, numbers } from '$lib/config';
import type { CompositionId, compositionType, ImageId, imageType } from '$lib/types';

/** Returns a shuffled copy of the array (Fisher–Yates). */
export const shuffle = <T>(array: readonly T[]): T[] => {
	const result = [...array];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
};

/** Image IDs of one composition: `<composition>-A`, `<composition>-B`, … */
export const getImageIds = (compositionId: string, numberOfImages: number): ImageId[] =>
	Array.from(
		{ length: numberOfImages },
		(_, i) => `${compositionId}-${String.fromCharCode(65 + i)}` as ImageId
	);

/** Images are stored as `<pathToImages>/<composition>/<image ID>.jpg`. */
export const getImages = (
	ids: ImageId[],
	compositionId: string,
	pathToImages: string
): imageType[] => ids.map((id) => ({ id, src: `${pathToImages}/${compositionId}/${id}.jpg` }));

/**
 * Builds all compositions for one participant. Both the order of the compositions and the
 * order of the images within each composition are randomised.
 */
export const prepareCompositionService = (pathToImages: string): compositionType[] => {
	const compositionIds = Object.keys(instructions) as CompositionId[];
	return shuffle(
		compositionIds.map((id) => ({
			id,
			instruction: instructions[id].instruction,
			images: getImages(shuffle(getImageIds(id, numbers.numberOfImages)), id, pathToImages)
		}))
	);
};
