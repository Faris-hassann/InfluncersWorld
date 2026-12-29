import { readFile } from 'node:fs/promises';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

type HubRecord = { slug: string; content: { texts: Record<string, unknown> } };

/**
 * Hub pages, courses and research are edited in the dashboard. The build uses
 * the current API records; src/content/hub-data.json is only the fallback.
 */
function hubData(apiUrl: string): Plugin {
  const load = async (slug: string) => {
    const res = await fetch(`${apiUrl}/api/${slug}?pageSize=100&sortBy=position&order=asc`, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`/api/${slug} answered ${res.status}`);
    return ((await res.json()) as { data: HubRecord[] }).data;
  };
  return {
    name: 'hub-data',
    enforce: 'pre',
    async load(id) {
      if (!id.endsWith('/content/hub-data.json')) return null;
      const fallback = await readFile(id, 'utf8');
      try {
        const [hubs, programs] = await Promise.all([load('hubs'), load('hub-programs')]);
        for (const { slug, content } of (JSON.parse(fallback) as { hubs: HubRecord[] }).hubs) {
          const hub = hubs.find((item) => item.slug === slug);
          if (!hub) throw new Error(`/api/hubs has no ${slug}`);
          // A heading added to the code later is missing from older records.
          hub.content.texts = { ...content.texts, ...hub.content.texts };
        }
        return JSON.stringify({ hubs, programs });
      } catch (error) {
        this.warn(`Using the built-in hub copy: ${error instanceof Error ? error.message : error}`);
        return fallback;
      }
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [hubData((loadEnv(mode, process.cwd()).VITE_API_URL || 'https://infulencers-backend.vercel.app').replace(/\/+$/, '')), react()],
  build: {
    // Hashed JS/CSS bundles live in /_app/ so they can be cached forever,
    // separate from the editable images in public/assets/.
    assetsDir: '_app',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: (id) => (id.includes('node_modules/react') ? 'react' : undefined),
      },
    },
  },
}));
