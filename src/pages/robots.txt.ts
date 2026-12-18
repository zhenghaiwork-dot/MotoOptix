import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origin = site?.origin || 'https://example.com';
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /inquiry-success/',
    'Disallow: /form-error/',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    'Disallow: /inquiry-success/',
    'Disallow: /form-error/',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    'Disallow: /inquiry-success/',
    'Disallow: /form-error/',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    'Disallow: /inquiry-success/',
    'Disallow: /form-error/',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    'Disallow: /inquiry-success/',
    'Disallow: /form-error/',
    '',
    `Sitemap: ${origin}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
