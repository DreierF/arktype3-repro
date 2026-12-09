import { precompile } from '@ark/aot/unplugin';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [precompile.vite()],
	build: {
		// The .map files let scripts/measure.mjs attribute the bundle to sources. 'hidden' keeps the chunks unchanged.
		sourcemap: 'hidden',
		// The preload helper reads `document`. Without it, scripts/check.mjs can run the built entry chunk in Node.
		modulePreload: false,
		chunkSizeWarningLimit: 10_000
	}
});
