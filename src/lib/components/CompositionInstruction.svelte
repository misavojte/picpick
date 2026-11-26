<script lang="ts">
	import Button from './Button.svelte';

	export let instruction: string;
	export let buttonText = 'Pokračovat';
</script>

<div>
	<p>{instruction}</p>
	<Button text={buttonText} on:click />
</div>

<style>
	div {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		height: calc(100vh - 2rem);
		margin: auto;
	}
	p {
		font-size: 1.5rem;
		margin-bottom: 2rem;
		text-align: center;
		max-width: 520px;
	}
</style>
