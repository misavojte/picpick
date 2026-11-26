<script lang="ts">
	import { questions } from '$lib/config/questions';
	import Button from './Button.svelte';
	import InputBase from './InputBase.svelte';
	import InputSelect from './InputSelect.svelte';
	import { createEventDispatcher } from 'svelte';

	export let submitText = 'Potvrdit a odeslat';
	export let disabled = false;
	export let errorMessages: string[] = [];
	export let processing: boolean = false;

	const questionKeys = Object.keys(questions) as (keyof typeof questions)[];

	// Answers keyed by question ID, all empty at the start.
	const values = questionKeys.reduce(
		(acc, key) => {
			acc[key] = '';
			return acc;
		},
		{} as Record<keyof typeof questions, string>
	);

	// Question types rendered as a plain input; `select` questions are handled separately.
	const isValidType = (type: string): type is 'text' | 'email' | 'number' => {
		return ['text', 'email', 'number'].includes(type);
	};

	const dispatch = createEventDispatcher();

	const processSubmit = () => {
		if (disabled) {
			return;
		}
		const isAllFilled = questionKeys.every((key) => {
			return !questions[key].required || values[key] !== '';
		});

		if (!isAllFilled) {
			return;
		}

		dispatch('submit', values);
	};
</script>

<form on:submit|preventDefault={processSubmit}>
	{#each questionKeys as questionKey}
		{@const question = questions[questionKey]}
		{#if isValidType(question.type)}
			<InputBase
				label={question.question}
				id={questionKey}
				type={question.type}
				required={question.required}
				bind:value={values[questionKey]}
			/>
		{:else if questions[questionKey].type === 'select' && question.options}
			<InputSelect
				label={question.question}
				id={questionKey}
				required={question.required}
				options={question.options.split(';').map((option) => {
					return { value: option, label: option };
				})}
				bind:value={values[questionKey]}
			/>
		{/if}
	{/each}
	{#if processing}
		<div class="load">
			<div class="loader"></div>
			<p>Zpracovávám...</p>
		</div>
	{/if}
	{#if errorMessages.length > 0}
		<div class="error">
			<p>
				Došlo k následujícím chybám:
				{#each errorMessages as errorMessage}
					{errorMessage}
				{/each}
			</p>
		</div>
	{/if}
	<br />
	<Button
		text={errorMessages.length > 0 ? 'Zkusit odeslat znovu?' : submitText}
		{disabled}
		type="submit"
	/>
</form>

<style>
	form {
		display: flex;
		flex-direction: column;
		text-align: center;
		align-items: center;
		justify-content: center;
		margin-inline: auto;
	}

	.error {
		border-radius: 0.5rem;
		border: 1px solid var(--color-error);
		padding: 0.5rem 1rem;
		color: var(--color-error);
		width: 100%;
		box-sizing: border-box;
	}
	.error p {
		margin: 0;
	}
	.load {
		border-radius: 0.5rem;
		border: 1px solid #ccc;
		padding: 0.25rem 1rem;
		display: flex;
		flex-direction: row;
		gap: 1rem;
		width: 100%;
		box-sizing: border-box;
		align-items: center;
		justify-content: center;
	}
	.loader {
		width: 25px;
		aspect-ratio: 0.75;
		--c: no-repeat linear-gradient(#ff5722 0 0);
		background:
			var(--c) 0% 50%,
			var(--c) 50% 50%,
			var(--c) 100% 50%;
		animation: l7 1s infinite linear alternate;
	}
	@keyframes l7 {
		0% {
			background-size:
				20% 50%,
				20% 50%,
				20% 50%;
		}
		20% {
			background-size:
				20% 20%,
				20% 50%,
				20% 50%;
		}
		40% {
			background-size:
				20% 100%,
				20% 20%,
				20% 50%;
		}
		60% {
			background-size:
				20% 50%,
				20% 100%,
				20% 20%;
		}
		80% {
			background-size:
				20% 50%,
				20% 50%,
				20% 100%;
		}
		100% {
			background-size:
				20% 50%,
				20% 50%,
				20% 50%;
		}
	}
</style>
