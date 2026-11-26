<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import type { ImageId, imageType } from '$lib/types';

	export let image: imageType;

	const dispatch = createEventDispatcher<{ imageClicked: ImageId }>();
</script>

<!-- Images are picked with the mouse; the experiment requires a desktop screen. -->
<!-- svelte-ignore a11y-click-events-have-key-events a11y-no-noninteractive-element-interactions -->
<img src={image.src} alt="" on:click={() => dispatch('imageClicked', image.id)} />

<style>
	img {
		width: 100%;
		height: auto;
		cursor: pointer;
		user-select: none;
	}
</style>
