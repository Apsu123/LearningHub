import { dev } from '$app/environment';
import adapter from '@sveltejs/adapter-static';
import { isHttpError } from '@sveltejs/kit';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
	preprocess: vitePreprocess(),
	kit: { adapter: adapter(),
	paths:{
		base:dev ? '':'https://github.com/Apsu123/PortFolio.git',
	},
	prerender:{
		isHttpError:'warn',
	},
	 },
};

export default config;
