<script lang="ts">
	import InputWrap from '$lib/components/InputWrap.svelte';
	export let label: string;
	export let value: string = '';
	export let id: string;
	export let placeholder: string = '';
	export let required: boolean = false;
	export let disabled: boolean = false;
	export let type: 'text' | 'email' | 'password' | 'number' = 'text';
	export let isErrored: boolean = false;
</script>

<InputWrap {label} {id} {required}>
	<div slot="input" class:isErrored class="input-wrap">
		<div class="input-line">
			{#if type === 'text'}
				<input type="text" {id} bind:value on:input {placeholder} {required} {disabled} />
			{:else if type === 'email'}
				<input type="email" {id} bind:value on:input {placeholder} {required} {disabled} />
			{:else if type === 'password'}
				<input type="password" {id} bind:value on:input {placeholder} {required} {disabled} />
			{:else if type === 'number'}
				<input type="number" {id} bind:value on:input {placeholder} {required} {disabled} />
			{/if}
			<slot name="button" />
		</div>
		{#if isErrored}
			<span class="error">This field is required</span>
		{/if}
	</div>
</InputWrap>

<style>
	input {
		display: block;
		width: 100%;
		padding: 0.5rem;
		font-size: 1rem;
		border: 1px solid #ccc;
		box-sizing: border-box;
		border-radius: 0.5rem;
		height: 3rem;
		color: var(--color-text);
		box-sizing: border-box;
	}
	.isErrored {
		color: var(--c-error);
	}
	.isErrored input {
		border-color: var(--c-error);
	}
	.input-line {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.25rem;
	}
</style>
