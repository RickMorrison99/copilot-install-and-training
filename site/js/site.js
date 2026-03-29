/* site.js — Copilot CLI Training Site interactive behaviours */

/* ── Mermaid initialisation ──────────────────────────────── */

function getMermaidTheme() {
  const html = document.documentElement;
  if (html.classList.contains('dark')) return 'dark';
  if (html.classList.contains('light')) return 'light';
  // initTheme() should set one of these classes before Mermaid renders,
  // but keep a defensive fallback for pages that call this earlier.
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getMermaidConfig(isDark) {
  return {
    startOnLoad: false,
    theme: 'base',
    themeVariables: isDark ? {
      // ── Dark mode ──────────────────────────────────────────
      darkMode:             true,
      background:           '#0d1117',
      mainBkg:              '#161b22',
      primaryColor:         '#1c2333',
      secondaryColor:       '#21262d',
      tertiaryColor:        '#0d1117',
      primaryTextColor:     '#e6edf3',
      primaryBorderColor:   '#388bfd',
      nodeBorder:           '#388bfd',
      lineColor:            '#8b949e',
      edgeLabelBackground:  '#161b22',
      clusterBkg:           '#161b22',
      titleColor:           '#e6edf3',
      fontFamily:           'Inter, Segoe UI, system-ui, sans-serif',
      fontSize:             '14px',
    } : {
      // ── Light mode ─────────────────────────────────────────
      darkMode:             false,
      background:           '#ffffff',
      mainBkg:              '#dbeafe',
      primaryColor:         '#dbeafe',
      secondaryColor:       '#d1fae5',
      tertiaryColor:        '#fef3c7',
      primaryTextColor:     '#1e3a5f',
      primaryBorderColor:   '#2563eb',
      nodeBorder:           '#2563eb',
      lineColor:            '#6b7280',
      edgeLabelBackground:  '#ffffff',
      clusterBkg:           '#eff6ff',
      titleColor:           '#111827',
      fontFamily:           'Inter, Segoe UI, system-ui, sans-serif',
      fontSize:             '14px',
    },
    flowchart: { curve: 'basis', padding: 20, htmlLabels: true },
    sequence:  { actorMargin: 60, messageMargin: 30, mirrorActors: false },
  };
}

function stripMermaidInitDirective(source) {
  return source.replace(/^%%\{init:[\s\S]*?\}%%\s*/u, '').trim();
}

function buildMermaidInitDirective(config) {
  return `%%{init: ${JSON.stringify({
    theme: config.theme,
    themeVariables: config.themeVariables,
    flowchart: config.flowchart,
    sequence: config.sequence,
  })}}%%`;
}

let mermaidRenderTimer = 0;
let mermaidReadyListenerAttached = false;

async function initMermaid() {
  if (typeof mermaid === 'undefined') return;
  const isDark = getMermaidTheme() === 'dark';
  const config = getMermaidConfig(isDark);
  const initDirective = buildMermaidInitDirective(config);

  // Save original source on first render, then restore before re-render.
  document.querySelectorAll('.mermaid').forEach(el => {
    if (!el.dataset.src) {
      el.dataset.src = stripMermaidInitDirective(el.textContent);
    }
    el.textContent = `${initDirective}\n${el.dataset.src}`;
    el.removeAttribute('data-processed');
  });

  // Use 'base' theme with explicit themeVariables so Mermaid cannot
  // auto-detect OS color scheme and override our page's light/dark choice.
  mermaid.initialize(config);
  await mermaid.run({ querySelector: '.mermaid' });
}

function scheduleMermaidRender() {
  window.clearTimeout(mermaidRenderTimer);
  mermaidRenderTimer = window.setTimeout(() => {
    mermaidRenderTimer = 0;
    initMermaid();
  }, 50);
}

function bindMermaidReadyListener() {
  if (typeof mermaid !== 'undefined') {
    initMermaid();
    return;
  }
  if (mermaidReadyListenerAttached) return;
  mermaidReadyListenerAttached = true;
  window.addEventListener('mermaid-ready', initMermaid, { once: true });
}

/* ── Theme toggle ────────────────────────────────────────── */
function initTheme() {
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = stored ? stored === 'dark' : prefersDark;
  applyTheme(isDark ? 'dark' : 'light');
}

function applyTheme(theme) {
  const html = document.documentElement;
  html.classList.remove('light', 'dark');
  html.classList.add(theme);
  localStorage.setItem('theme', theme);
  updateThemeBtn(theme === 'light');
}

function toggleTheme() {
  const isCurrentlyDark = document.documentElement.classList.contains('dark');
  const next = isCurrentlyDark ? 'light' : 'dark';
  applyTheme(next);
  // Re-render Mermaid diagrams with new theme colours.
  scheduleMermaidRender();
}

function updateThemeBtn(isLight) {
  const btn = document.getElementById('theme-btn');
  if (btn) btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
}

/* Sync theme across tabs — when another tab changes localStorage,
   this tab picks it up immediately via the 'storage' event.          */
window.addEventListener('storage', (e) => {
  if (e.key === 'theme' && e.newValue) {
    const html = document.documentElement;
    html.classList.remove('light', 'dark');
    html.classList.add(e.newValue);
    updateThemeBtn(e.newValue === 'light');
    scheduleMermaidRender();
  }
});

/* ── Sidebar toggle (mobile) ─────────────────────────────── */
function initSidebar() {
  const btn = document.getElementById('menu-btn');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('sidebar-scrim');
  if (!btn || !sidebar) return;
  function closeSidebar() {
    sidebar.classList.remove('open');
    if (scrim) scrim.classList.remove('active');
  }
  btn.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    if (scrim) scrim.classList.toggle('active', open);
  });
  if (scrim) scrim.addEventListener('click', closeSidebar);
}

