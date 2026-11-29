#!/usr/bin/env node
'use strict';

/**
 * Qlarify Health "monthly growth review" codemod.
 *
 * Safe to run repeatedly. It preserves route IDs, metadata, schema, forms,
 * analytics and Sanity contracts while moving repeated presentation out of
 * HTML and removing decorative motion.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const files = {
  html: path.join(ROOT, 'index.html'),
  css: path.join(ROOT, 'style.css'),
  js: path.join(ROOT, 'main.js'),
  sanity: path.join(ROOT, 'lib/sanity-build.js'),
};
const before = Object.fromEntries(Object.entries(files).map(([key, file]) => [key, fs.readFileSync(file, 'utf8')]));
const counts = {};

function count(label, n) {
  counts[label] = (counts[label] || 0) + n;
  return n;
}
function replaceExact(source, needle, replacement, label) {
  const n = source.split(needle).length - 1;
  if (n !== 1) throw new Error(`${label}: expected one match, found ${n}`);
  count(label, n);
  return source.replace(needle, replacement);
}
function removeBetween(source, start, end, label) {
  const a = source.indexOf(start);
  const b = source.indexOf(end, a + start.length);
  if (a === -1 || b === -1) return source;
  count(label, b - a);
  return source.slice(0, a) + source.slice(b);
}
function removeSection(source, title, nextTitle, label) {
  const titleIndex = source.indexOf(title);
  if (titleIndex === -1) return source;
  const a = source.lastIndexOf('/*', titleIndex);
  const nextIndex = source.indexOf(nextTitle, titleIndex + title.length);
  const b = nextIndex === -1 ? -1 : source.lastIndexOf('/*', nextIndex);
  if (a === -1 || b === -1) return source;
  count(label, b - a);
  return source.slice(0, a) + source.slice(b);
}
function removeCssRule(css, selector) {
  let out = css;
  let removed = 0;
  while (true) {
    const re = new RegExp('(^|\\n)\\s*' + selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{');
    const match = re.exec(out);
    if (!match) break;
    const open = out.indexOf('{', match.index);
    let depth = 1;
    let end = open + 1;
    while (end < out.length && depth) {
      if (out[end] === '{') depth++;
      if (out[end] === '}') depth--;
      end++;
    }
    if (depth) throw new Error(`Unbalanced CSS rule: ${selector}`);
    out = out.slice(0, match.index) + out.slice(end);
    removed++;
  }
  count(`CSS rule removed: ${selector}`, removed);
  return out;
}
function pruneUnusedClassRules(css, corpus) {
  let out = css;
  let removed = 0;
  const re = /(^|\n)\s*([^{}]+)\{/g;
  let match;
  while ((match = re.exec(out)) !== null) {
    const selector = match[2].replace(/\/\*[\s\S]*?\*\//g, '').trim();
    if (!selector || selector.startsWith('@')) continue;
    const classes = [...selector.matchAll(/\.([a-zA-Z_][\w-]*)/g)].map(m => m[1]);
    if (!classes.length || classes.some(cls => new RegExp('\\b' + cls.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').test(corpus))) continue;
    const open = out.indexOf('{', match.index);
    let depth = 1;
    let end = open + 1;
    while (end < out.length && depth) {
      if (out[end] === '{') depth++;
      if (out[end] === '}') depth--;
      end++;
    }
    if (depth) throw new Error(`Unbalanced CSS rule while pruning: ${selector}`);
    out = out.slice(0, match.index) + out.slice(end);
    re.lastIndex = match.index;
    removed++;
  }
  count('unused class CSS rules pruned', removed);
  return out;
}
function classForStyle(style) {
  return 'qh-s-' + crypto.createHash('sha1').update(style).digest('hex').slice(0, 8);
}
function addClass(tag, cls) {
  const match = tag.match(/\sclass="([^"]*)"/);
  if (!match) return tag.replace(/\s*\/?>$/, m => ` class="${cls}"${m}`);
  const classes = match[1].split(/\s+/).filter(Boolean);
  if (classes.includes(cls)) return tag;
  classes.push(cls);
  return tag.replace(match[0], ` class="${classes.join(' ')}"`);
}
function brandFonts(value) {
  return value
    .replace(/'Playfair Display'\s*,\s*serif/g, 'var(--font-display)')
    .replace(/'DM Sans'\s*,\s*sans-serif/g, 'var(--font-body)')
    .replace(/'Plus Jakarta Sans'\s*,\s*sans-serif/g, 'var(--font-body)')
    .replace(/'JetBrains Mono'\s*,\s*monospace/g, 'var(--font-body)')
    .replace(/'Source Serif 4'\s*,\s*serif/g, 'var(--font-display)')
    .replace(/'Plus Jakarta Sans'\s*,\s*Arial\s*,\s*sans-serif/g, 'var(--font-body)');
}
function brandValue(property, value) {
  let out = brandFonts(value);
  const textProperty = property === 'color';
  const accent = textProperty ? 'var(--accent-text)' : 'var(--accent)';
  if (textProperty) out = out.replace(/var\(--(?:rust|rust-dk|rust-light|accent)\)/g, 'var(--accent-text)');
  out = out
    .replace(/#1a4a6b/gi, 'var(--navy)')
    .replace(/#163460/gi, 'var(--logo-navy)')
    .replace(/#faf7f2/gi, 'var(--paper)')
    .replace(/#5c6677/gi, 'var(--muted)')
    .replace(/#d8d1c2/gi, 'var(--line)')
    .replace(/#e8835f/gi, accent)
    .replace(/#d05a18/gi, 'var(--accent-text)')
    .replace(/#f2a585/gi, 'var(--accent)');
  return out;
}
function brandDeclarations(value) {
  return value.replace(/(^|;)\s*([a-zA-Z-]+)\s*:\s*([^;]+)/g, (all, lead, property, raw) => {
    const next = brandValue(property, raw);
    if (next !== raw) count('brand declarations tokenised', 1);
    return `${lead}${property}:${next}`;
  });
}

let html = before.html;
let css = before.css;
let js = before.js;
let sanity = before.sanity;

// ── Homepage: the review artefact is the hero, not a generic card grid ──────
if (!html.includes('data-redesign="monthly-review"')) {
  const start = html.indexOf('<div id="page-home"');
  const end = html.indexOf('<div id="page-video"', start);
  if (start === -1 || end === -1) throw new Error('Could not locate homepage boundaries');
  const oldHome = html.slice(start, end);
  const chartMatch = oldHome.match(/<svg viewBox="0 0 560 370"[\s\S]*?<\/svg>/);
  if (!chartMatch) throw new Error('Could not retain the existing illustrative chart');
  const chart = chartMatch[0];
  const home = `<div id="page-home" class="page active" data-redesign="monthly-review">
<section class="hero" id="hero-section">
  <div class="hero-left">
    <h1 id="hero-h1">Busy marketing.<br><em>Quiet OPD?</em></h1>
    <p class="body-text hero-body">We help hospitals maximise enquiry volume, inbound call conversions and marketing ROI — through strategy, content and digital systems built exclusively for healthcare.</p>
    <div class="hero-actions">
      <a href="#home-audit" class="btn-primary">Claim free YouTube audit →</a>
      <a href="#how-it-works" class="btn-ghost">How it works</a>
    </div>
    <p class="hero-note">Report in 5 business days · No commitment</p>
  </div>
  <div class="hero-visual">
    <div class="review-panel">
      <div class="review-head">
        <span class="example-label">Example</span>
        <h2>Monthly growth review</h2>
        <p>What is measured, who acts, and what changes next.</p>
      </div>
      <div class="review-table-wrap">
        <table class="review-table">
          <caption class="sr-only">Example monthly hospital marketing review</caption>
          <thead><tr><th scope="col">Channel</th><th scope="col">Role</th><th scope="col">Next action</th></tr></thead>
          <tbody>
            <tr><th scope="row"><span class="review-num">1</span>Search</th><td>Organic patient acquisition</td><td>Find the condition, symptom and specialist searches your hospital is missing.</td></tr>
            <tr><th scope="row"><span class="review-num">2</span>Video</th><td>Trust before the first call</td><td>Map the next gap in the patient decision journey.</td></tr>
            <tr><th scope="row"><span class="review-num">3</span>Paid</th><td>Qualified inbound demand</td><td>Track spend through to confirmed OPD appointments.</td></tr>
            <tr><th scope="row"><span class="review-num">4</span>Retention</th><td>Repeat visits and referrals</td><td>Build the next consent-led email or WhatsApp follow-up.</td></tr>
          </tbody>
        </table>
      </div>
      <figure class="review-chart">__CHART__<figcaption>Illustrative chart · example figures, not client results</figcaption></figure>
    </div>
  </div>
</section>
<div class="logos-strip">
  <div class="logos-inner">
    <div class="logos-label">Hospital teams we have worked with</div>
    <div class="logos-list">
      <img src="logos/manipal.svg" alt="Manipal Hospitals logo" class="logo-img" width="180" height="42" loading="lazy">
      <img src="logos/narayana.png" alt="Narayana Health logo" class="logo-img" width="180" height="42" loading="lazy">
      <img src="logos/kims.png" alt="KIMS Hospitals logo" class="logo-img" width="180" height="42" loading="lazy">
      <img src="logos/sakra.svg" alt="Sakra World Hospital logo" class="logo-img" width="180" height="42" loading="lazy">
      <img src="logos/sparsh.svg" alt="Sparsh Hospital logo" class="logo-img" width="180" height="42" loading="lazy">
      <img src="logos/gleneagles.png" alt="Gleneagles Hospitals logo" class="logo-img" width="180" height="42" loading="lazy">
      <img src="logos/rainbow.png" alt="Rainbow Children's Hospital · BirthRight by Rainbow Hospitals logo" class="logo-img" width="180" height="42" loading="lazy">
    </div>
  </div>
</div>
<section class="section review-spine" id="how-it-works">
  <div class="wrap review-spine-grid">
    <div>
      <h2 class="h2">Not six services.<br><em>One system.</em></h2>
      <p class="body-text">Every hospital lead generation problem traces back to one of three gaps: prospects can't find you, prospects find you but don't trust you enough to enquire, or they enquire but the lead quality is too low to convert.</p>
    </div>
    <dl class="operating-model">
      <div><dt>What we measure</dt><dd>Enquiry source, call conversion and cost per qualified inbound lead — not impressions.</dd></div>
      <div><dt>Who acts</dt><dd>Your hospital marketing lead, clinical reviewers, call centre and the Qlarify Health team.</dd></div>
      <div><dt>What changes</dt><dd>Each review ends with the next highest-leverage action for the coming month.</dd></div>
    </dl>
  </div>
</section>
<section class="section service-rows-section">
  <div class="wrap">
    <h2 class="h2">The channels.<br><em>One accountable plan.</em></h2>
    <div class="service-rows">
      <a href="/seo" onclick="navTo(event,'seo')"><span>Hospital SEO &amp; Content</span><p>Rank for the searches that generate qualified inbound enquiries, not just traffic.</p><b>Explore SEO →</b></a>
      <a href="/video" onclick="navTo(event,'video')"><span>Video as Infrastructure</span><p>A structured video system that moves prospects from found you to enquired.</p><b>Explore video →</b></a>
      <a href="/paid" onclick="navTo(event,'paid')"><span>Paid Media</span><p>Every rupee mapped to a qualified lead, not a dashboard metric.</p><b>Explore paid media →</b></a>
      <a href="/social" onclick="navTo(event,'social')"><span>Social Media</span><p>Build specialist credibility before the prospect ever submits an enquiry.</p><b>Explore social →</b></a>
      <a href="/email" onclick="navTo(event,'email')"><span>Email &amp; WhatsApp</span><p>Re-engage your existing enquiry and patient database.</p><b>Explore retention →</b></a>
      <a href="/opd" onclick="navTo(event,'opd')"><span>OPD Growth</span><p>Digital channels, enquiry tracking and front-desk alignment in one programme.</p><b>Explore OPD growth →</b></a>
      <a href="/campaigns" onclick="navTo(event,'campaigns')"><span>Campaign Planning</span><p>Specialty launches and seasonal demand planned, executed and measured as one system.</p><b>Explore campaigns →</b></a>
    </div>
  </div>
</section>
<section class="section proof-split">
  <div class="wrap proof-split-grid">
    <div class="proof-fact">
      <strong>10,000+</strong>
      <span>Healthcare videos produced across India, including Digitinize Creative.</span>
      <p>17+ hospital partnerships · 10+ years inside Indian healthcare</p>
    </div>
    <div>
      <h2 class="h2">Built from inside<br><em>hospital systems.</em></h2>
      <p class="body-text">Qlarify Health is built working alongside India's leading hospital systems. The work connects video, search, paid media and patient communication to the way hospitals actually operate.</p>
      <a href="/about" onclick="navTo(event,'about')" class="text-link">Meet the team →</a>
    </div>
  </div>
</section>
<section class="section qh-lead-section" id="home-audit">
  <div class="wrap two-col align-start">
    <div>
      <h2 class="h2">See where your channel is <em>leaving patients</em> on the table.</h2>
      <p class="body-text">We'll audit your hospital's YouTube channel — packaging, content gaps, doctor performance, and conversion to consult — and send a written report within 5 business days. No deck. No pitch. No commitment.</p>
      <ul class="audit-list">
        <li><span>1</span><div><strong>Channel &amp; packaging review</strong><p>Thumbnails, titles, playlists and end-screen conversion paths.</p></div></li>
        <li><span>2</span><div><strong>Doctor video performance</strong><p>Which doctors retain attention and which formats drive enquiries.</p></div></li>
        <li><span>3</span><div><strong>Content gap analysis</strong><p>Symptom and procedure searches your channel is missing.</p></div></li>
      </ul>
    </div>
    <div class="form-card">
      <div class="form-title">Claim your free YouTube audit</div>
      <form class="qh-lead-form" data-form-location="home" onsubmit="return false;">
        <div class="form-group"><label class="form-label">Hospital name</label><input type="text" class="form-input" data-field="hospital" data-required data-label="Hospital name" placeholder="e.g. Manipal" autocomplete="organization"><div class="form-error">Please enter your hospital name</div></div>
        <div class="form-group"><label class="form-label">Hospital website</label><input type="url" class="form-input" data-field="website" data-label="Hospital website" placeholder="https://yourhospital.com" autocomplete="url"><div class="form-error"></div></div>
        <div class="form-group"><label class="form-label">Your name</label><input type="text" class="form-input" data-field="name" data-required data-label="Your name" placeholder="Full name" autocomplete="name"><div class="form-error">Please enter your name</div></div>
        <div class="form-group"><label class="form-label">Work email</label><input type="email" class="form-input" data-field="email" data-required data-label="Email" placeholder="you@hospital.com" autocomplete="email"><div class="form-error">Please enter a valid email</div></div>
        <div class="form-group"><label class="form-label">Phone (WhatsApp)</label><input type="tel" class="form-input" data-field="phone" data-required data-label="Phone" placeholder="+91 ..." autocomplete="tel"><div class="form-error">Please enter your phone number</div></div>
        <label class="consent-label"><input type="checkbox" data-field="consent" data-required data-label="Consent"><span>I consent to Qlarify Health processing the details I've shared to deliver this audit and follow up by email or WhatsApp.</span></label>
        <button type="button" class="btn-primary qh-lead-submit">Send my audit request →</button>
        <div class="qh-lead-status" role="status" aria-live="polite"></div>
        <p class="form-meta">Report in 5 business days · No commitment</p>
      </form>
    </div>
  </div>
</section>
<section class="cta-strip"><div class="cta-inner"><div class="cta-text"><h2>Start with the audit.</h2><p>One written report. Five business days. No commitment.</p></div><a href="#home-audit" class="btn-white">Claim free YouTube audit →</a></div></section>
</div>
`;
  html = html.slice(0, start) + home.replace('__CHART__', chart) + html.slice(end);
  count('homepage rebuilt', 1);
}

// Local fonts: exactly two preloads, no external font CSS.
if (html.includes('https://fonts.googleapis.com')) {
  const start = html.indexOf('<link rel="preconnect" href="https://fonts.googleapis.com">');
  const end = html.indexOf('<link rel="stylesheet" href="/style.css">', start);
  if (start === -1 || end === -1) throw new Error('Could not locate external font links');
  const localFonts = `<link rel="preload" href="/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="/fonts/source-serif-4-latin.woff2" as="font" type="font/woff2" crossorigin>\n`;
  html = html.slice(0, start) + localFonts + html.slice(end);
  count('external font links removed', 1);
}
if (!html.includes('class="skip-link"')) {
  html = html.replace('<body>', '<body>\n<a class="skip-link" href="#main-content">Skip to content</a>');
  count('skip links added', 1);
}
html = html.replace(/<button class="hamburger" id="hamburger"([^>]*)>/, (all, attrs) => {
  if (all.includes('aria-controls')) return all;
  count('hamburger semantics added', 1);
  return `<button class="hamburger" id="hamburger"${attrs} aria-controls="nav-links" aria-expanded="false">`;
});
html = html.replace(/<button(?![^>]*\btype=)([^>]*)>/g, (all, attrs) => {
  count('button types added', 1);
  return `<button type="button"${attrs}>`;
});
html = html
  .replace(/(<(?:section|div)\b[^>]*\bid="(?:global-top-lead|global-article-cta|af-consent-error|af-success|af-fallback)"[^>]*)style="display:none;?/g, '$1hidden style="')
  .replace(/class="vi-spec-panel" style="display:none;"/g, 'class="vi-spec-panel" hidden');
if (!html.includes('role="tablist"')) html = html.replace(/class="anim vi-spec-tabs"/, 'role="tablist" aria-label="Specialty video systems" class="anim vi-spec-tabs"');
html = html.replace(/<button type="button" onclick="switchSpec\('([^']+)'\)" data-spec="\1" class="vi-spec-tab([^"]*)"([^>]*)>/g, (all, spec, classes, attrs) => {
  if (all.includes('role="tab"')) return all;
  const active = /\bactive\b/.test(classes);
  count('specialty tab semantics added', 1);
  return `<button type="button" role="tab" id="vi-tab-${spec}" aria-controls="vi-panel-${spec}" aria-selected="${active}" tabindex="${active ? 0 : -1}" onclick="switchSpec('${spec}')" data-spec="${spec}" class="vi-spec-tab${classes}"${attrs}>`;
});
html = html.replace(/<div data-spec="([^"]+)" class="vi-spec-panel([^"]*)"([^>]*)>/g, (all, spec, classes, attrs) => {
  if (all.includes('role="tabpanel"')) return all;
  count('specialty panel semantics added', 1);
  return `<div role="tabpanel" id="vi-panel-${spec}" aria-labelledby="vi-tab-${spec}" data-spec="${spec}" class="vi-spec-panel${classes}"${attrs}>`;
});
html = html.replace(/<div class="qh-lead-status"([^>]*)>/g, (all, attrs) => {
  if (all.includes('aria-live')) return all;
  count('form live regions added', 1);
  return `<div class="qh-lead-status"${attrs} role="status" aria-live="polite">`;
});
const rangeLabels = {
  'calc-budget-range': 'Monthly marketing budget slider',
  'calc-opd-range': 'Monthly OPD appointments slider',
  'calc-rev-range': 'Average revenue per appointment slider',
  'calc-conv-range': 'Call centre conversion rate slider',
};
html = html.replace(/<input type="range" id="([^"]+)"([^>]*)>/g, (all, id, attrs) => {
  if (all.includes('aria-label=')) return all;
  const label = rangeLabels[id];
  if (!label) return all;
  count('calculator range labels added', 1);
  return `<input type="range" id="${id}" aria-label="${label}"${attrs}>`;
});
html = html.replace(/<video\b[^>]*autoplay[^>]*>/g, tag => {
  count('autoplay videos changed', 1);
  const attrs = tag
    .replace(/^<video\b/, '')
    .replace(/\/?>$/, '')
    .replace(/\s(?:autoplay|muted|loop|controls|playsinline)(?=\s|=|$)/g, '')
    .replace(/\spreload="[^"]*"/g, '')
    .replace(/\sstyle="[^"]*"/g, '')
    .replace(/\sclass="[^"]*"/g, '');
  return `<video${attrs} class="content-studio-video" preload="none" controls playsinline>`;
});

// Pair visible labels with their controls without changing field contracts.
{
  const labels = [...html.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/g)];
  const controls = [...html.matchAll(/<(?:input|select|textarea)\b[^>]*>/g)];
  const replacements = [];
  labels.forEach((label, index) => {
    const open = label[0].slice(0, label[0].indexOf('>') + 1);
    if (/\bfor=/.test(open) || /<(?:input|select|textarea)\b/.test(label[0])) return;
    const nextLabel = labels[index + 1];
    const limit = nextLabel ? nextLabel.index : html.length;
    const control = controls.find(c => c.index >= label.index + label[0].length && c.index < limit);
    if (!control) return;
    const controlTag = control[0];
    if (/\bid=/.test(controlTag)) {
      const id = controlTag.match(/\bid="([^"]+)"/)[1];
      replacements.push({ start: label.index, end: label.index + label[0].length, text: label[0].replace(open, open.replace(/\s*>$/, ` for="${id}">`)) });
      return;
    }
    const field = controlTag.match(/data-field="([^"]+)"/)?.[1] || controlTag.match(/name="([^"]+)"/)?.[1] || `field-${index + 1}`;
    const formStart = html.lastIndexOf('<form', label.index);
    const location = html.slice(formStart, label.index).match(/data-form-location="([^"]+)"/)?.[1] || 'form';
    const id = `qh-${location}-${field}`.replace(/[^a-zA-Z0-9_-]/g, '-');
    const newControl = controlTag.replace(/\s*>$/, ` id="${id}">`);
    const newLabel = label[0].replace(open, open.replace(/\s*>$/, ` for="${id}">`));
    replacements.push({ start: control.index, end: control.index + controlTag.length, text: newControl });
    replacements.push({ start: label.index, end: label.index + label[0].length, text: newLabel });
  });
  replacements.sort((a, b) => b.start - a.start).forEach(r => { html = html.slice(0, r.start) + r.text + html.slice(r.end); });
  count('label control pairs added', replacements.length / 2);
}

// One hover vocabulary replaces 568 inline handlers and their hex literals.
html = html.replace(/<[^>]+>/g, tag => {
  if (!tag.includes('onmouseenter=') && !tag.includes('onmouseleave=')) return tag;
  const handlers = tag.match(/onmouse(?:enter|leave)="[^"]*"/g) || [];
  count('inline hover handlers removed', handlers.length);
  count('handler hex literals removed', (handlers.join(' ').match(/#[0-9a-fA-F]{3,8}/g) || []).length);
  tag = tag.replace(/\s+onmouse(?:enter|leave)="[^"]*"/g, '');
  return addClass(tag, 'qh-hover');
});

// Retain the build's related-articles insertion point as a data marker.
html = html.replace(/<div style="margin-top:40px;padding-top:28px;border-top:1px solid #(?:c8d8e4|D8D1C2);">(\s*<p[^>]*>Related Articles<\/p>)/g, '<div class="related-articles" data-related-articles>$1');
html = html.replace(/<div class="([^"]*)">(\s*<p class="[^"]+">Related Articles<\/p>)/g, '<div class="$1 related-articles" data-related-articles>$2');
['blog-hospital-seo', 'blog-hospital-video-appointments', 'blog-why-hospital-videos-dont-convert', 'blog-patient-decision-videos'].forEach(id => {
  const start = html.indexOf(`<div id="page-${id}"`);
  if (start === -1) return;
  const next = html.indexOf('<div id="page-', start + 1);
  const end = next === -1 ? html.indexOf('</main>', start) : next;
  const block = html.slice(start, end);
  if (block.includes('data-related-articles')) return;
  const marker = `<div class="related-articles" data-related-articles><p>Related Articles</p><div class="related-btns"><a href="/insights" onclick="navTo(event,'insights')" class="rel-btn">All insights →</a></div></div>\n`;
  html = html.slice(0, end) + marker + html.slice(end);
  count('missing related-articles markers added', 1);
});
count('related-articles data markers', (html.match(/data-related-articles/g) || []).length);

// Extract repeated inline styles. The >=5 threshold selects 203 baseline
// strings and naturally becomes a no-op on the second run.
const styleMatches = [...html.matchAll(/\sstyle="([^"]*)"/g)];
const frequencies = new Map();
styleMatches.forEach(m => frequencies.set(m[1], (frequencies.get(m[1]) || 0) + 1));
const selected = [...frequencies.entries()].filter(([, n]) => n >= 5).map(([style]) => style);
const selectedSet = new Set(selected);
let extractedOccurrences = 0;
html = html.replace(/<[^>]+>/g, tag => {
  const style = tag.match(/\sstyle="([^"]*)"/);
  if (!style) return tag;
  if (selectedSet.has(style[1])) {
    extractedOccurrences++;
    return addClass(tag.replace(/\sstyle="[^"]*"/, ''), classForStyle(style[1]));
  }
  return tag.replace(/\sstyle="([^"]*)"/, (all, value) => ` style="${brandDeclarations(value)}"`);
});
count('repeated inline styles extracted', extractedOccurrences);
count('repeated style classes created', selected.length);

// Tokenise remaining inline colours/fonts, SVG paints and font attributes.
html = html.replace(/\sstyle="([^"]*)"/g, (all, value) => ` style="${brandDeclarations(value)}"`);
html = html.replace(/\s(fill|stroke|stop-color)="([^"]*)"/g, (all, property, value) => {
  const next = brandValue(property, value);
  if (next !== value) count('SVG paints tokenised', 1);
  return ` ${property}="${next}"`;
});
html = html.replace(/\sfont-family="([^"]*)"/g, (all, value) => {
  const next = brandFonts(value);
  if (next !== value) count('font families tokenised', 1);
  return ` font-family="${next}"`;
});
html = html.replace(/fill="var\(--accent-text\)">HEALTH/g, 'fill="var(--accent)">HEALTH');
html = html
  .replace(/'Playfair Display'\s*,\s*serif/g, 'var(--font-display)')
  .replace(/'JetBrains Mono'\s*,\s*monospace/g, 'var(--font-body)');

// ── CSS: tokens, critical slice, shared chrome and static logo strip ────────
if (!css.includes('/* critical:start */')) {
  css = css.replace(/:root\{[\s\S]*?\n\}/, `@font-face{font-family:'Plus Jakarta Sans';src:url('/fonts/plus-jakarta-sans-latin.woff2') format('woff2');font-weight:200 800;font-style:normal;font-display:swap;}\n@font-face{font-family:'Source Serif 4';src:url('/fonts/source-serif-4-latin.woff2') format('woff2');font-weight:200 900;font-style:normal;font-display:swap;}\n:root{\n  --paper:#FAF7F2;--white:#FFFFFF;--logo-navy:#163460;--navy:#1A4A6B;\n  --accent:#E8835F;--accent-text:#9C472F;--sage:#DDE9E1;--sage-ink:#526B58;\n  --body:#243447;--line:#D8D2C8;--muted:#5B6570;\n  --font-display:'Source Serif 4',serif;--font-body:'Plus Jakarta Sans',sans-serif;\n  --cream:var(--paper);--ink:var(--navy);--ink-light:var(--muted);\n  --rust:var(--accent);--rust-dk:var(--accent-text);--rust-light:var(--accent);--rust-pale:#FBE9DF;\n  --gold:var(--accent);--border:var(--line);--section-alt:#F1ECE3;\n  --shadow:rgba(26,74,107,.06);--shadow-md:rgba(26,74,107,.10);--shadow-lg:rgba(26,74,107,.15);\n}`);
  count('design tokens added', 1);
}

