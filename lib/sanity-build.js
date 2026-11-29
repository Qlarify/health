/**
 * lib/sanity-build.js
 *
 * CommonJS module used by build.js at build time to:
 *  1. Fetch published insight articles from Sanity
 *  2. Convert Portable Text body + FAQs to the site's existing styled HTML
 *
 * Environment variables required (set in Vercel and locally in .env.local):
 *   SANITY_PROJECT_ID  = qdu0z4t2
 *   SANITY_DATASET     = production
 *   SANITY_API_TOKEN   = sk...  (viewer token is enough for read-only)
 *
 * Usage in build.js:
 *   const { fetchSanityInsights } = require('./lib/sanity-build');
 *   const sanityArticles = await fetchSanityInsights();
 *   // returns [{ id, slug, title, desc, breadcrumbLabel, html }, ...]
 */

'use strict';

// ── Helpers ────────────────────────────────────────────────────────────────

/** Format ISO date "2026-06-01" → "JUN 2026" */
function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00Z');
  const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  return `${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Portable Text → Site-styled HTML ──────────────────────────────────────
//
// The site uses inline styles everywhere (no CSS classes inside articles).
// This renderer mirrors the existing article HTML patterns exactly.

function ptBlockToHtml(block) {
  if (block._type !== 'block') return '';

  const style = block.style || 'normal';
  const children = (block.children || []).map(child => {
    let text = escHtml(child.text || '');

    // Apply marks (decorators + annotations) from inside out
    const marks = child.marks || [];
    for (const mark of marks) {
      if (mark === 'strong') {
        text = `<strong class="article-strong">${text}</strong>`;
      } else if (mark === 'em') {
        text = `<em>${text}</em>`;
      } else {
        // Could be an annotation key (link)
        const annotation = (block.markDefs || []).find(d => d._key === mark);
        if (annotation && annotation._type === 'link') {
          const href = escHtml(annotation.href || '#');
          const isInternal = href.startsWith('/') && annotation.pageId;
          if (isInternal) {
            text = `<a href="${href}" onclick="navTo(event,'${escHtml(annotation.pageId)}')" class="article-link">${text}</a>`;
          } else if (href.startsWith('/')) {
            text = `<a href="${href}" class="article-link">${text}</a>`;
          } else {
            text = `<a href="${href}" target="_blank" rel="noopener" class="article-link">${text}</a>`;
          }
        }
      }
    }
    return text;
  }).join('');

  switch (style) {
    case 'h2':
      return `<h2 class="article-h2">${children}</h2>`;
    case 'h3':
      return `<h3 class="article-h3">${children}</h3>`;
    case 'blockquote':
      return `<blockquote class="article-quote">${children}</blockquote>`;
    case 'normal':
    default:
      return children ? `<p>${children}</p>` : '';
  }
}

/** Convert a Portable Text array to the article's inner HTML */
function portableTextToHtml(blocks) {
  if (!Array.isArray(blocks)) return '';
  return blocks.map(ptBlockToHtml).filter(Boolean).join('\n');
}

// ── FAQ renderer ──────────────────────────────────────────────────────────

function renderFaqs(faqs) {
  if (!faqs || faqs.length === 0) return '';
  const items = faqs.map(faq => `
<details class="article-faq">
<summary>${escHtml(faq.question)}</summary>
<p>${escHtml(faq.answer)}</p>
</details>`).join('\n');
  return `<div class="article-faq-list">\n${items}\n</div>`;
}

// ── Full article HTML builder ─────────────────────────────────────────────

function buildArticlePageHtml(doc) {
  const slug = doc.slug?.current || doc.slug;
  const category = (doc.category || 'Editorial').toUpperCase();
  const dateStr = formatDate(doc.date);
  const datePill = dateStr ? `${category} · ${dateStr}` : category;
  const author = doc.author || 'Qlarify Health Team';
  const readTime = doc.readTime || '8 min';
  const tldr = doc.tldr || '';
  const ctaHeading = doc.ctaHeading || 'Ready to grow your hospital\'s patient volume?';
  const ctaBody = doc.ctaBody || 'We build hospital marketing systems that convert — from search to OPD appointment.';
  const ctaButton = doc.ctaButton || 'Book a discovery call';

  const breadcrumbLabel = doc.breadcrumbLabel || doc.title.split(':')[0].trim();

  const bodyHtml = portableTextToHtml(doc.body || []);
  const faqsHtml = renderFaqs(doc.faqs || []);

  return `<div id="page-insights-${slug}" class="page">
