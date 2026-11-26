<!-- Shows the images of one composition in a 4 × 3 grid that fits the screen height. -->
<script lang="ts">
	import Image from './Image.svelte';
	import type { imageType } from '$lib/types';

	export let images: imageType[];
</script>

<div class="height-wrap">
	<div class="grid">
		{#each images as image (image.id)}
			<Image {image} on:imageClicked />
		{/each}
	</div>
</div>

<style>
	.height-wrap {
		display: flex;
		justify-content: center;
		align-items: center;
		height: calc(100vh - 2rem);
		overflow: hidden;
		margin: auto;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		grid-template-rows: repeat(3, 1fr);
		gap: 10px;
		width: auto;
		max-height: 100%;
		aspect-ratio: 4 / 3;
	}
</style>
