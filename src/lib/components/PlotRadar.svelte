<!--
	Radar chart of normalised (0–1) scores. Adapted from the LayerCake radar example
	(https://layercake.graphics/example/Radar, MIT License).
-->
<script lang="ts">
	import { LayerCake, Svg } from 'layercake';
	import PlotRadialAxis from './PlotRadialAxis.svelte';
	import PlotRadarBody from './PlotRadarBody.svelte';

	/** One row per series: `name` plus a numeric value per axis. */
	export let data: Array<{ name: string } & Record<string, number | string>>;
	export let width = 400;
	export let height = 400;
	export let color = '#f0c';
	export let maxValue: number | undefined = undefined;

	const xKey = Object.keys(data[0]).filter((key) => key !== 'name');
	const xRange = ({ height }: { height: number }) => [0, height / 2];
</script>

<div class="chart-container" style="width: {width}px; height: {height}px;">
	<LayerCake
		{height}
		{width}
		padding={{ top: 30, right: 0, bottom: 7, left: 0 }}
		x={xKey}
		xDomain={[0, 1]}
		{xRange}
		{data}
	>
		<Svg>
			<PlotRadarBody circleFill={color} circleStroke={color} fill={color} stroke={color} />
			<PlotRadialAxis {maxValue} />
		</Svg>
	</LayerCake>
</div>

<style>
	.chart-container {
		max-height: 100vw;
		max-width: 100vw;
	}
</style>