<div class="breadcrumb"><a href="/" onclick="navTo(event,'home')">Home</a><span class="breadcrumb-sep">›</span><a href="/insights" onclick="navTo(event,'insights')">Insights</a><span class="breadcrumb-sep">›</span><span class="cur">${escHtml(breadcrumbLabel)}</span></div>
<article class="article-body">
<p class="tldr article-tldr"><strong>TL;DR:</strong> ${escHtml(tldr)}</p>
<p class="article-meta">${escHtml(datePill)}</p>
<h1 class="article-title">${escHtml(doc.title)}</h1>
<p class="article-byline">By <strong>${escHtml(author)}</strong> · ${escHtml(readTime)} read</p>
<div>
${bodyHtml}
</div>
${faqsHtml}
<div class="article-cta">
<p class="article-cta-title">${escHtml(ctaHeading)}</p>
<p>${escHtml(ctaBody)}</p>
<button type="button" class="btn-primary" onclick="navTo(event,'contact')">${escHtml(ctaButton)}</button>
</div>
</article>
</div>`;
}

// ── Sanity fetch ──────────────────────────────────────────────────────────

/**
 * Fetch all published (draft != true) insight articles from Sanity.
 *
 * Returns an array of objects consumed by build.js:
 * {
 *   id:              string  — page ID used in build.js `pages` object, e.g. "insights-my-slug"
 *   slug:            string  — URL slug, e.g. "my-slug"
 *   title:           string  — full page title for <title> and OG
 *   desc:            string  — meta description
 *   breadcrumbLabel: string  — short label for breadcrumb nav
 *   html:            string  — complete <div id="page-insights-..."> HTML block
 * }
 */
async function fetchSanityInsights() {
  const projectId = process.env.SANITY_PROJECT_ID || 'qdu0z4t2';
  const dataset   = process.env.SANITY_DATASET    || 'production';
  const token     = process.env.SANITY_API_TOKEN;

  if (!token) {
    console.warn('  ⚠️  SANITY_API_TOKEN not set — skipping Sanity fetch.');
    return [];
  }

  let createClient;
  try {
    ({ createClient } = require('@sanity/client'));
  } catch (e) {
    console.warn('  ⚠️  @sanity/client not installed — run npm install. Skipping Sanity fetch.');
    return [];
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: '2024-01-01',
    useCdn: false,
    token,
  });

  const query = `*[_type == "insight" && draft != true] | order(date desc) {
    title,
    "slug": slug.current,
    description,
    category,
    date,
    author,
    authorRole,
    authorInitials,
    readTime,
    featured,
    keywords,
    tldr,
    body[]{
      ...,
      markDefs[]{
        ...,
        _type == "link" => {
          href,
          pageId
        }
      }
    },
    faqs,
    ctaHeading,
    ctaBody,
    ctaButton
  }`;

  let docs;
  try {
    docs = await client.fetch(query);
  } catch (err) {
    console.error('  ✗ Sanity fetch failed:', err.message);
    return [];
  }

  if (!docs || docs.length === 0) {
    console.log('  ℹ️  No published Sanity insights found.');
    return [];
  }

  console.log(`  ✓ Sanity: fetched ${docs.length} published insight(s)`);

  return docs.map(doc => {
    const slug = doc.slug;
    const id   = `insights-${slug}`;
    const breadcrumbLabel = doc.title.includes(':')
      ? doc.title.split(':')[0].trim()
      : doc.title.length > 40
        ? doc.title.substring(0, 37) + '...'
        : doc.title;

    return {
      id,
      slug,
      title: doc.title,
      desc: doc.description,
      breadcrumbLabel,
      html: buildArticlePageHtml({ ...doc, breadcrumbLabel }),
    };
  });
}

module.exports = { fetchSanityInsights, buildArticlePageHtml, portableTextToHtml };
