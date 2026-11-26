<!-- Questionnaire. On submit, the whole run is stored and the participant sees the results. -->
<script lang="ts">
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import Errorer from '$lib/components/Error.svelte';
	import Loader from '$lib/components/Load.svelte';
	import Questionnaire from '$lib/components/Questionnaire.svelte';
	import { getParticipantScoreSum, getScoreSearchString } from '$lib/services/prepareRadarService';
	import { sendExperimentData } from '$lib/services/sendExperimentData';
	import { experimentStore } from '$lib/stores/experimentStore';
	import type { questionValuesType } from '$lib/types';
	import { onMount } from 'svelte';

	let disabled = false;
	let errorMessages: string[] = [];
	let loading = true;

	onMount(() => {
		loading = false;
	});

	const processSubmit = async (e: CustomEvent<questionValuesType>) => {
		try {
			if (!$experimentStore) {
				throw new Error('Experiment store is not defined.');
			}
			disabled = true;
			const questionnaireValues = e.detail;
			const scoreSums = getParticipantScoreSum(experimentStore.getClickedItems());
			await sendExperimentData($experimentStore, scoreSums, questionnaireValues);
			goto(`${base}/result?${getScoreSearchString(scoreSums)}`);
		} catch (error) {
			if (error instanceof Error) {
				errorMessages = [error.message];
			} else {
				errorMessages = ['Něco se pokazilo. Zkuste to prosím znovu.'];
			}
			disabled = false;
		}
	};
</script>

<div class="holder">
	{#if !loading}
		<h1>Už je skoro hotovo!</h1>
		<p>
			Poslední krok je vyplnění dotazníku, který nám velmi pomůže s výzkumem. Po jejich vyplnění
			bude průběh experimentu uložen a vy se můžete podívat na výsledky.
		</p>
		<br />
		{#if $experimentStore}
			<Questionnaire
				submitText="Potvrdit a odeslat"
				{disabled}
				{errorMessages}
				processing={disabled}
				on:submit={processSubmit}
			/>
		{:else}
			<Errorer />
		{/if}
	{:else}
		<Loader>
			<p>Načítám...</p>
		</Loader>
	{/if}
</div>

<style>
	.holder {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		text-align: center;
		margin: auto;
		max-width: 720px;
		padding-block: 2rem;
	}
</style>
