<!-- Experiment pages. The 4 × 3 image grid needs a desktop-sized screen. -->
<script lang="ts">
	import '../styles.css';

	let innerWidth: number;
</script>

<svelte:window bind:innerWidth />

{#if innerWidth < 720}
	<p>
		Omlouváme se, ale experiment je dostupný pouze na zařízeních s šířkou obrazovky větší než 720px.
	</p>
{:else}
	<slot />
{/if}

<style>
	p {
		font-size: 1.5rem;
		text-align: center;
		margin-top: 10rem;
	}
</style>
