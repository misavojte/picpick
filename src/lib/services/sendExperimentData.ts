import { ref, set, push } from 'firebase/database';
import { db } from '$lib/firebase';
import type {
	experimentType,
	questionValuesType,
	scoreValuesType,
	sendToEventsCollectionType,
	sendToScoreCollectionType
} from '$lib/types';

/**
 * Stores a finished run: every event as a separate record in `events`, then one record with the
 * dimension sums and questionnaire answers in `scores`. Resolves when all writes have finished.
 */
export const sendExperimentData = async (
	experiment: experimentType,
	scoreSum: scoreValuesType,
	questions: questionValuesType
) => {
	await sendToEventCollection(experiment);
	await sendToScoreCollection(scoreSum, questions, experiment);
};

export const sendToEventCollection = async (experiment: experimentType) => {
	await Promise.all(
		experiment.events.map((event) => {
			const record: sendToEventsCollectionType = {
				...event,
				participant: experiment.participant,
				session: experiment.session
			};
			return set(push(ref(db, 'events')), record);
		})
	);
};

export const sendToScoreCollection = async (
	scoreSum: scoreValuesType,
	questions: questionValuesType,
	experiment: experimentType
) => {
	const record: sendToScoreCollectionType = {
		...scoreSum,
		...questions,
		participant: experiment.participant,
		timestamp: Date.now(),
		session: experiment.session
	};
	await set(push(ref(db, 'scores')), record);
};
