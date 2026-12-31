// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	devToolbar: { enabled: false },
	site: 'https://www.oraz-chollaev.tech',
	integrations: [mdx(), react(), icon(), sitemap()],
	fonts: [
		{
			name: 'Barlow Condensed',
			cssVariable: '--font-display',
			provider: fontProviders.fontsource(),
			weights: [600],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
		},
	],
	markdown: {
		shikiConfig: {
			theme: 'dark-plus',
			wrap: true,
		},
	},
});
