import { defineConfig } from 'vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';

export default defineConfig({
    plugins: [
        sveltekit({
            adapter: adapter(),
            files: {
                assets: 'public',
            },
        }),
    ],
});