/* ── Active sidebar link (scroll spy) ───────────────────── */
function initScrollSpy() {
  const headings = document.querySelectorAll('.content h2[id], .content h3[id]');
  const links    = document.querySelectorAll('.sidebar-nav a[href^="#"]');
  if (!headings.length || !links.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-60px 0px -60% 0px' });
  headings.forEach(h => observer.observe(h));
}

/* ── Tabs ────────────────────────────────────────────────── */
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    const buttons = tabGroup.querySelectorAll('.tab-btn');
    const panels  = tabGroup.querySelectorAll('.tab-panel');
    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        if (panels[i]) panels[i].classList.add('active');
      });
    });
    // Activate first by default
    if (buttons[0]) buttons[0].click();
  });
}

/* ── Copy buttons ────────────────────────────────────────── */
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const block = btn.closest('.code-block');
      const code  = block ? block.querySelector('code') : null;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.innerText);
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
      } catch {
        btn.textContent = 'Failed';
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
      }
    });
  });
}

/* ── Animate-in on scroll ────────────────────────────────── */
function initAnimations() {
  const els = document.querySelectorAll('.animate-in');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.animationPlayState = 'running'; observer.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => { el.style.animationPlayState = 'paused'; observer.observe(el); });
}

/* ── Reading progress bar ────────────────────────────────── */
function initReadingProgress() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });
}

/* ── Diagram zoom modal ──────────────────────────────────── */
function initDiagramZoom() {
  // Build modal once, reuse it for every diagram click
  if (document.getElementById('diagram-modal')) return;

  const modal = document.createElement('div');
  modal.id = 'diagram-modal';
  modal.className = 'diagram-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Diagram — zoomed view');
  modal.innerHTML = `
    <div class="diagram-modal-backdrop"></div>
    <div class="diagram-modal-content">
      <button class="diagram-modal-close" aria-label="Close diagram">&times;</button>
      <div class="diagram-modal-title" id="diagram-modal-title"></div>
      <div class="diagram-modal-body"></div>
      <div style="clear:both"></div>
    </div>`;
  document.body.appendChild(modal);

  modal.querySelector('.diagram-modal-backdrop')
       .addEventListener('click', closeDiagramModal);
  modal.querySelector('.diagram-modal-close')
       .addEventListener('click', closeDiagramModal);
}

function openDiagramModal(box) {
  const svg = box.querySelector('svg');
  if (!svg) return;

  const modal  = document.getElementById('diagram-modal');
  const body   = modal.querySelector('.diagram-modal-body');
  const titleEl = modal.querySelector('.diagram-modal-title');

  // Grab the diagram title from the nearest .diagram-title sibling
  const wrap  = box.closest('.diagram-wrap');
  const title = wrap ? wrap.querySelector('.diagram-title') : null;
  titleEl.textContent = title ? title.textContent.trim() : 'Diagram';

  // Measure the rendered size of the SVG in the page, then render at 2×
  const rect = svg.getBoundingClientRect();
  const naturalW = rect.width > 0 ? rect.width : 600;
  const zoomedW  = Math.round(naturalW * 2);

  const clone = svg.cloneNode(true);
  clone.removeAttribute('width');
  clone.removeAttribute('height');
  // Fixed pixel width = 2× natural; allow the modal to scroll if needed
  clone.style.cssText = `display:block;width:${zoomedW}px;height:auto;flex-shrink:0;`;

  body.innerHTML = '';
  body.appendChild(clone);

  // Scroll the modal body back to top-left whenever a new diagram opens
  body.scrollLeft = 0;
  body.scrollTop  = 0;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.diagram-modal-close').focus();
}

function closeDiagramModal() {
  const modal = document.getElementById('diagram-modal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Boot ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSidebar();
  initScrollSpy();
  initTabs();
  initCopyButtons();
  initAnimations();
  initReadingProgress();
  initDiagramZoom();

  // Delegated click — works even after Mermaid re-renders swap the SVG
  document.addEventListener('click', (e) => {
    const box = e.target.closest('.diagram-box');
    if (box) openDiagramModal(box);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDiagramModal();
  });

  // Mermaid loads async via CDN module — fire when ready, or immediately
  // if it already loaded before DOMContentLoaded completed.
  bindMermaidReadyListener();
});
