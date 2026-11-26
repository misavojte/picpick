<script lang="ts">
	import InputWrap from '$lib/components/InputWrap.svelte';
	export let label: string;
	export let value: string = '';
	export let id: string;
	export let required: boolean = false;
	export let disabled: boolean = false;
	export let options: Array<{ value: string; label: string }> = [];
	export let isErrored: boolean = false;

	const addEmptyOption = () => {
		options = [{ value: '', label: 'Vyberte možnost' }, ...options];
	};

	addEmptyOption();
</script>

<InputWrap {label} {id} {required}>
	<div slot="input" class:isErrored>
		<div class="select-line">
			<select {id} bind:value {required} {disabled}>
				{#each options as option}
					<option value={option.value} selected={option.value === value}>
						{option.label}
					</option>
				{/each}
			</select>
			<slot name="button" />
		</div>
		{#if isErrored}
			<span class="error">This field is required</span>
		{/if}
	</div>
</InputWrap>

<style>
	select {
		display: block;
		width: 100%;
		padding: 0.5rem;
		font-size: 1rem;
		border: 1px solid #ccc;
		box-sizing: border-box;
		border-radius: 0.5rem;
		height: 3rem;
		color: var(--color-text);
		background-color: var(--color-background);
		-webkit-appearance: none;
		-moz-appearance: none;
		appearance: none;
	}
	.isErrored {
		color: var(--c-error);
	}
	.isErrored select {
		border-color: var(--c-error);
	}
	.select-line {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.25rem;
	}
</style>
