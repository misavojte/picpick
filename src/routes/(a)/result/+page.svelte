<!--
	Results: the participant's dimension scores, normalised to 0–1. The raw sums are read from
	the URL, so results can be shared as a link.
-->
<script lang="ts">
	import {
		getParticipantNormalizedScoreSum,
		parseScoreSearchParams
	} from '$lib/services/prepareRadarService';
	import PlotRadar from '$lib/components/PlotRadar.svelte';
	import ResultConcepts from '$lib/components/ResultConcepts.svelte';
	import { page } from '$app/stores';
	import Footer from '$lib/components/Footer.svelte';
	import InfoBoxShare from '$lib/components/InfoboxShare.svelte';
	import { browser } from '$app/environment';
	import Load from '$lib/components/Load.svelte';
	import { base } from '$app/paths';

	let windowWidth: number;
	let width = 400;

	const resizeChart = () => {
		width = Math.min(windowWidth - 160, 400);
	};

	// Query parameters are not available while the page is prerendered.
	$: rawScores = browser ? parseScoreSearchParams($page.url.searchParams) : null;
	$: invalidLink = browser && rawScores === null;
	$: normalizedScores = rawScores && getParticipantNormalizedScoreSum(rawScores);
	$: chartData = normalizedScores ? [{ name: 'You', ...normalizedScores }] : [];
</script>

<svelte:head>
	<title>Výsledky Vaší imaginace</title>
	<meta
		name="description"
		content="Které faktory Vás ovlivnily nejvíce? Výsledky Vašeho experimentu."
	/>
	<meta property="og:image" content="{base}/og-image.png" />
	<meta property="og:image:width" content="633" />
	<meta property="og:image:height" content="527" />
</svelte:head>

<svelte:window on:resize={resizeChart} bind:innerWidth={windowWidth} />

<div class="holder">
	<div>
		<h1>Vaše výsledky</h1>
		<p>
			Na grafu si můžete prohlédnout Vaše skóre v jednotlivých kategoriích. Jaké faktory mají na
			Vaše představy největší vliv?
		</p>
		{#if normalizedScores}
			<div class="plot-container">
				<PlotRadar data={chartData} maxValue={1} {width} height={width} />
			</div>
			<ResultConcepts {normalizedScores} />
			<InfoBoxShare />
		{/if}
		{#if !normalizedScores}
			<div class="wrap-load">
				<Load>
					<p>
						{#if invalidLink}
							Bohužel, nemáme dostatečné informace pro zobrazení výsledků. Odkaz je pravděpodobně
							chybný nebo neúplný.
						{:else}
							Načítám výsledky, prosím čekejte...
						{/if}
					</p>
				</Load>
			</div>
		{/if}
		<Footer />
	</div>
</div>

<style>
	h1 {
		font-weight: 700;
	}

	.holder {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		text-align: center;
		margin: auto;
		max-width: 720px;
	}

	.plot-container {
		margin: auto;
		padding: 4rem;
		display: flex;
		justify-content: center;
	}
	.wrap-load {
		margin-top: 4rem;
		margin-bottom: 50vh;
	}
	@media (max-width: 620px) {
		.plot-container {
			padding-left: 2rem;
			padding-bottom: 0;
		}
	}
</style>
