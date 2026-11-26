<script lang="ts">
	import { descriptions } from '$lib/config';
	import type { scoreValuesType } from '$lib/types';

	export let normalizedScores: scoreValuesType;
	const keys = Object.keys(normalizedScores) as Array<keyof scoreValuesType>;
	const min = 0;
	const max = 1;

	/** Background colour from red (0) to green (1). */
	const colorScaleSequential = (t: number) => {
		const i = Math.max(0, Math.min(1, t));
		const r = Math.round(255 * (1 - i));
		const g = Math.round(255 * i);
		const b = 0;
		return `rgba(${r},${g},${b},0.2)`;
	};

	const scores = keys.map((key) => ({
		key,
		value: normalizedScores[key],
		description: descriptions[key].description
	}));

	// Highest score first.
	scores.sort((a, b) => b.value - a.value);
</script>

<section>
	<h2>Které faktory Vás ovlivnily nejvíce?</h2>
	{#each scores as score (score.key)}
		<div
			class="concept"
			style="background-color: {colorScaleSequential((score.value - min) / (max - min))}"
		>
			<div class="score">
				<p>{score.value.toFixed(2)}</p>
				<p>{score.key}</p>
			</div>
			<p class="small">
				{score.description}
			</p>
		</div>
	{/each}
</section>

<style>
	.concept {
		padding: 2rem;
		margin: 0.5rem;
		border-radius: 0.5rem;
		padding-inline: 2rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 0.5rem;
	}
	section {
		margin-block: 6rem;
	}
	p {
		margin: 0;
	}
	.small {
		font-size: 0.8rem;
		text-align: left;
		line-height: 1.15;
	}
	.score {
		margin-bottom: 0.5rem;
	}
	.score p {
		font-size: 1.15rem;
		line-height: 1.15;
		font-weight: bold;
	}
</style>
