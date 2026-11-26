<!-- Radar polygon and points. Adapted from the LayerCake radar example (MIT License). -->
<script lang="ts">
	import { getContext } from 'svelte';
	import type { LayerCake } from 'layercake';
	import { line, curveCardinalClosed } from 'd3-shape';

	const { data, width, height, xGet, config } = getContext<LayerCake>('LayerCake');

	/** The radar's fill color. */
	export let fill = '#f0c';

	/** The radar's stroke color. */
	export let stroke = '#f0c';

	/** The radar's stroke width. */
	export let strokeWidth = 2;

	/** The radar's fill opacity. */
	export let fillOpacity = 0.5;

	/** Each circle's radius. */
	export let r = 4.5;

	/** Each circle's fill color. */
	export let circleFill = '#f0c';

	/** Each circle's stroke color. */
	export let circleStroke = '#fff';

	/** Each circle's stroke width. */
	export let circleStrokeWidth = 1;

	$: angleSlice = (Math.PI * 2) / $config.x.length;

	$: path = line<number>()
		.curve(curveCardinalClosed)
		.x((d: number, i: number) => d * Math.cos(angleSlice * i - Math.PI / 2))
		.y((d: number, i: number) => d * Math.sin(angleSlice * i - Math.PI / 2));
</script>

<g transform="translate({$width / 2}, {$height / 2})">
	{#each $data as row}
		{@const xVals = $xGet(row)}
		<path
			class="path-line"
			d={path(xVals)}
			{stroke}
			stroke-width={strokeWidth}
			{fill}
			fill-opacity={fillOpacity}
		></path>

		{#each xVals as circleR, i}
			{@const thisAngleSlice = angleSlice * i - Math.PI / 2}
			<circle
				cx={circleR * Math.cos(thisAngleSlice)}
				cy={circleR * Math.sin(thisAngleSlice)}
				{r}
				fill={circleFill}
				stroke={circleStroke}
				stroke-width={circleStrokeWidth}
			></circle>
		{/each}
	{/each}
</g>

<style>
	.path-line {
		stroke-linejoin: round;
		stroke-linecap: round;
	}
</style>
