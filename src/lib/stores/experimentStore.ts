import type { clickedItemEventType, experimentType, storedEventType } from '$lib/types';
import { get, writable } from 'svelte/store';

/**
 * The current participant's run. It is null until the participant has agreed to take part
 * (see Intro.svelte), and lives only in memory: reloading the page starts over.
 */
const createExperimentStore = () => {
	const store = writable<experimentType | null>(null);

	const getClickedItems = (): clickedItemEventType[] => {
		const value = get(store);
		if (value === null) throw new Error('Experiment store is not initialized');
		return value.events.filter(
			(event): event is clickedItemEventType => event.type === 'clickedItem'
		);
	};

	return {
		subscribe: store.subscribe,
		set: store.set,
		update: store.update,
		addEvent: (event: storedEventType) =>
			store.update((experiment) => {
				if (experiment === null) throw new Error('Experiment store is not initialized');
				experiment.events.push(event);
				return experiment;
			}),
		getClickedItems
	};
};

export type experimentStoreType = ReturnType<typeof createExperimentStore>;

export const experimentStore: experimentStoreType = createExperimentStore();
