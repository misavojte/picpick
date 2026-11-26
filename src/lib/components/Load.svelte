<div class="wrap">
	<div class="loader"></div>
	<slot />
</div>

<style>
	.wrap {
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		gap: 2rem;
		margin: auto;
		min-height: 200px;
		border-radius: 0.5rem;
		padding: 2rem;
		background: #f9f9f9;
		margin-inline: auto;
		width: 100%;
		max-width: 400px;
		border: 1px solid #ccc;
	}
	.loader {
		width: 40px;
		aspect-ratio: 1;
		border-radius: 50%;
		color: #ff5722;
		border: 2px solid;
		box-sizing: border-box;
		position: relative;
		transform-origin: left;
		animation: l2 1s infinite linear;
	}
	.loader::before,
	.loader::after {
		content: '';
		position: absolute;
		inset: 0 0 auto;
		margin: auto;
		width: 50%;
		aspect-ratio: 1;
		border-radius: 50%;
		border: 2px solid;
		box-sizing: content-box;
		transform-origin: 50% calc(100% - 4px);
		animation: inherit;
	}
	.loader::after {
		inset: auto 0 calc(100% + 2px);
		animation-duration: 0.5s;
		animation-direction: reverse;
		transform-origin: 50% calc(200% - 2px);
	}
	@keyframes l2 {
		100% {
			transform: rotate(1turn);
		}
	}
</style>
