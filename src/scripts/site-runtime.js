// Shared MotoOptix site runtime — bundled & content-hashed once by Vite (immutable 1-year browser cache).
(() => {
  // 1. Mobile drawer & desktop hover-intent mega navigation
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav?.classList.toggle('nav-open', !open);
    document.body.classList.toggle('nav-is-open', !open);
  });

  const groups = [...document.querySelectorAll('.nav-group')];
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  const hoverTimers = new WeakMap();
  const closeGroups = (except) => groups.forEach((group) => { if (group !== except) group.removeAttribute('open'); });
  const cancelClose = (group) => {
    const timer = hoverTimers.get(group);
    if (timer) window.clearTimeout(timer);
  };

  groups.forEach((group) => {
    group.addEventListener('toggle', () => { if (group.open) closeGroups(group); });
    group.addEventListener('mouseenter', () => {
      if (!supportsHover.matches) return;
      cancelClose(group);
      window.setTimeout(() => { if (group.matches(':hover')) { group.setAttribute('open', ''); closeGroups(group); } }, 150);
    });
    group.addEventListener('mouseleave', () => {
      if (!supportsHover.matches) return;
      hoverTimers.set(group, window.setTimeout(() => group.removeAttribute('open'), 220));
    });
    group.addEventListener('focusin', () => { group.setAttribute('open', ''); closeGroups(group); });
    group.addEventListener('focusout', (event) => {
      if (!(event.relatedTarget instanceof Node) || !group.contains(event.relatedTarget)) {
        group.removeAttribute('open');
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (event.target instanceof Element && !event.target.closest('.mega-nav')) {
      groups.forEach((group) => group.removeAttribute('open'));
    }
  });

  nav?.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      nav.classList.remove('nav-open');
      toggle?.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-is-open');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav?.classList.contains('nav-open')) {
      nav.classList.remove('nav-open');
      toggle?.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-is-open');
      if (toggle instanceof HTMLElement) toggle.focus();
    }
  });

  // 2. Cross-page inquiry attribution (no GA4 dependency, no sensitive fields)
  try {
    const key = 'mo_attr_v1';
    const saved = JSON.parse(sessionStorage.getItem(key) || '{}');
    const urlParams = new URLSearchParams(window.location.search);
    if (!saved.landing_page) saved.landing_page = window.location.pathname;
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'source', 'placement', 'model', 'product']) {
      const val = urlParams.get(k);
      if (val && val.length <= 80) saved[k] = val;
    }
    if (!window.location.pathname.startsWith('/contact')) {
      saved.last_page = window.location.pathname;
    }
    sessionStorage.setItem(key, JSON.stringify(saved));
    document.addEventListener('click', (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href*="/contact"]') : null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const linkUrl = new URL(href, window.location.origin);
      const next = JSON.parse(sessionStorage.getItem(key) || '{}');
      next.last_page = window.location.pathname;
      next.source = linkUrl.searchParams.get('source') || next.source || window.location.pathname;
      next.placement = linkUrl.searchParams.get('placement') || (link.closest('header') ? 'header' : link.closest('footer') ? 'footer' : 'body-cta');
      if (linkUrl.searchParams.get('model')) next.model = linkUrl.searchParams.get('model');
      if (linkUrl.searchParams.get('product')) next.product = linkUrl.searchParams.get('product');
      sessionStorage.setItem(key, JSON.stringify(next));
    });
  } catch { /* ignore private-mode storage errors */ }

  // 3. GPU-composited scroll reveals
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealEls = [...document.querySelectorAll('.product-card, .catalog-card, .decision-row:not(.decision-head), .value-grid article, .path-grid > a, .proof-ladder li, .resource-stack a, .level-grid article, .evidence-grid article, .procurement-configs article, .discovery-grid a, .trust-links a')];
    if (revealEls.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px 80px 0px', threshold: 0.01 });
      revealEls.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          el.classList.add('is-revealed');
        } else {
          if (el instanceof HTMLElement) el.style.setProperty('--reveal-delay', `${(idx % 4) * 55}ms`);
          el.classList.add('reveal-ready');
          observer.observe(el);
        }
      });
    }
  }

  // 4. Multi-model inquiry shortlist & compact Technical/Supply Q&A panel
  const STORAGE_KEY = 'mo_shortlist_v1';
  const defaultState = () => ({
    items: [],
    addons: { samples: true, spares: false, oemLogo: false, complianceDocs: false },
  });

  const load = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!parsed || !Array.isArray(parsed.items)) return defaultState();
      return {
        items: parsed.items.filter((x) => x && x.slug && x.code).slice(0, 8),
        addons: Object.assign(defaultState().addons, parsed.addons || {}),
      };
    } catch {
      return defaultState();
    }
  };

  const save = (state) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore private mode */ }
  };

  const formatBrief = (state) => {
    if (!state.items.length) return '';
    const lines = ['MotoOptix Multi-Model Inquiry Shortlist', '-------------------------------------'];
    state.items.forEach((it, idx) => {
      lines.push(`${idx + 1}. ${it.name} [${it.code}] — Qty: ${it.qty || '1–3 samples'}`);
    });
    const opts = [];
    if (state.addons.samples) opts.push('Start with 1–3 paid evaluation samples');
    if (state.addons.spares) opts.push('Quote 3–5% spare cables & mounts');
    if (state.addons.oemLogo) opts.push('Quote light private label (boot logo / retail box)');
    if (state.addons.complianceDocs) opts.push('Confirm destination compliance docs (CE/FCC/RED/UN38.3)');
    if (opts.length) {
      lines.push('', 'Requested scope:');
      opts.forEach((o) => lines.push('- ' + o));
    }
    return lines.join('\n');
  };

  const qaBtn = document.querySelector('[data-qa-toggle]');
  const qaPanel = document.getElementById('b2b-qa-panel');
  const qaClose = document.querySelector('[data-qa-close]');
  const openBtn = document.querySelector('[data-shortlist-open]');
  const drawer = document.getElementById('b2b-shortlist-drawer');
  const backdrop = document.querySelector('[data-shortlist-backdrop]');
  const closeBtn = document.querySelector('[data-shortlist-close]');
  const countBadge = document.querySelector('[data-shortlist-count]');
  const countText = document.querySelector('[data-shortlist-count-text]');
  const listEl = document.querySelector('[data-shortlist-list]');
  const emptyEl = document.querySelector('[data-shortlist-empty]');
  const addonsEl = document.querySelector('[data-shortlist-addons]');
  const footEl = document.querySelector('[data-shortlist-foot]');
  const copyBtn = document.querySelector('[data-shortlist-copy]');
  const clearBtn = document.querySelector('[data-shortlist-clear]');

  let state = load();

  const syncButtons = () => {
    const slugs = new Set(state.items.map((i) => i.slug));
    document.querySelectorAll('[data-shortlist-toggle]').forEach((btn) => {
      const slug = btn.getAttribute('data-slug') || '';
      const active = slugs.has(slug);
      btn.classList.toggle('is-shortlisted', active);
      btn.setAttribute('aria-pressed', String(active));
      const label = btn.querySelector('[data-toggle-label]');
      if (label) label.textContent = active ? 'In shortlist ✓' : '+ Shortlist';
    });
  };

  const renderDrawer = () => {
    const n = state.items.length;
    if (countBadge) countBadge.textContent = String(n);
    if (countText) countText.textContent = String(n);
    if (openBtn) openBtn.setAttribute('data-has-items', n > 0 ? 'true' : 'false');
    if (emptyEl instanceof HTMLElement) emptyEl.hidden = n > 0;
    if (listEl instanceof HTMLElement) listEl.hidden = n === 0;
    if (addonsEl instanceof HTMLElement) addonsEl.hidden = n === 0;
    if (footEl instanceof HTMLElement) footEl.hidden = n === 0;

    if (listEl) {
      listEl.innerHTML = '';
      state.items.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'b2b-drawer-item';
        const info = document.createElement('div');
        const codeEl = document.createElement('small');
        codeEl.textContent = item.code;
        const link = document.createElement('a');
        link.href = `/products/${item.slug}/`;
        link.textContent = item.name;
        info.append(codeEl, link);

        const controls = document.createElement('div');
        controls.className = 'b2b-drawer-item-controls';
        const qtySel = document.createElement('select');
        qtySel.setAttribute('aria-label', `Estimated quantity for ${item.name}`);
        ['1–3 samples', '10–49 units', '50–199 units', '200+ units'].forEach((opt) => {
          const o = document.createElement('option');
          o.value = opt;
          o.textContent = opt;
          if ((item.qty || '1–3 samples') === opt) o.selected = true;
          qtySel.appendChild(o);
        });
        qtySel.addEventListener('change', () => {
          item.qty = qtySel.value;
          save(state);
          window.dispatchEvent(new CustomEvent('mo:shortlist-change', { detail: state }));
        });

        const rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'b2b-item-remove';
        rm.setAttribute('aria-label', `Remove ${item.name}`);
        rm.textContent = '×';
        rm.addEventListener('click', () => api.remove(item.slug));

        controls.append(qtySel, rm);
        li.append(info, controls);
        listEl.appendChild(li);
      });
    }

    document.querySelectorAll('[data-addon]').forEach((cb) => {
      if (cb instanceof HTMLInputElement) {
        const k = cb.dataset.addon;
        if (k && k in state.addons) cb.checked = Boolean(state.addons[k]);
      }
    });

    syncButtons();
    window.dispatchEvent(new CustomEvent('mo:shortlist-change', { detail: state }));
  };

  const setDrawerOpen = (open) => {
    if (!(drawer instanceof HTMLElement) || !(backdrop instanceof HTMLElement)) return;
    if (open && qaPanel instanceof HTMLElement) {
      qaPanel.hidden = true;
      qaBtn?.setAttribute('aria-expanded', 'false');
    }
    drawer.hidden = !open;
    backdrop.hidden = !open;
    openBtn?.setAttribute('aria-expanded', String(open));
  };

  const setQaOpen = (open) => {
    if (!(qaPanel instanceof HTMLElement)) return;
    if (open) setDrawerOpen(false);
    qaPanel.hidden = !open;
    qaBtn?.setAttribute('aria-expanded', String(open));
  };

  const api = {
    getState: () => load(),
    formatBrief: () => formatBrief(state),
    toggle(item) {
      const exists = state.items.some((x) => x.slug === item.slug);
      if (exists) {
        state.items = state.items.filter((x) => x.slug !== item.slug);
      } else {
        state.items.push({ slug: item.slug, code: item.code, name: item.name, qty: item.qty || '1–3 samples' });
      }
      save(state);
      renderDrawer();
      return !exists;
    },
    addMany(items, addons) {
      const map = new Map(state.items.map((i) => [i.slug, i]));
      items.forEach((item) => {
        if (!map.has(item.slug)) map.set(item.slug, { slug: item.slug, code: item.code, name: item.name, qty: item.qty || '1–3 samples' });
      });
      state.items = [...map.values()].slice(0, 8);
      if (addons) Object.assign(state.addons, addons);
      save(state);
      renderDrawer();
    },
    remove(slug) {
      state.items = state.items.filter((x) => x.slug !== slug);
      save(state);
      renderDrawer();
    },
    clear() {
      state = defaultState();
      save(state);
      renderDrawer();
    },
    openDrawer: () => setDrawerOpen(true),
  };

  window.MotoShortlist = api;

  document.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('[data-shortlist-toggle]') : null;
    if (!btn) return;
    event.preventDefault();
    const slug = btn.getAttribute('data-slug') || '';
    const code = btn.getAttribute('data-code') || '';
    const name = btn.getAttribute('data-name') || '';
    if (!slug || !code) return;
    api.toggle({ slug, code, name });
  });

  qaBtn?.addEventListener('click', () => setQaOpen(qaPanel instanceof HTMLElement ? qaPanel.hidden : false));
  qaClose?.addEventListener('click', () => setQaOpen(false));
  openBtn?.addEventListener('click', () => setDrawerOpen(drawer instanceof HTMLElement ? drawer.hidden : false));
  closeBtn?.addEventListener('click', () => setDrawerOpen(false));
  backdrop?.addEventListener('click', () => setDrawerOpen(false));
  clearBtn?.addEventListener('click', () => api.clear());

  document.querySelectorAll('[data-addon]').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb instanceof HTMLInputElement && cb.dataset.addon) {
        state.addons[cb.dataset.addon] = cb.checked;
        save(state);
        window.dispatchEvent(new CustomEvent('mo:shortlist-change', { detail: state }));
      }
    });
  });

  copyBtn?.addEventListener('click', async () => {
    const text = formatBrief(state);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = 'Brief copied ✓';
      window.setTimeout(() => { copyBtn.textContent = 'Copy brief for Email / WhatsApp'; }, 2200);
    } catch {
      copyBtn.textContent = 'Open RFQ form to copy';
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setDrawerOpen(false);
      setQaOpen(false);
    }
  });

  renderDrawer();
})();
