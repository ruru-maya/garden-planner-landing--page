const fs = require('fs');
const path = require('path');

const ORIGIN = 'https://www.cozygrowgarden.com';
const postsPath = path.join(process.cwd(), 'assets', 'blog-posts.json');

// Built from blog-posts.json, so a new article appears here without extra work.
module.exports = function handler(req, res) {
  const posts = JSON.parse(fs.readFileSync(postsPath, 'utf8'));
  const urls = [
    { loc: `${ORIGIN}/` },
    { loc: `${ORIGIN}/tips` },
    ...posts.map((post) => ({
      loc: `${ORIGIN}/blog/${encodeURIComponent(post.slug)}`,
      lastmod: /^\d{4}-\d{2}-\d{2}/.test(post.datePublished || '') ? post.datePublished.slice(0, 10) : '',
    })),
  ];
  const body = urls
    .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n');
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.end(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
};
