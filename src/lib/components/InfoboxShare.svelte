<script lang="ts">
	import InputBase from '$lib/components/InputBase.svelte';
	import ButtonCopyIcon from '$lib/components/ButtonCopyIcon.svelte';
	import Button from '$lib/components/Button.svelte';
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import { page } from '$app/stores';
</script>

<section>
	<h2>Chcete své výsledky sdílet?</h2>
	<InputBase
		label="Kopírujte adresu pro sdílení výsledků"
		id="share"
		type="text"
		value={$page.url.href}
	>
		<ButtonCopyIcon slot="button" on:copy={() => navigator.clipboard.writeText($page.url.href)} />
	</InputBase>
	<p>
		Výsledky můžete sdílet s kýmkoliv, kdo má přístup k internetu. Stačí jim poslat zkopírovaný
		odkaz. Jste tu nově a koukáte na výsledky přátel? Vyzkoušejte si test a porovnejte se s nimi.
		Nejen, že se dozvíte něco o sobě, ale také pomůžete výzkumu Univerzity Palackého v Olomoci!
	</p>
	<br />
	<Button text="Začít test" on:click={() => goto(`${base}/`)} />
</section>

<style>
	section {
		margin-block: 6rem;
	}
</style>