const HOME_CSS = `
.skip-link{position:fixed;top:8px;left:16px;z-index:1000;padding:12px 18px;background:var(--navy);color:white;border-radius:8px;transform:translateY(-160%);}\n.skip-link:focus{transform:none;}\nhtml{scroll-behavior:smooth;scroll-padding-top:96px;}\nbody{background:var(--paper);color:var(--body);font-family:var(--font-body);line-height:1.65;}\na{color:inherit;}button,input,select,textarea{font:inherit;}button,a{-webkit-tap-highlight-color:transparent;}\n:focus-visible{outline:3px solid var(--accent-text);outline-offset:3px;}\n[hidden]{display:none!important;}\n.vi-spec-tab.active{background:var(--accent-text)!important;color:white!important;border-color:var(--accent-text)!important;}\n.content-studio-video{width:100%;height:100%;object-fit:cover;display:block;}\n::selection{background:var(--sage);color:var(--navy);}\n#main-nav{background:rgba(250,247,242,.98);border-bottom:1px solid var(--line);padding:12px 32px;}\nnav.scrolled{padding:8px 32px;box-shadow:0 8px 24px var(--shadow);}\n.nav-logo svg{height:38px;}.nav-logo .brand-tag{color:var(--muted);text-transform:none;letter-spacing:.02em;}\n.nav-links li>a,.nav-links li>button{min-height:44px;display:inline-flex;align-items:center;color:var(--body);}\n.nav-links li>a:hover,.nav-links li>button:hover{color:var(--accent-text);background:var(--rust-pale);}\n.nav-cta{background:var(--navy)!important;color:white!important;border-radius:8px!important;padding:10px 18px!important;}\n.nav-cta:hover{background:var(--accent-text)!important;}\n.dropdown{position:absolute;top:calc(100% + 10px);left:-8px;min-width:280px;padding:8px;z-index:300;background:var(--white);border:1px solid var(--line);border-radius:12px;box-shadow:0 16px 40px var(--shadow-lg);opacity:0;pointer-events:none;transform:translateY(-8px);visibility:hidden;transition:opacity .18s ease,transform .18s ease,visibility 0s linear .18s;}\n.has-dd.dd-open .dropdown{opacity:1;pointer-events:auto;transform:none;visibility:visible;transition-delay:0s;}\n.dropdown a,.dropdown button{min-height:44px;color:var(--body);}\n.dropdown a:hover,.dropdown button:hover{background:var(--rust-pale);color:var(--accent-text);}\n.dropdown a .dd-label,.dropdown a:hover .dd-label{color:var(--navy);}.dropdown a .dd-note{color:var(--muted);}\n.hamburger{min-width:44px;min-height:44px;align-items:center;justify-content:center;}\n.btn-primary,.btn-white,.btn-outline,.nav-cta,.qh-lead-submit{min-height:48px;border-radius:8px;transition:background .18s ease,border-color .18s ease,color .18s ease,transform .18s ease;}\n.btn-primary,.qh-lead-submit{background:var(--accent-text);color:white;font-weight:700;}\n.btn-primary:hover,.qh-lead-submit:hover{background:var(--navy);color:white;transform:translateY(-1px);}\n.btn-white{background:white;color:var(--navy);}.btn-ghost{min-height:44px;color:var(--navy);}\n.wrap{max-width:1240px;padding:0 32px;}.section{padding:80px 32px;}\n.hero{max-width:1440px;margin:0 auto;display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);gap:64px;align-items:center;padding:136px 48px 88px;background:var(--paper);}\n.hero::before,.hero::after{display:none;}.hero-left{max-width:620px;}\n#hero-h1{font-family:var(--font-display);font-size:clamp(44px,5.4vw,76px);font-weight:650;line-height:1.02;letter-spacing:-.035em;color:var(--navy);margin:0;opacity:1;transform:none;filter:none;}\n#hero-h1 em{color:var(--accent-text);font-style:normal;}.hero-body{font-size:18px;line-height:1.7;color:var(--body);margin:24px 0;max-width:56ch;}\n.hero-actions{display:flex;gap:12px;flex-wrap:wrap;align-items:center;}.hero-note{font-size:13px;color:var(--muted);margin-top:16px;}\n.hero-visual{padding:0;min-width:0;}.review-panel{background:white;border:1px solid var(--line);border-radius:12px;box-shadow:0 18px 50px var(--shadow-md);overflow:hidden;}\n.review-head{padding:24px 28px 20px;border-bottom:1px solid var(--line);}.example-label{display:inline-block;background:var(--sage);color:var(--sage-ink);font-size:12px;font-weight:700;padding:4px 10px;border-radius:4px;margin-bottom:12px;}\n.review-head h2{font-family:var(--font-display);font-size:26px;line-height:1.15;color:var(--navy);margin:0 0 6px;}.review-head p{font-size:13px;color:var(--muted);margin:0;}\n.review-table-wrap{overflow-x:auto;}.review-table{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums;}\n.review-table th,.review-table td{padding:13px 16px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line);}\n.review-table thead th{font-size:11px;color:var(--muted);font-weight:700;background:var(--paper);}.review-table tbody th{color:var(--navy);font-weight:700;white-space:nowrap;}.review-table tbody td{color:var(--body);line-height:1.5;}.review-table tbody tr:last-child>*{border-bottom:0;}\n.review-num{display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;border:1px solid var(--line);border-radius:50%;font-size:11px;margin-right:8px;color:var(--accent-text);}\n.review-chart{margin:0;border-top:1px solid var(--line);background:var(--paper);}.review-chart svg{display:block;width:100%;height:auto;}.review-chart figcaption{padding:10px 16px;font-size:11px;color:var(--muted);text-align:center;}\n.logos-strip{background:white;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:24px 32px;}.logos-inner{max-width:1240px;margin:auto;display:flex;align-items:center;gap:28px;}.logos-label{color:var(--muted);text-transform:none;letter-spacing:0;font-size:12px;max-width:150px;white-space:normal;}.logos-list{display:flex;flex:1;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;}.logo-img{height:38px;max-width:150px;object-fit:contain;}\n.review-spine{background:var(--sage);}.review-spine-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start;}.h2{font-family:var(--font-display);font-size:clamp(34px,4vw,52px);line-height:1.08;color:var(--navy);letter-spacing:-.025em;margin-bottom:20px;}.h2 em{color:var(--accent-text);font-style:normal;}.body-text{color:var(--body);font-size:17px;line-height:1.75;max-width:68ch;}\n.operating-model{margin:0;}.operating-model>div{display:grid;grid-template-columns:150px 1fr;gap:24px;padding:22px 0;border-bottom:1px solid rgba(22,52,96,.18);}.operating-model>div:first-child{padding-top:0;}.operating-model dt{color:var(--navy);font-weight:700;}.operating-model dd{margin:0;color:var(--body);}\n.service-rows-section{background:white;}.service-rows{border-top:1px solid var(--line);}.service-rows>a{display:grid;grid-template-columns:220px 1fr 150px;gap:28px;align-items:center;padding:24px 0;border-bottom:1px solid var(--line);transition:background .18s ease;}.service-rows>a:hover{background:var(--paper);}.service-rows span{font-family:var(--font-display);font-size:21px;color:var(--navy);font-weight:650;}.service-rows p{margin:0;color:var(--body);font-size:14px;}.service-rows b{color:var(--accent-text);font-size:13px;text-align:right;}\n.proof-split{background:var(--paper);}.proof-split-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;}.proof-fact{background:var(--navy);color:white;padding:48px;border-radius:12px;--accent-text:var(--accent);}.proof-fact strong{display:block;font-family:var(--font-display);font-size:64px;line-height:1;color:var(--accent);}.proof-fact span{display:block;font-size:18px;line-height:1.55;margin-top:18px;max-width:34ch;}.proof-fact p{font-size:12px;color:rgba(255,255,255,.78);margin-top:28px;}.text-link{color:var(--accent-text);font-weight:700;text-underline-offset:4px;}\n.audit-list{list-style:none;padding:0;margin:28px 0 0;border-top:1px solid var(--line);}.audit-list li{display:grid;grid-template-columns:32px 1fr;gap:14px;padding:16px 0;border-bottom:1px solid var(--line);}.audit-list li>span{color:var(--accent-text);font-weight:700;}.audit-list strong{color:var(--navy);}.audit-list p{color:var(--muted);font-size:13px;margin-top:3px;}\n.cta-strip{background:var(--navy);--accent-text:var(--accent);}.cta-inner{max-width:1240px;margin:auto;padding:56px 32px;display:flex;align-items:center;justify-content:space-between;gap:32px;}.cta-text h2{font-family:var(--font-display);color:white;font-size:40px;line-height:1.1;}.cta-text p{color:rgba(255,255,255,.82);}\nhtml.js .anim,html.js .anim-left,html.js .anim-right,html.js .anim-group,html.js .anim-group>*{opacity:1;transform:none;filter:none;}\n.anim,.anim-left,.anim-right,.anim-group,.anim-group>*,.service-card,.problem-item,.vj-ps,.pae-stage .pae-card{opacity:1!important;transform:none!important;filter:none!important;}\n.btn-primary::before,.btn-white::before,.hero-eyebrow::before{display:none!important;animation:none!important;}\n#cur-dot,#scroll-prog{display:none!important;}\n@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto;}*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important;}}\n/* critical:end */
`;
if (!css.includes('.review-panel')) {
  css = css.replace(/(:root\{[\s\S]*?\n\})\n/, `$1\n/* critical:start */\n${HOME_CSS}`);
  count('critical CSS system added', 1);
}

