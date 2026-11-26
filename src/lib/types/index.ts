import type { instructions, meta, normalization } from '$lib/config';
import type { questions } from '$lib/config/questions';

/** Image ID in the form `<composition>-<letter>`, e.g. `07-C`. */
export type ImageId = keyof typeof meta;
/** Composition ID, e.g. `07`. */
export type CompositionId = keyof typeof instructions;
/** Name of a scored dimension, e.g. `Altruismus`. */
export type Dimension = keyof typeof normalization;

/** Logged when the participant picks an image. */
export interface clickedItemEventType {
	type: 'clickedItem';
	/** The picked image. */
	item: ImageId;
	/** Order in which the images were shown, left to right and top to bottom. */
	positions: ImageId[];
	composition: string;
	/** Unix time in milliseconds. */
	timestamp: number;
	/** Always `remote` in this app; kept for compatibility with lab data. */
	place: 'remote' | 'lab';
}

/** Logged when the participant leaves the instruction and the images of a composition appear. */
export interface compositionEventType {
	type: 'compositionStart';
	composition: string;
	timestamp: number;
}

export type storedEventType = clickedItemEventType | compositionEventType;

export interface imageType {
	id: ImageId;
	src: string;
}

export interface compositionType {
	id: CompositionId;
	instruction: string;
	images: imageType[];
}

/** One participant's run through the experiment, kept in memory until it is sent. */
export type experimentType = {
	/** Firebase anonymous user ID. */
	participant: string;
	/** `<unix time ms>-<4 random digits>`. */
	session: string;
	events: storedEventType[];
};

/** A value per dimension: raw sums or normalised 0–1 scores. */
export type scoreValuesType = Record<Dimension, number>;

/** Questionnaire answers keyed by question ID. */
export type questionValuesType = Record<keyof typeof questions, string>;

/** Record stored in `scores`: raw dimension sums, questionnaire answers and identifiers. */
export type sendToScoreCollectionType = questionValuesType &
	scoreValuesType & { participant: string; timestamp: number; session: string };

/** Record stored in `events`: one event plus identifiers. */
export type sendToEventsCollectionType = storedEventType & {
	participant: string;
	timestamp: number;
	session: string;
};
