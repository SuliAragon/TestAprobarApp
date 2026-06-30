// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://suliaragon.github.io',
	base: '/TestAprobarApp',
	output: 'static',
	trailingSlash: 'always',
});