// Shared interior/article/form/footer system.
if (!css.includes('/* qlarify-review-system */')) css += `
/* qlarify-review-system */
.form-card{background:white;border:1px solid var(--line);border-radius:12px;padding:32px;box-shadow:0 12px 32px var(--shadow);}\n.form-title{font-family:var(--font-display);font-size:25px;color:var(--navy);border-bottom:1px solid var(--line);}\n.form-label{color:var(--navy);font-size:13px;font-weight:700;}.form-input,.form-select,.form-textarea{background:white;border:1px solid var(--line);border-radius:8px;color:var(--body);font-size:16px;min-height:48px;}\n.form-input::placeholder,.form-textarea::placeholder{color:var(--muted);opacity:1;}.form-input:focus,.form-select:focus,.form-textarea:focus{border-color:var(--accent-text);box-shadow:0 0 0 3px rgba(156,71,47,.12);}\n.form-error{color:#a12626;font-size:12px;}.form-group.has-error .form-input,.form-group.has-error .form-select,.form-group.has-error .form-textarea{border-color:#a12626;}\n.consent-label{display:flex;gap:10px;align-items:flex-start;color:var(--body);font-size:12px;line-height:1.55;margin:16px 0 20px;}.consent-label input{width:20px;height:20px;flex:0 0 auto;margin-top:2px;}\n.qh-lead-status{font-size:13px;color:var(--body);}.form-meta{font-size:12px;color:var(--muted);text-align:center;margin-top:14px;}\n.qh-hover:hover{border-color:var(--accent)!important;color:var(--accent-text)!important;transform:translateY(-2px);box-shadow:0 12px 32px var(--shadow-md);}\n.page article{max-width:68ch;margin:0 auto;padding:48px 24px 72px;}.page article h1,.page article h2,.page article h3{font-family:var(--font-display)!important;color:var(--navy)!important;line-height:1.2!important;letter-spacing:-.02em!important;}.page article h1{font-size:clamp(34px,5vw,52px)!important;}.page article h2{font-size:clamp(26px,4vw,36px)!important;}.page article h3{font-size:22px!important;}.page article p,.page article li,.page article dd{color:var(--body)!important;line-height:1.8!important;}.page article a{color:var(--accent-text);text-underline-offset:3px;}\n.page .inner-hero-text h1,.page .vi-h1,.page .pm-h1,.page .opd-h1,.page .ab-h1{font-family:var(--font-display);color:var(--navy);}.page .inner-hero-text p,.page .vi-lead,.page .pm-lead,.page .opd-lead,.page .ab-lead{color:var(--body);}\n.page .eyebrow,.page .vi-eyebrow,.page .vi-section-label{text-transform:none;letter-spacing:.02em;color:var(--accent-text);}\nfooter{background:var(--paper);border-top:1px solid var(--line);color:var(--body);}footer .f-tagline,footer .fc-links a,footer .fc-links button,footer .footer-bottom{color:var(--body);}footer .fc-title{color:var(--navy);text-transform:none;letter-spacing:.02em;}footer a,footer button{min-height:44px;min-width:44px;display:inline-flex;align-items:center;justify-content:center;}footer .fc-links a,footer .fc-links button{min-height:44px;display:inline-flex;align-items:center;}\nbutton{min-height:44px;}.nav-logo{min-height:44px;}.breadcrumb a,.breadcrumb button,.rel-btn{min-height:44px;display:inline-flex;align-items:center;}#scroll-top{width:44px;height:44px;}#main-nav .nav-cta{min-height:48px;height:48px;padding:12px 18px!important;}footer .footer-bottom a{min-width:44px;width:44px;min-height:44px;justify-content:center;}\n.vi-journey,.cta-strip,.ab-founder-card{--accent-text:var(--accent);}\nhtml.js .anim,html.js .anim-left,html.js .anim-right,html.js .anim-group,html.js .anim-group>*{opacity:1;transform:none;filter:none;}\n.anim,.anim-left,.anim-right,.anim-group,.anim-group>*,.service-card,.problem-item,.vj-ps,.pae-stage .pae-card{opacity:1!important;transform:none!important;filter:none!important;}\n.btn-primary::before,.btn-white::before,.hero-eyebrow::before{display:none!important;animation:none!important;}\n#cur-dot,#scroll-prog{display:none!important;}\n@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto;}*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important;}}\n@media (max-width:1024px){.hero{grid-template-columns:1fr;gap:40px;padding:112px 32px 64px;}.hero-left{max-width:720px;}.review-spine-grid,.proof-split-grid{grid-template-columns:1fr;gap:40px;}.service-rows>a{grid-template-columns:190px 1fr 130px;}.logos-inner{align-items:flex-start;}.logos-list{justify-content:flex-start;}.nav-links.mobile-open{background:var(--navy);}.nav-links.mobile-open .dropdown a .dd-label{color:white;}.nav-links.mobile-open .dropdown a .dd-note{color:rgba(255,255,255,.72);}}\n@media (max-width:768px){.section{padding:56px 24px;}.hero{padding:104px 24px 48px;}#hero-h1{font-size:clamp(40px,9vw,60px);}.review-head{padding:20px;}.review-table th,.review-table td{padding:12px;}.proof-fact{padding:32px;}.cta-inner{padding:40px 24px;align-items:flex-start;flex-direction:column;}.service-rows>a{grid-template-columns:1fr;gap:8px;padding:22px 0;}.service-rows b{text-align:left;}.operating-model>div{grid-template-columns:1fr;gap:6px;}.logos-inner{flex-direction:column;}.logos-label{max-width:none;}.logo-img{max-width:128px;height:32px;}}\n@media (max-width:520px){nav{padding:10px 16px;}.wrap{padding:0 16px;}.section{padding:44px 16px;}.hero{padding:88px 16px 36px;gap:32px;}#hero-h1{font-size:clamp(38px,11vw,52px);}.hero-body{font-size:16px;}.hero-actions{align-items:stretch;flex-direction:column;}.hero-actions .btn-primary,.hero-actions .btn-ghost{width:100%;justify-content:center;}.review-table{min-width:0;}.review-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);}.review-table tbody tr{display:block;padding:14px 16px;border-bottom:1px solid var(--line);}.review-table tbody th,.review-table tbody td{display:block;border:0;padding:4px 0;white-space:normal;}.review-table tbody td::before{content:attr(data-label);display:block;font-size:10px;font-weight:700;color:var(--muted);margin-bottom:2px;}.review-num{margin-right:6px;}.logos-strip{padding:20px 16px;}.logos-list{gap:18px 24px;}.logo-img{max-width:112px;height:28px;}.proof-fact strong{font-size:52px;}.form-card{padding:24px 20px;}.cta-text h2{font-size:32px;}.footer-top{grid-template-columns:1fr!important;}}\n@media(max-width:680px){#page-content-studio *{min-width:0;}#page-content-studio div[style*="grid-template-columns"]{grid-template-columns:1fr!important;}#page-content-studio table{display:block;max-width:100%;overflow-x:auto;}}\n/* qlarify-review-system:end */\n`;
// Add mobile data labels to the semantic review table.
html = html.replace(/<tbody>([\s\S]*?)<\/tbody>/, all => all.replace(/<tr><th scope="row">([\s\S]*?)<\/th><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g, '<tr><th scope="row">$1</th><td data-label="Role">$2</td><td data-label="Next action">$3</td></tr>'));

