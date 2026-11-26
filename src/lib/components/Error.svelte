<script lang="ts">
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import Button from './Button.svelte';

	export let message =
		'Nemůžeme najít data experimentu. Nelze tak pokračovat. Nejčastěji se to stane, pokud se pokusíte otevřít stránku s experimentem přímo, bez předchozího souhlasu. Nebo pokud jste během experimentu zavřeli okno.';
	export let buttonText = 'Restartovat';
</script>

<div>
	<p>
		{message}
	</p>
	<Button text={buttonText} on:click={() => goto(`${base}/`)} />
</div>

<style>
	div {
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		text-align: center;
		gap: 2rem;
		margin: auto;
		min-height: 200px;
		border-radius: 0.5rem;
		padding: 2rem;
		background: #f9f9f9;
		margin-inline: auto;
		width: 100%;
		max-width: 400px;
		border: 1px solid #ccc;
	}
</style>
