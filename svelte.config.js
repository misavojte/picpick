import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/**
 * URL path the site is served from. GitHub Pages serves a project repository from
 * /<repository name> (a <user>.github.io repository from the root), so inside GitHub Actions the
 * path is derived from GITHUB_REPOSITORY. Set BASE_PATH to override, e.g. for a custom domain.
 */
/** @returns {'' | `/${string}`} */
const basePath = () => {
	if (process.env.BASE_PATH !== undefined)
		return /** @type {'' | `/${string}`} */ (process.env.BASE_PATH);
	const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
	if (!repository || repository.endsWith('.github.io')) return '';
	return `/${repository}`;
};

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		// Fully static site; unknown URLs get 404.html.
		adapter: adapter({ fallback: '404.html' }),
		paths: { base: basePath() }
	}
};

export default config;
