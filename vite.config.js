import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { getFaq, site } from './src/data/site.js';

function varnaWebsite() {
  let config;
  function missingPage(server, preview = false) {
    return () =>
      server.middlewares.use(async (request, response, next) => {
        const pathname = new URL(request.url, 'http://localhost').pathname;
        if (
          pathname === '/' ||
          pathname === '/index.html' ||
          !['GET', 'HEAD'].includes(request.method)
        )
          return next();
        response.statusCode = 404;
        response.setHeader('Cache-Control', 'no-cache');
        if (!request.headers.accept?.includes('text/html')) {
          response.setHeader('Content-Type', 'text/plain; charset=utf-8');
          return response.end(request.method === 'HEAD' ? '' : 'Not found');
        }
        try {
          const html = preview
            ? await readFile(resolve(config.root, config.build.outDir, '404.html'), 'utf8')
            : await server.transformIndexHtml(
                request.url,
                await readFile(resolve(config.root, 'index.html'), 'utf8'),
              );
          response.setHeader('Content-Type', 'text/html; charset=utf-8');
          response.end(request.method === 'HEAD' ? '' : html);
        } catch (error) {
          next(error);
        }
      });
  }
  return {
    name: 'varna-website',
    enforce: 'post',
    configResolved(value) {
      config = value;
    },
    transformIndexHtml(html) {
      const escape = (value) =>
        value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
      const origin = /^https:\/\//.test(site.domain) ? new URL(site.domain).origin : '';
      const metadata = [
        '<title>' + escape(site.title) + '</title>',
        '<meta name="description" content="' + escape(site.description) + '" />',
        '<meta property="og:type" content="website" />',
        '<meta property="og:title" content="' + escape(site.title) + '" />',
        '<meta property="og:description" content="' + escape(site.description) + '" />',
        '<meta name="twitter:card" content="summary_large_image" />',
        '<meta name="twitter:title" content="' + escape(site.title) + '" />',
        '<meta name="twitter:description" content="' + escape(site.description) + '" />',
        ...(origin
          ? [
              '<link rel="canonical" href="' + escape(origin) + '/" />',
              '<meta property="og:url" content="' + escape(origin) + '/" />',
              '<meta property="og:image" content="' + escape(origin + site.assets.social) + '" />',
              '<meta name="twitter:image" content="' + escape(origin + site.assets.social) + '" />',
            ]
          : []),
        '<script type="application/ld+json">' +
          JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: getFaq().map(([name, text]) => ({
              '@type': 'Question',
              name,
              acceptedAnswer: { '@type': 'Answer', text },
            })),
          }).replaceAll('<', '\\u003c') +
          '</script>',
      ].join('\n    ');
      return html.replace('<!-- varna:metadata -->', metadata);
    },
    configureServer(server) {
      return missingPage(server);
    },
    configurePreviewServer(server) {
      return missingPage(server, true);
    },
    async writeBundle() {
      const directory = resolve(config.root, config.build.outDir);
      const html = await readFile(resolve(directory, 'index.html'), 'utf8');
      await writeFile(
        resolve(directory, '404.html'),
        html
          .replace('<head>', '<head><meta name="robots" content="noindex" />')
          .replace(/<title>.*?<\/title>/, '<title>Page not found · Project Varna</title>')
          .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ''),
      );
    },
  };
}

export default defineConfig({
  appType: 'mpa',
  plugins: [tailwindcss(), react(), varnaWebsite()],
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
});
