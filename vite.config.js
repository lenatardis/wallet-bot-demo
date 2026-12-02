/// <reference types="vitest/config" />
import {fileURLToPath, URL} from 'node:url';
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // Relative base: works under https://<user>.github.io/wallet-bot-demo/ (hash routing)
    base: './',
    resolve: {
        alias: {
            // SCSS files import shared partials as 'src/components/...'
            src: fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    css: {
        preprocessorOptions: {
            scss: {
                // The styles still use Sass @import; silence its deprecation noise
                silenceDeprecations: ['import', 'global-builtin'],
            },
        },
    },
    build: {
        outDir: 'build',
    },
    test: {
        include: ['src/**/*.test.js'],
        environment: 'node',
    },
});
