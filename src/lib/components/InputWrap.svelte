<script lang="ts">
	export let label: string;
	export let id: string;
	export let required: boolean;
</script>

<div>
	<label for={id} class="label">
		{label}
		{#if required}
			<span class="required">*</span>
		{/if}
	</label>
	<slot name="input" />
</div>

<style>
	div {
		display: flex;
		flex-direction: column;
		margin-bottom: 1rem;
		width: 100%;
	}

	label {
		font-size: 1rem;
		margin-bottom: 0.5rem;
	}
</style>
