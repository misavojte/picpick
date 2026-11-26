<!-- Start page: informed consent. -->
<script lang="ts">
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import Intro from '$lib/components/Intro.svelte';
</script>

<Intro on:startExperiment={() => goto(`${base}/compositions`)} />
