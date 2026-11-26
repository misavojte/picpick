<script lang="ts">
	import Composition from '$lib/components/Composition.svelte';
	import type { storedEventType, compositionType, clickedItemEventType } from '$lib/types';
	import { prepareCompositionService } from '$lib/services/prepareCompositionService';
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import { experimentStore } from '$lib/stores/experimentStore';
	import Error from '$lib/components/Error.svelte';
	import { onMount } from 'svelte';
	import Load from '$lib/components/Load.svelte';

	// Composition order and image order are randomised for each participant.
	const compositions: compositionType[] = prepareCompositionService(`${base}/compositions`);
	let numberOfVisitedCompositions = 0;

	let loading = true;

	onMount(() => {
		loading = false;
	});

	const setNextComposition = (event: CustomEvent<clickedItemEventType>) => {
		experimentStore.addEvent(event.detail);
		numberOfVisitedCompositions++;
	};

	const handleCompositionStart = (event: CustomEvent<storedEventType>) => {
		experimentStore.addEvent(event.detail);
	};

	$: if (numberOfVisitedCompositions === compositions.length) {
		// navigate to the end page
		goto(`${base}/prefinish`);
	}
</script>

<svelte:head>
	<title>PicPick</title>
</svelte:head>

{#if loading}
	<Load>
		<p>Načítání kompozice...</p>
	</Load>
{:else if compositions[numberOfVisitedCompositions] && $experimentStore}
	{#key compositions[numberOfVisitedCompositions].id}
		<Composition
			composition={compositions[numberOfVisitedCompositions]}
			on:imageClicked={setNextComposition}
			on:compositionStart={handleCompositionStart}
		/>
	{/key}
{:else}
	<Error
		message={!$experimentStore
			? 'Nemůžeme najít data experimentu. Nelze tak pokračovat. Nejčastěji se to stane, pokud se pokusíte otevřít stránku s experimentem přímo, bez předchozího souhlasu. Nebo pokud jste během experimentu zavřeli okno.'
			: 'Požadovaná kompozice nebyla nalezena.'}
		buttonText="Restartovat"
	/>
{/if}
