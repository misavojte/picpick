<!--
	One composition: the instruction first, then the image grid once all images have loaded.
	Emits `compositionStart` when the images are requested and `imageClicked` when one is picked.
-->
<script lang="ts">
	import { createEventDispatcher, onMount } from 'svelte';
	import type {
		clickedItemEventType,
		compositionEventType,
		compositionType,
		ImageId
	} from '$lib/types';
	import ImageGrid from './ImageGrid.svelte';
	import CompositionInstruction from './CompositionInstruction.svelte';
	import Load from './Load.svelte';

	export let composition: compositionType;

	/** Order in which the images are shown; stored with the participant's pick. */
	const positions: ImageId[] = composition.images.map((image) => image.id);

	let stage: 'instructions' | 'composition' = 'instructions';
	let mounted = false;
	let loading = true;

	const dispatch = createEventDispatcher<{
		compositionStart: compositionEventType;
		imageClicked: clickedItemEventType;
	}>();

	onMount(() => {
		mounted = true;
	});

	const handleStartComposition = () => {
		stage = 'composition';
		dispatch('compositionStart', {
			type: 'compositionStart',
			composition: composition.id,
			timestamp: Date.now()
		});
	};

	// Preload all images so they appear together; the grid is shown only after that.
	const preload = async () => {
		try {
			await Promise.all(
				composition.images.map(
					(image) =>
						new Promise<void>((resolve, reject) => {
							const img = new Image();
							img.onload = () => resolve();
							img.onerror = reject;
							img.src = image.src;
						})
				)
			);
			loading = false;
		} catch (error) {
			console.error('Failed to preload images', error);
		}
	};

	$: if (mounted && loading) preload();

	const handleImageClicked = (event: CustomEvent<ImageId>) => {
		dispatch('imageClicked', {
			type: 'clickedItem',
			item: event.detail,
			positions,
			composition: composition.id,
			timestamp: Date.now(),
			place: 'remote'
		});
	};
</script>

{#if stage === 'instructions'}
	<CompositionInstruction instruction={composition.instruction} on:click={handleStartComposition} />
{:else if !loading}
	<ImageGrid images={composition.images} on:imageClicked={handleImageClicked} />
{:else}
	<Load>
		<p>Načítání obrázků...</p>
	</Load>
{/if}
