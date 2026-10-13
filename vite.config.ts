import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { BLOG, SITE_URL, postPath } from './src/terminal/blog';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

type PageMeta = { path: string; title: string; description: string; type: 'website' | 'article'; published?: string };

/** Give one page its own title, description and link-preview tags. */
function withMeta(html: string, m: PageMeta): string {
  const url = SITE_URL + m.path;
  const tags = [
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:site_name" content="Trinayaan Hariharan" />`,
    `<meta property="og:type" content="${m.type}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:image" content="${SITE_URL}/profileprof.jpeg" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    ...(m.published ? [`<meta property="article:published_time" content="${m.published}" />`] : []),
  ];
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(m.description)}$2`)
    .replace('</head>', '    ' + tags.join('\n    ') + '\n  </head>');
}

/**
 * The site is one page, so a shared /blog/<id> link would otherwise preview
 * as the home page — chat apps and social cards read the HTML without running
 * the app. Each post gets a copy of the built index.html carrying its own
 * meta; the app then opens the post from the URL as usual.
 */
function blogPages(): Plugin {
  return {
    name: 'blog-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') return;
      const html = String(index.source);

      index.source = withMeta(html, {
        path: '/',
        title: 'Trinayaan Hariharan — Terminal Portfolio',
        description: 'Trinayaan Hariharan — engineer, founder, Georgia Tech. An interactive terminal résumé: ask it anything about the work.',
        type: 'website',
      });

      this.emitFile({
        type: 'asset',
        fileName: 'blog/index.html',
        source: withMeta(html, {
          path: '/blog',
          title: 'Blog — Trinayaan Hariharan',
          description: 'Longer-form notes on what I’m building and researching.',
          type: 'website',
        }),
      });

      for (const b of BLOG) {
        this.emitFile({
          type: 'asset',
          fileName: postPath(b.id).slice(1) + '/index.html',
          source: withMeta(html, {
            path: postPath(b.id),
            title: b.title + ' — Trinayaan Hariharan',
            description: b.preface + ' ' + b.desc,
            type: 'article',
            published: b.published,
          }),
        });
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), blogPages()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
