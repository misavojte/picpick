<script lang="ts">
	import { fade } from 'svelte/transition';
	import { createEventDispatcher } from 'svelte';
	let isCopied = false;
	const dispatch = createEventDispatcher();
	export let activationText = 'Zkopírováno';

	const copyToClipboard = () => {
		if (isCopied) return;
		isCopied = true;
		dispatch('copy');
		setTimeout(() => {
			isCopied = false;
		}, 2000);
	};
</script>

<div>
	<button on:click={copyToClipboard}>
		<!-- Bootstrap Icons "copy" (MIT) -->
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="16"
			height="16"
			fill="currentColor"
			class="bi bi-copy"
			viewBox="0 0 16 16"
		>
			<path
				fill-rule="evenodd"
				d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z"
			/>
		</svg>
	</button>
	{#if isCopied}
		<span transition:fade>
			{activationText}
		</span>
	{/if}
</div>

<style>
	button {
		position: relative;
		padding: 0.15rem;
		border-radius: 0.5rem;
		border: 1px solid #ccc;
		width: 3rem;
		height: 3rem;
		color: #333;
		display: inline-flex;
		justify-content: center;
		align-items: center;
		cursor: pointer;
	}
	button:hover {
		opacity: 0.65;
	}
	div {
		position: relative;
		width: 3rem;
		height: 3rem;
	}
	span {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -4rem);
		background-color: #333;
		color: white;
		padding: 0.5rem;
		border-radius: 0.5rem;
	}
</style>