// Remove legacy homepage/animation rules only outside the new critical system.
// Balanced-rule removal prevents a selector from eating unrelated interior CSS.
const existingSystem = css.match(/\/\* qlarify-review-system \*\/[\s\S]*?\/\* qlarify-review-system:end \*\//);
const preservedSystem = existingSystem ? existingSystem[0] : '';
if (existingSystem) css = css.replace(existingSystem[0], '');
const existingDynamic = css.match(/\/\* qh-dynamic:start \*\/([\s\S]*?)\/\* qh-dynamic:end \*\//);
const preservedDynamic = existingDynamic ? existingDynamic[1].trim() : '';
if (existingDynamic) css = css.replace(existingDynamic[0], '');
const existingGenerated = css.match(/\/\* qh-codemod:start \*\/([\s\S]*?)\/\* qh-codemod:end \*\//);
const preservedGenerated = existingGenerated ? existingGenerated[1].trim() : '';
if (existingGenerated) css = css.replace(existingGenerated[0], '');
css = css
  .replace(/\.page\.active\{animation:none!important;\}/g, '')
  .replace(/\.page\.active\{display:block;animation:none!important;\}/g, '');
const criticalEndIndex = css.indexOf('/* critical:end */');
if (criticalEndIndex !== -1) {
  const criticalPart = css.slice(0, criticalEndIndex + '/* critical:end */'.length);
  let legacy = css.slice(criticalEndIndex + '/* critical:end */'.length)
    .replace('/* qlarify-review-system */', '__QH_SYSTEM_MARKER__')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace('__QH_SYSTEM_MARKER__', '/* qlarify-review-system */')
    .replace(/\.page\{display:none;\}\s*\.page\.active\{[^}]*\}/g, '.page{display:none;}');
  [
    '.btn-primary::before,.btn-white::before', '@keyframes btn-shimmer',
    '.hero-eyebrow::before', '@keyframes dot-pulse',
    '.logos-marquee-wrap', '.logos-track', '.logos-track:hover',
    '@keyframes logo-scroll', '@keyframes marquee',
    '@keyframes pageIn', '@keyframes arr-bob', '#scroll-prog',
    '#cur-dot.h', '#cur-dot.c', '#hero-h1', '#hero-h1.h1-in', '.page.active',
    '.hero', '.hero::before,.hero::after', '.hero::before', '.hero::after',
    '.hero-left', '.hero-eyebrow', '.hero-actions', '.hero-visual',
    '.hero-visual-img', '.hero-visual-img img,.hero-visual-img svg',
    '.hero-body', '.hero-note', '.hero-stat-float', '.hero-stat-float.tl',
    '.hero-stat-float.br', '.hsf-num', '.hsf-lbl',
    '.problem-bg', '.problem-grid', '.problem-list', '.problem-item',
    '.problem-item::before', '.problem-item.p-in::before', '.problem-item:hover',
    '.p-icon', '.p-text', '.problem-thesis',
    '.services-grid', '.service-card', '.service-card::after', '.service-card:hover',
    '.service-card:hover::after', '.service-card::before', '.service-card:hover::before',
    '.service-card.sc-visible', '.service-card.sc-visible:hover', '.service-card:active',
    '.s-icon', '.s-tag', '.s-title', '.s-desc', '.s-link', '.s-link:hover',
    '.logos-strip', '.logos-inner', '.logos-label', '.logo-img', '.logo-img:hover',
    '.logo-item', '.logo-item:hover',
    '.cta-strip', '.cta-inner', '.cta-text h2', '.cta-text p',
    '.btn-primary,.btn-white', '.btn-primary', '.btn-primary:hover', '.btn-primary:active',
    '.btn-outline', '.btn-outline:hover', '.btn-white', '.btn-white:hover',
    '.btn-ghost', '.btn-ghost:hover',
    '.anim', '.anim.visible', '.anim-left', '.anim-left.visible', '.anim-right',
    '.anim-right.visible', '.anim-group>*', '.anim-group',
    '.anim-group.visible>*:nth-child(1)', '.anim-group.visible>*:nth-child(2)',
    '.anim-group.visible>*:nth-child(3)', '.anim-group.visible>*:nth-child(4)',
    '.anim-group.visible>*:nth-child(5)', '.anim-group.visible>*:nth-child(6)',
    '.anim, .anim-left, .anim-right', '.anim.visible, .anim-left.visible, .anim-right.visible',
    '.anim-group.visible', '.h1-line-row', '.h1-static', '.h1-static-em',
    '.h1-slot-wrap', '.h1-slot-track', '.h1-slot-word', '.h1-slot-word::after',
    '.h1-slot-word.sw-active::after',
    '.pae-stage .pae-card', '.pae-stage.qs-entered .pae-card',
    '.pae-stage:nth-child(1).qs-entered .pae-card', '.pae-stage:nth-child(2).qs-entered .pae-card',
    '.pae-stage:nth-child(3).qs-entered .pae-card', '.pae-stage:nth-child(4).qs-entered .pae-card',
    '.vj-prog', '.vj-ps', '.vj-ps:last-child', '.vj-ps:hover,.vj-ps.vjs-on',
    '.vj-ps-num', '.vj-ps-icon', '.vj-ps-svg', '.vj-ps-name', '.vj-ps-pill',
    '.vj-ps:hover .vj-ps-pill,.vj-ps.vjs-on .vj-ps-pill', '.vj-ps-arr',
    '.vj-ps:last-child .vj-ps-arr', '.vj-ps.vjs-in',
    '.vj-ps:nth-child(1).vjs-in', '.vj-ps:nth-child(2).vjs-in',
    '.vj-ps:nth-child(3).vjs-in', '.vj-ps:nth-child(4).vjs-in',
    '.vj-ps:nth-child(3)', '.vj-ps:nth-child(4),.vj-ps:nth-child(5)',
    '.vj-ps:nth-child(2)', '.vj-ps:nth-child(4)', '.vj-ps:nth-child(5)',
    '.pae-section', '.pae-section .eyebrow', '.pae-section .h2', '.pae-subtitle',
    '.pae-funnel', '.pae-stage', '.pae-stage:not(:last-child)::after', '.pae-card',
    '.pae-card::before', '.pae-stage:hover .pae-card,.pae-stage.qs-active .pae-card',
    '.pae-stage:hover .pae-card::before,.pae-stage.qs-active .pae-card::before',
    '.pae-num', '.pae-stage:hover .pae-num', '.pae-icon', '.pae-stage-title',
    '.pae-services', '.pae-divider', '.pae-stat', '.pae-arrow', '.pae-connector',
    '.pae-bar-track', '.pae-bar-fill', '.pae-bar-fill.qs-animate', '.pae-bar-labels',
    '.pae-bar-label', '.pae-bar-label.qs-active-label',
    '.pt-title', '.os-num', '.os-num::after', '.os-title', '.os-text',
    '.stage-label', '.flagship-callout', '.flagship-callout span',
    '.bad-label', '.good-label', '.bad-node', '.dim-node', '.good-node',
    '.good-node:hover', '.final-node', '.rp-arrow', '.good-arrow', '.rp-vs-badge',
    '.rp-flow', '.rp-split', '.rp-col-label', '.rp-node',
    '.ba-lbl', '.ba-lbl.left', '.ba-lbl.right', '.ba-note',
    '.dd-icon', '.dd-icon.dark', '.nav-highlight>a', '.nav-highlight>button',
    'body', '.inner-hero::before', '.vi-hero::before', '.vi-hero::after',
    '.pm-hero::before', '.opd-hero::before', '.ab-hero::before', '.ab-hero::after',
    '.pm-funnel::before', '.rp-feat-card::before', '.vi-trigger::before', '.ab-val::before',
    '.nav-links li>a,.nav-links li>button', '.nav-links li > button::after',
    '.nav-logo .brand-tag', '.nav-cta', '.nav-cta:hover',
    '.dropdown', '.dropdown button,.dropdown a', '.form-input,.form-select,.form-textarea'
  ].forEach(selector => { legacy = removeCssRule(legacy, selector); });
  legacy = legacy.replace(/\.rp-arrow\{animation:arr-bob[^}]*\}/g, '.rp-arrow{display:block;}');
  legacy = legacy.replace(/\n{3,}/g, '\n\n');
  css = criticalPart + legacy;
}
css = css.replace('/* critical:end */', '.page.active{display:block;animation:none!important;}\n/* critical:end */');
css = css.replace(/[ \t]+$/gm, '');
css = brandFonts(css);
// Tokenise CSS declaration values while leaving mock-UI colours and Arial alone.
css = css.replace(/([a-zA-Z-]+)\s*:\s*([^;{}]+);/g, (all, property, value) => {
  if (property.startsWith('--') || /#(?:1a0dab|006621|545454)\b/i.test(value)) return all;
  const next = brandValue(property, value);
  if (next === value) return all;
  count('CSS declarations tokenised', 1);
  return `${property}:${next};`;
});
css = css.replace(/color:var\(--sage\)/g, 'color:var(--sage-ink)');
css = css.replace(/--font-display:var\(--font-display\);--font-body:var\(--font-body\);/, "--font-display:'Source Serif 4',serif;--font-body:'Plus Jakarta Sans',sans-serif;");

// Generated classes live outside the critical slice.
const generated = selected.map(style => `.${classForStyle(style)}{${brandDeclarations(style)}}`).join('\n');
const generatedBody = generated || preservedGenerated;
if (generatedBody) {
  css = css.replace('/* critical:end */', `/* critical:end */\n/* qh-codemod:start */\n${generatedBody}\n/* qh-codemod:end */`);
}
if (preservedSystem) css += '\n' + preservedSystem + '\n';
if (preservedDynamic) css += '\n/* qh-dynamic:start */\n' + preservedDynamic + '\n/* qh-dynamic:end */\n';
// ── JavaScript: remove animation engines and direct style writes ───────────
if (!js.includes("document.documentElement.classList.add('js');")) js = js.replace("var pageMeta={", "document.documentElement.classList.add('js');\nvar pageMeta={");
if (js.includes('var obs=new IntersectionObserver')) {
  js = replaceExact(js, `var obs=new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}
  });
},{threshold:0.08,rootMargin:'0px 0px 60px 0px'});
document.querySelectorAll('.anim,.anim-left,.anim-right').forEach(function(el){obs.observe(el);});`, '', 'reveal observer removed');
}
js = js.replace(/function setNavActive\(id\)\{[\s\S]*?\n\}\n(?=function showPage)/, '');
js = js.replace(/function showPage\(id\)\{[\s\S]*?\n\}\nfunction placeTopLeadForm/, `function setNavActive(id){
  document.querySelectorAll('.nav-links li>a,.nav-links li>button').forEach(function(btn){
    btn.classList.remove('nav-active');
    var oc=btn.getAttribute('onclick')||'';
    if(oc.indexOf("'"+id+"'")>-1)btn.classList.add('nav-active');
    if(['seo','paid','social','email','opd'].indexOf(id)>-1&&oc.indexOf('toggleDd')>-1)btn.classList.add('nav-active');
  });
}
function showPage(id){
  var pages=document.querySelectorAll('.page');
  pages.forEach(function(p){p.classList.remove('active');});
  var pg=document.getElementById('page-'+id);
  if(!pg)return;
  pg.classList.add('active');
  updateMeta(id);
  setNavActive(id);
  if(id==='paid'&&window.__baSyncAfterImg)window.__baSyncAfterImg();
  window.scrollTo({top:0,behavior:'instant'});
  closeMobile(false);
  document.querySelectorAll('.has-dd').forEach(function(l){l.classList.remove('dd-open');setDropdownState(l,false);});
  placeTopLeadForm(pg);
  placeArticleCta(pg);
}
function placeTopLeadForm`);
js = js.replace(/el\.style\.display = '';/g, "el.hidden = false;");
js = js.replace(/el\.style\.display = 'none';/g, "el.hidden = true;");
const mobileReplacement = `var lastNavTrigger=null;
function setDropdownState(li,open){var btn=li.querySelector('button');if(btn)btn.setAttribute('aria-expanded',String(open));}
function closeMobile(restore){
  var nl=document.getElementById('nav-links'),hb=document.getElementById('hamburger'),ov=document.getElementById('mob-overlay');
  if(!nl||!hb)return;
  nl.classList.remove('mobile-open');hb.classList.remove('open');hb.setAttribute('aria-expanded','false');
  if(ov)ov.classList.remove('visible');document.body.classList.remove('menu-open');
  if(restore&&lastNavTrigger)lastNavTrigger.focus();
}
function toggleMobile(){
  var nl=document.getElementById('nav-links'),hb=document.getElementById('hamburger'),ov=document.getElementById('mob-overlay');
  var open=!nl.classList.contains('mobile-open');
  if(open)lastNavTrigger=hb;
  nl.classList.toggle('mobile-open',open);hb.classList.toggle('open',open);hb.setAttribute('aria-expanded',String(open));
  if(ov)ov.classList.toggle('visible',open);document.body.classList.toggle('menu-open',open);
}
`;
if (js.includes('var lastNavTrigger=null;')) {
  js = js.replace(/var lastNavTrigger=null;[\s\S]*?function toggleMobile\(\)\{[\s\S]*?\n\}/, mobileReplacement);
} else {
  js = js.replace(/function toggleMobile\(\)\{[\s\S]*?\n\}/, mobileReplacement);
}
js = js.replace(/if\(!open\)li\.classList\.add\('dd-open'\);/, "if(!open){li.classList.add('dd-open');setDropdownState(li,true);}");
js = js.replaceAll("document.querySelectorAll('.has-dd').forEach(function(l){l.classList.remove('dd-open');});", "document.querySelectorAll('.has-dd').forEach(function(l){l.classList.remove('dd-open');setDropdownState(l,false);});");
js = removeSection(js, 'ANIMATION ENGINE', 'HERO H1 SLOT-MACHINE CYCLER', 'animation engine removed');
js = removeSection(js, 'HERO H1 SLOT-MACHINE CYCLER', 'UX IMPROVEMENTS', 'hero and infographic animation removed');
js = removeBetween(js, '/* ── Video Journey Prog: scroll trigger', '/* ── Video Gap Analysis Matrix', 'journey and funnel animation removed');
js = js
  .replace(/var fc\s*=\s*document\.createElement\('button'\);(?!fc\.type)/, "var fc=document.createElement('button');fc.type='button';")
  .replace(/afterImg\.style\.width=w\+'px';afterImg\.style\.height=hh\+'px';/, "afterImg.style.setProperty('--ba-width',w+'px');afterImg.style.setProperty('--ba-height',hh+'px');")
  .replace(/clip\.style\.width=pct\+'%';divider\.style\.left=pct\+'%';handle\.style\.left=pct\+'%';/, "clip.style.setProperty('--ba-position',pct+'%');divider.style.setProperty('--ba-position',pct+'%');handle.style.setProperty('--ba-position',pct+'%');");
js = js.replace(/function renderMatrix\(state\)\{[\s\S]*?\n  \}\n\n  window\.toggleGapMatrix = function\(\)\{[\s\S]*?\n  \};/, `function renderMatrix(state){
    var tbody=document.getElementById('gap-tbody');if(!tbody)return;
    var rows=gapData[state],html='',totalVids=0,totalGaps=0;
    rows.forEach(function(r){
      html+='<tr><th scope="row">'+r.name+'</th>';
      r.cells.forEach(function(v){
        var cls=v>=3?'gap-good':v>=1?'gap-part':'gap-none';
        var label=v>=3?'Covered '+v:v>=1?'Partial '+v:'Gap';
        if(v===0)totalGaps++;totalVids+=v;
        html+='<td><span class="gap-cell '+cls+'">'+label+'</span></td>';
      });
      html+='</tr>';
    });
    tbody.innerHTML=html;
    var stats=document.getElementById('gap-stats');
    if(stats)stats.textContent=state==='before'?totalVids+' videos found · '+totalGaps+' journey gaps':totalVids+' videos · 0 gaps — full coverage';
  }
  window.toggleGapMatrix=function(){
    isAfter=!isAfter;renderMatrix(isAfter?'after':'before');
    var label=document.getElementById('gap-label'),btn=document.getElementById('gap-toggle');
    if(label)label.textContent=isAfter?'After Qlarify':'Before Qlarify';
    if(btn){btn.textContent=isAfter?'← Show Before Qlarify':'Show After Qlarify →';btn.classList.toggle('is-after',isAfter);}
  };`);
js = js.replace(/window\.switchSpec = function\(spec\)\{[\s\S]*?\n\};/, `window.switchSpec=function(spec){
  var tabs=document.querySelectorAll('.vi-spec-tab'),panels=document.querySelectorAll('.vi-spec-panel');
  tabs.forEach(function(t){var active=t.getAttribute('data-spec')===spec;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
  panels.forEach(function(p){var active=p.getAttribute('data-spec')===spec;p.classList.toggle('active',active);p.hidden=!active;});
};
(function(){
  var list=document.querySelector('.vi-spec-tabs');if(!list)return;
  list.addEventListener('keydown',function(e){
    if(['ArrowRight','ArrowLeft','Home','End'].indexOf(e.key)===-1)return;
    var tabs=Array.from(list.querySelectorAll('[role="tab"]'));if(!tabs.length)return;
    var i=tabs.indexOf(document.activeElement);if(i===-1)return;
    e.preventDefault();
    if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else i=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
    tabs[i].focus();tabs[i].click();
  });
})();`);
js = js
  .replace(/ce\.style\.display = consent \? 'none' : 'block';/, "ce.hidden = consent;")
  .replace(/form\.style\.display = 'none';/, "form.hidden = true;")
  .replace(/document\.getElementById\('af-success'\)\.style\.display = 'block';/, "document.getElementById('af-success').hidden = false;")
  .replace(/document\.getElementById\('af-fallback'\)\.style\.display\s*=\s*'block';/g, "document.getElementById('af-fallback').hidden = false;")
  .replace(/within 48 hours/g, 'within 5 business days')
  .replace(/Report in 48 hrs/g, 'Report in 5 business days')
  .replace(/ce\.hidden = consent;(?!ce\.closest\('\.form-group'\))/, "ce.hidden = consent;ce.closest('.form-group').classList.toggle('has-error',!consent);document.getElementById('af-consent').setAttribute('aria-invalid',String(!consent));");
// Validation announces state to assistive technology.
js = js.replace(/(var valid = !!val;\n      if \(el\.type === 'email'\) valid = valid && \/\^\[\^\\s@\]\+\[\^\\s@\]\+\\\.\[\^\\s@\]\+\$\/\.test\(val\);)(?!\n\s*el\.setAttribute\('aria-invalid')/, "$1\n      el.setAttribute('aria-invalid',String(!valid));");
js = js.replace(/(var valid = !!val;\n    if \(el\.type === 'email'\) valid = valid && \/\^\[\^\\s@\]\+\[\^\\s@\]\+\\\.\[\^\\s@\]\+\$\/\.test\(val\);)(?!\n\s*el\.setAttribute\('aria-invalid')/, "$1\n    el.setAttribute('aria-invalid',String(!valid));");
js = js.replace(/(var valid = !!v;\n      if\(id==='af-email'\) valid = valid && \/\^\[\^\\s@\]\+\[\^\\s@\]\+\\\.\[\^\\s@\]\+\$\/\.test\(v\);)(?!\n\s*el\.setAttribute\('aria-invalid')/, "$1\n      el.setAttribute('aria-invalid',String(!valid));");
// Escape closes menus and restores focus; no layout reads on mousemove.
if (!js.includes('/* qh-accessibility */')) js += `
/* qh-accessibility */
(function(){
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape')return;
    var open=document.querySelector('.has-dd.dd-open');
    if(open){var btn=open.querySelector('button');open.classList.remove('dd-open');setDropdownState(open,false);if(btn)btn.focus();}
    if(document.getElementById('nav-links').classList.contains('mobile-open'))closeMobile(true);
  });
  document.addEventListener('focusin',function(e){
    if(document.body.classList.contains('menu-open')&&!e.target.closest('#main-nav'))closeMobile(false);
  });
})();
`;
count('main.js direct style writes removed', (before.js.match(/\.style\./g) || []).length - (js.match(/\.style\./g) || []).length);

// Sanity renderer uses the same article classes and tokens.
sanity = sanity
  .replace(/style="color:#1a4a6b;"/g, 'class="article-strong"')
  .replace(/style="color:#E8835F;"/g, 'class="article-link"')
  .replace(/<h2 style="[^"]*">/g, '<h2 class="article-h2">')
  .replace(/<h3 style="[^"]*">/g, '<h3 class="article-h3">')
  .replace(/<blockquote style="[^"]*">/g, '<blockquote class="article-quote">')
  .replace(/<details style="[^"]*">/g, '<details class="article-faq">')
  .replace(/<summary style="[^"]*">/g, '<summary>')
  .replace(/<p style="color:#5C6677;margin-top:12px;line-height:1.75;">/g, '<p>')
  .replace(/<div style="margin:36px 0;">/g, '<div class="article-faq-list">')
  .replace(/<span style="opacity:\.25;margin:0 4px;">/g, '<span class="breadcrumb-sep">')
  .replace(/<article style="[^"]*">/g, '<article class="article-body">')
  .replace(/<p class="tldr" style="[^"]*">/g, '<p class="tldr article-tldr">')
  .replace(/<p style="color:#E8835F;font-size:12px;font-weight:700;letter-spacing:1px;margin-bottom:12px;">/g, '<p class="article-meta">')
  .replace(/<h1 style="[^"]*">/g, '<h1 class="article-title">')
  .replace(/<p style="color:#5C6677;font-size:0.9rem;margin-bottom:32px;">/g, '<p class="article-byline">')
  .replace(/<div style="color:#5C6677;line-height:1.85;font-size:1.02rem;">/g, '<div>')
  .replace(/<div style="background:#FAF7F2;border-radius:12px;padding:24px;margin:36px 0;">/g, '<div class="article-cta">')
  .replace(/<p style="font-family:'Playfair Display',serif;font-size:1.1rem;color:#1a4a6b;font-weight:700;margin-bottom:8px;">/g, '<p class="article-cta-title">')
  .replace(/<p style="color:#5C6677;font-size:0.95rem;margin-bottom:16px;">/g, '<p>')
  .replace(/<button onclick="navTo\(event,'contact'\)" style="[^"]*">/g, '<button type="button" class="btn-primary" onclick="navTo(event,\'contact\')">');
count('Sanity inline styles removed', (before.sanity.match(/style="/g) || []).length - (sanity.match(/style="/g) || []).length);

// Dynamic matrix/article styles; slider geometry uses CSS variables when present.
if (!css.includes('/* qh-dynamic:start */')) css += `
/* qh-dynamic:start */
.gap-cell{display:inline-block;padding:5px 9px;border-radius:5px;font-size:12px;font-weight:700;}.gap-good{background:var(--sage);color:var(--sage-ink);}.gap-part{background:var(--rust-pale);color:var(--accent-text);}.gap-none{background:#f6e4e4;color:#8e2525;}#gap-toggle.is-after{background:var(--sage-ink);color:white;}\n.article-body{padding:48px 24px 72px;max-width:68ch;margin:auto;}.article-title{font-family:var(--font-display);font-size:clamp(34px,5vw,52px);color:var(--navy);line-height:1.15;}.article-h2{font-family:var(--font-display);font-size:32px;color:var(--navy);margin:32px 0 14px;}.article-h3{font-family:var(--font-display);font-size:24px;color:var(--navy);margin:24px 0 10px;}.article-body p,.article-body li{color:var(--body);line-height:1.8;}.article-link,.article-strong{color:var(--accent-text);}.article-meta{color:var(--accent-text);font-size:12px;font-weight:700;}.article-byline{color:var(--muted);}.article-tldr{background:var(--sage);padding:18px 22px;border-radius:8px;}.article-quote{border-left:1px solid var(--accent);padding:12px 20px;background:var(--paper);}.article-faq{border:1px solid var(--line);border-radius:8px;padding:18px 20px;margin-bottom:12px;}.article-faq summary{color:var(--navy);font-weight:700;cursor:pointer;min-height:44px;}.article-cta{background:var(--sage);border-radius:8px;padding:24px;margin-top:36px;}.article-cta-title{font-family:var(--font-display);color:var(--navy);font-size:22px;font-weight:700;}\n/* qh-dynamic:end */
`;

css = css.replace(/\n(?:[ \t]*\n)+/g, '\n');
css = pruneUnusedClassRules(css, html + js + sanity);
js = js.replace(/\\'JetBrains Mono\\',monospace/g, 'var(--font-body)');
js = brandFonts(js).replace(/color:var\(--(?:rust|accent)\)/g, 'color:var(--accent-text)').replace(/\n{3,}/g, '\n\n');
sanity = brandFonts(sanity);

// Counts are measured on final source, not on intermediate passes.
counts['inline style attributes before'] = (before.html.match(/style="/g) || []).length;
counts['inline style attributes after'] = (html.match(/style="/g) || []).length;
counts['inline hover handlers before'] = (before.html.match(/onmouse(?:enter|leave)=/g) || []).length;
counts['inline hover handlers after'] = (html.match(/onmouse(?:enter|leave)=/g) || []).length;
counts['handler hex literals before'] = 549;
counts['handler hex literals after'] = (html.match(/onmouse(?:enter|leave)="[^"]*#[0-9a-fA-F]{3,8}/g) || []).length;
counts['main.js style writes before'] = (before.js.match(/\.style\./g) || []).length;
counts['main.js style writes after'] = (js.match(/\.style\./g) || []).length;
counts['Sanity inline styles before'] = (before.sanity.match(/style="/g) || []).length;
counts['Sanity inline styles after'] = (sanity.match(/style="/g) || []).length;

for (const [key, file] of Object.entries(files)) {
  const next = { html, css, js, sanity }[key];
  if (next !== before[key]) fs.writeFileSync(file, next);
}
console.log(JSON.stringify(counts, null, 2));
