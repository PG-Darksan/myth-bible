/* ==========================================================================
   神話と聖書の書庫 — Application Logic
   ========================================================================== */

(function () {
  'use strict';

  const CATEGORIES = window.MYTH_CATEGORIES || [];
  const STORIES = window.MYTH_STORIES || [];
  const FIGURES = window.MYTH_FIGURES || [];
  const MOTIFS = window.MYTH_MOTIFS || [];
  const STARTER_GUIDE = window.MYTH_STARTER_GUIDE || [];
  const TIMELINES = window.MYTH_TIMELINES || { bible: [], greek: [] };
  const IDIOMS = window.MYTH_IDIOMS || [];
  const QUIZ = window.MYTH_QUIZ || [];

  const STORAGE_KEYS = {
    theme: 'myth_bible_theme',
    fontSize: 'myth_bible_font_size',
    bookmarks: 'myth_bible_bookmarks',
    read: 'myth_bible_read',
    prNextAt: 'myth_bible_pr_next_at'
  };

  const PR_MODAL_INTERVAL_MS = 30 * 60 * 1000; // 30 minutes
  const THEME_TAGS = ['すべて', '創世', '洪水', '英雄', '冥界', '愛と悲劇', '終末', '知恵', '現代語源'];

  const state = {
    view: 'stories',
    selectedCategory: 'all',
    selectedTag: 'すべて',
    searchQuery: '',
    bookmarksOnly: false,
    figureCategory: 'all',
    figureQuery: '',
    activeMotif: MOTIFS[0] ? MOTIFS[0].id : '',
    activeTimeline: 'bible',
    currentStoryId: null,
    prModalOpen: false,
    prTimerId: null,
    prNextAt: null,
    bookmarks: loadSet(STORAGE_KEYS.bookmarks),
    readStories: loadSet(STORAGE_KEYS.read),
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quizSelected: null,
    quizFinished: false
  };

  /* ---------- Utilities ---------- */
  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveSet(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCategory(catId) {
    return CATEGORIES.find((c) => c.id === catId) || {
      id: catId,
      name: catId,
      en: '',
      color: 'var(--accent-gold)',
      image: 'assets/images/hero-archive.jpg'
    };
  }

  function getStory(storyId) {
    return STORIES.find((s) => s.id === storyId);
  }

  /* ---------- Theme & Font Size ---------- */
  function initPreferences() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const theme = savedTheme === 'dark' ? 'dark' : 'light';
    applyTheme(theme);

    const savedSize = localStorage.getItem(STORAGE_KEYS.fontSize) || 'md';
    applyFontSize(savedSize);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#151311' : '#f8f4eb');
    }
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.innerHTML = theme === 'dark'
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      btn.title = theme === 'dark' ? '羊皮紙ライトモードへ切替' : '書斎ダークモードへ切替';
    }
  }

  function applyFontSize(size) {
    const valid = ['sm', 'md', 'lg'].includes(size) ? size : 'md';
    document.documentElement.setAttribute('data-font-size', valid);
    localStorage.setItem(STORAGE_KEYS.fontSize, valid);
    const labelMap = { sm: '文字: 小', md: '文字: 中', lg: '文字: 大' };
    const btn = document.getElementById('font-size-toggle');
    if (btn) btn.textContent = labelMap[valid];
  }

  /* ---------- Stats & Progress ---------- */
  function updateProgressCounters() {
    const readCountEl = document.getElementById('read-count');
    const totalCountEl = document.getElementById('total-count');
    const bookmarkCountEl = document.getElementById('bookmark-count');
    const statStories = document.getElementById('stat-stories');
    const statRealms = document.getElementById('stat-realms');
    const statFigures = document.getElementById('stat-figures');

    if (readCountEl) readCountEl.textContent = String(state.readStories.size);
    if (totalCountEl) totalCountEl.textContent = String(STORIES.length);
    if (bookmarkCountEl) bookmarkCountEl.textContent = String(state.bookmarks.size);
    if (statStories) statStories.textContent = String(STORIES.length);
    if (statRealms) statRealms.textContent = String(CATEGORIES.length);
    if (statFigures) statFigures.textContent = String(FIGURES.length);
  }

  /* ---------- View Switching ---------- */
  function switchView(viewName, scrollToMain = false) {
    const allowed = ['stories', 'figures', 'compare', 'guide'];
    if (!allowed.includes(viewName)) viewName = 'stories';
    state.view = viewName;

    document.querySelectorAll('.view-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === 'view-' + viewName);
    });

    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-view') === viewName);
    });

    if (scrollToMain) {
      const target = document.getElementById('view-' + viewName);
      if (target) {
        const header = document.getElementById('site-header');
        const offset = header ? header.offsetHeight + 14 : 112;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  }

  /* ---------- View 1: Realms & Stories ---------- */
  function renderRealms() {
    const grid = document.getElementById('realm-grid');
    if (!grid) return;

    grid.innerHTML = CATEGORIES.map((cat) => {
      const storiesInCat = STORIES.filter((s) => s.category === cat.id);
      const readInCat = storiesInCat.filter((s) => state.readStories.has(s.id)).length;
      const isSelected = state.selectedCategory === cat.id;

      return `
        <button
          type="button"
          class="realm-card ${isSelected ? 'is-selected' : ''}"
          data-category-card="${escapeHtml(cat.id)}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
        >
          <div class="realm-media">
            <img src="${escapeHtml(cat.image)}" alt="${escapeHtml(cat.name)}のイメージ絵画" loading="lazy" width="1000" height="667">
            <div class="realm-media-scrim" aria-hidden="true"></div>
            <span class="realm-count-badge">${storiesInCat.length}篇${readInCat > 0 ? ` ・ 読了${readInCat}` : ''}</span>
            <span class="realm-en">${escapeHtml(cat.en)}</span>
          </div>
          <div class="realm-body">
            <h3 class="realm-name">
              <span>${escapeHtml(cat.name)}</span>
              <span class="realm-dot" style="background:${cat.color};" aria-hidden="true"></span>
            </h3>
            <p class="realm-summary">${escapeHtml(cat.description)}</p>
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-category-card]').forEach((card) => {
      card.addEventListener('click', () => {
        const catId = card.getAttribute('data-category-card');
        state.selectedCategory = state.selectedCategory === catId ? 'all' : catId;
        renderRealms();
        renderStories();
      });
    });
  }

  function renderThemeTags() {
    const row = document.getElementById('theme-tag-filters');
    if (!row) return;

    row.innerHTML = '<span class="pill-label">テーマ:</span>' + THEME_TAGS.map((tag) => {
      const active = state.selectedTag === tag;
      return `<button type="button" class="filter-chip ${active ? 'is-active' : ''}" data-theme-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`;
    }).join('');

    row.querySelectorAll('[data-theme-tag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedTag = btn.getAttribute('data-theme-tag');
        renderThemeTags();
        renderStories();
      });
    });
  }

  function getFilteredStories() {
    const q = state.searchQuery.trim().toLowerCase();
    return STORIES.filter((story) => {
      if (state.selectedCategory !== 'all' && story.category !== state.selectedCategory) {
        return false;
      }
      if (state.selectedTag !== 'すべて' && !story.tags.includes(state.selectedTag)) {
        return false;
      }
      if (state.bookmarksOnly && !state.bookmarks.has(story.id)) {
        return false;
      }
      if (q) {
        const catName = getCategory(story.category).name;
        const searchable = [
          story.title,
          story.subtitle,
          story.excerpt,
          story.legacy,
          catName,
          ...story.tags,
          ...story.tldr,
          ...story.figures,
          ...story.chapters.map((c) => c.heading + ' ' + c.text)
        ].join(' ').toLowerCase();
        if (!searchable.includes(q)) return false;
      }
      return true;
    });
  }

  function renderStories() {
    const grid = document.getElementById('story-grid');
    const resultsCount = document.getElementById('story-results-count');
    const activeSummary = document.getElementById('active-filter-summary');
    const bmBtn = document.getElementById('filter-bookmarks-btn');
    if (!grid) return;

    if (bmBtn) {
      bmBtn.classList.toggle('is-active', state.bookmarksOnly);
    }

    const filtered = getFilteredStories();
    if (resultsCount) {
      resultsCount.textContent = `${filtered.length}篇を表示中（全${STORIES.length}篇）`;
    }

    const summaryParts = [];
    if (state.selectedCategory !== 'all') summaryParts.push(getCategory(state.selectedCategory).name);
    if (state.selectedTag !== 'すべて') summaryParts.push(`#${state.selectedTag}`);
    if (state.bookmarksOnly) summaryParts.push('しおりのみ');
    if (state.searchQuery.trim()) summaryParts.push(`「${state.searchQuery.trim()}」`);
    if (activeSummary) {
      activeSummary.textContent = summaryParts.length ? `絞り込み: ${summaryParts.join(' / ')}` : '';
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p style="font-family:var(--font-serif);font-size:1.08rem;margin:0 0 8px;">条件に一致する物語が見つかりませんでした。</p>
          <p style="font-size:0.86rem;margin:0 0 16px;">検索キーワードを変えるか、絞り込みを解除してお試しください。</p>
          <button type="button" class="icon-btn" id="empty-reset-btn">すべての物語を表示する</button>
        </div>
      `;
      const resetBtn = document.getElementById('empty-reset-btn');
      if (resetBtn) resetBtn.addEventListener('click', resetStoryFilters);
      return;
    }

    grid.innerHTML = filtered.map((story) => {
      const cat = getCategory(story.category);
      const isBm = state.bookmarks.has(story.id);
      const isRead = state.readStories.has(story.id);

      return `
        <article class="story-card ${isRead ? 'is-read' : ''}" data-open-story="${escapeHtml(story.id)}" tabindex="0" role="button" aria-label="${escapeHtml(story.title)}を読む">
          <div class="story-card-top">
            <span class="cat-label">
              <span class="cat-label-dot" style="background:${cat.color};"></span>
              ${escapeHtml(cat.name)}
            </span>
            <div class="story-card-actions">
              <button
                type="button"
                class="mini-action-btn ${isRead ? 'is-active' : ''}"
                data-toggle-read="${escapeHtml(story.id)}"
                title="${isRead ? '読了済みを解除' : '読了済みにする'}"
                aria-label="${isRead ? '読了済みを解除' : '読了済みにする'}"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              </button>
              <button
                type="button"
                class="mini-action-btn ${isBm ? 'is-active' : ''}"
                data-toggle-bookmark="${escapeHtml(story.id)}"
                title="${isBm ? 'しおりから外す' : 'しおりに追加'}"
                aria-label="${isBm ? 'しおりから外す' : 'しおりに追加'}"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="${isBm ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              </button>
            </div>
          </div>

          <h3 class="story-card-title">${escapeHtml(story.title)}</h3>
          <p class="story-card-subtitle">${escapeHtml(story.subtitle)}</p>
          <p class="story-card-excerpt">${escapeHtml(story.excerpt)}</p>

          <div class="story-card-tags">
            ${story.tags.map((t) => `<span class="story-tag">#${escapeHtml(t)}</span>`).join('')}
          </div>

          <div class="story-card-footer">
            <span>読了目安 ${escapeHtml(story.readTime)}${isRead ? ' ・ 読了済' : ''}</span>
            <span class="read-more-link">要約を読む →</span>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-story]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        openStoryModal(card.getAttribute('data-open-story'));
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('button')) return;
          e.preventDefault();
          openStoryModal(card.getAttribute('data-open-story'));
        }
      });
    });

    grid.querySelectorAll('[data-toggle-bookmark]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleBookmark(btn.getAttribute('data-toggle-bookmark'));
      });
    });

    grid.querySelectorAll('[data-toggle-read]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleRead(btn.getAttribute('data-toggle-read'));
      });
    });
  }

  function resetStoryFilters() {
    state.selectedCategory = 'all';
    state.selectedTag = 'すべて';
    state.searchQuery = '';
    state.bookmarksOnly = false;
    const input = document.getElementById('story-search-input');
    const clearBtn = document.getElementById('story-search-clear');
    if (input) input.value = '';
    if (clearBtn) clearBtn.classList.remove('is-visible');
    renderRealms();
    renderThemeTags();
    renderStories();
  }

  function toggleBookmark(storyId) {
    if (state.bookmarks.has(storyId)) {
      state.bookmarks.delete(storyId);
    } else {
      state.bookmarks.add(storyId);
    }
    saveSet(STORAGE_KEYS.bookmarks, state.bookmarks);
    updateProgressCounters();
    renderStories();
    if (state.currentStoryId === storyId) {
      renderReaderModalBody(getStory(storyId));
    }
  }

  function toggleRead(storyId) {
    if (state.readStories.has(storyId)) {
      state.readStories.delete(storyId);
    } else {
      state.readStories.add(storyId);
    }
    saveSet(STORAGE_KEYS.read, state.readStories);
    updateProgressCounters();
    renderRealms();
    renderStories();
    if (state.currentStoryId === storyId) {
      renderReaderModalBody(getStory(storyId));
    }
  }

  /* ---------- Story Reader Modal ---------- */
  function openStoryModal(storyId, updateHash = true) {
    const story = getStory(storyId);
    if (!story) return;

    state.currentStoryId = storyId;
    const cat = getCategory(story.category);

    const backdrop = document.getElementById('reader-modal-backdrop');
    const bannerImg = document.getElementById('reader-banner-img');
    const catEl = document.getElementById('reader-cat');
    const titleEl = document.getElementById('reader-modal-title');
    const subEl = document.getElementById('reader-subtitle');

    if (bannerImg) {
      bannerImg.src = cat.image;
      bannerImg.alt = `${cat.name}のイメージ絵画`;
    }
    if (catEl) catEl.textContent = `${cat.name} — ${cat.en}`;
    if (titleEl) titleEl.textContent = story.title;
    if (subEl) subEl.textContent = story.subtitle;

    renderReaderModalBody(story);

    if (backdrop) {
      backdrop.classList.add('is-open');
      backdrop.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    }

    if (updateHash && window.location.hash !== `#story/${storyId}`) {
      history.pushState(null, '', `#story/${storyId}`);
    }
  }

  function renderReaderModalBody(story) {
    const body = document.getElementById('reader-body');
    if (!body || !story) return;

    const isBm = state.bookmarks.has(story.id);
    const isRead = state.readStories.has(story.id);

    const sameCatStories = STORIES.filter((s) => s.category === story.category);
    const idx = sameCatStories.findIndex((s) => s.id === story.id);
    const prevStory = idx > 0 ? sameCatStories[idx - 1] : null;
    const nextStory = idx >= 0 && idx < sameCatStories.length - 1 ? sameCatStories[idx + 1] : null;

    const relatedStories = (story.related || [])
      .map((id) => getStory(id))
      .filter(Boolean);

    body.innerHTML = `
      <div class="reader-toolbar">
        <div class="reader-meta-left">
          <span>読了目安: ${escapeHtml(story.readTime)}</span>
          <span>${story.tags.map((t) => `#${escapeHtml(t)}`).join(' ')}</span>
        </div>
        <div class="reader-toolbar-actions">
          <button type="button" class="icon-btn ${isRead ? 'is-active' : ''}" id="modal-toggle-read">
            ${isRead ? '✓ 読了済み' : '読了にする'}
          </button>
          <button type="button" class="icon-btn ${isBm ? 'is-active' : ''}" id="modal-toggle-bm">
            ${isBm ? '★ しおり済' : '☆ しおり'}
          </button>
          <button type="button" class="icon-btn" id="modal-copy-link">リンクをコピー</button>
        </div>
      </div>

      <div class="summary-box">
        <h3 class="summary-box-title">30秒でわかる3つの要点</h3>
        <ul class="summary-list">
          ${story.tldr.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
        </ul>
      </div>

      ${story.chapters.map((ch) => `
        <section class="story-chapter">
          <h4>${escapeHtml(ch.heading)}</h4>
          <p>${escapeHtml(ch.text)}</p>
        </section>
      `).join('')}

      <div class="legacy-box">
        <h4>現代への影響・語源・豆知識</h4>
        <p>${escapeHtml(story.legacy)}</p>
      </div>

      <div class="reader-links-section">
        ${story.figures && story.figures.length ? `
          <div class="reader-links-group">
            <h5>主な登場人物・神々（クリックで辞典へ）</h5>
            <div class="reader-chip-list">
              ${story.figures.map((f) => `<button type="button" class="inline-story-link" data-jump-figure="${escapeHtml(f)}">${escapeHtml(f)}</button>`).join('')}
            </div>
          </div>
        ` : ''}

        ${relatedStories.length ? `
          <div class="reader-links-group">
            <h5>あわせて読みたい・他の神話とのつながり</h5>
            <div class="reader-chip-list">
              ${relatedStories.map((rs) => {
                const rc = getCategory(rs.category);
                return `<button type="button" class="filter-chip" data-jump-story="${escapeHtml(rs.id)}">${escapeHtml(rc.name)}: ${escapeHtml(rs.title)} →</button>`;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <div class="reader-nav-footer">
        <div>
          ${prevStory ? `<button type="button" class="icon-btn" data-jump-story="${escapeHtml(prevStory.id)}">← ${escapeHtml(prevStory.title)}</button>` : ''}
        </div>
        <div>
          ${nextStory ? `<button type="button" class="icon-btn" data-jump-story="${escapeHtml(nextStory.id)}">${escapeHtml(nextStory.title)} →</button>` : ''}
        </div>
      </div>
    `;

    const readBtn = document.getElementById('modal-toggle-read');
    if (readBtn) readBtn.addEventListener('click', () => toggleRead(story.id));

    const bmBtn = document.getElementById('modal-toggle-bm');
    if (bmBtn) bmBtn.addEventListener('click', () => toggleBookmark(story.id));

    const copyBtn = document.getElementById('modal-copy-link');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const shareUrl = `${window.location.origin}${window.location.pathname}#story/${story.id}`;
        try {
          await navigator.clipboard.writeText(shareUrl);
          copyBtn.textContent = 'コピーしました！';
          setTimeout(() => { copyBtn.textContent = 'リンクをコピー'; }, 1800);
        } catch {
          copyBtn.textContent = shareUrl;
        }
      });
    }

    body.querySelectorAll('[data-jump-story]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openStoryModal(btn.getAttribute('data-jump-story'));
      });
    });

    body.querySelectorAll('[data-jump-figure]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-jump-figure');
        closeStoryModal(false);
        state.figureCategory = 'all';
        state.figureQuery = name;
        const figInput = document.getElementById('figure-search-input');
        if (figInput) figInput.value = name;
        renderFigureFilters();
        renderFigures();
        switchView('figures', true);
      });
    });
  }

  function closeStoryModal(updateHash = true) {
    const backdrop = document.getElementById('reader-modal-backdrop');
    if (backdrop) backdrop.classList.remove('is-open');
    if (!state.prModalOpen) {
      document.body.style.overflow = '';
    }
    state.currentStoryId = null;

    if (updateHash && window.location.hash.startsWith('#story/')) {
      history.pushState(null, '', `#${state.view}`);
    }
  }

  /* ---------- View 2: Figures Encyclopedia ---------- */
  function renderFigureFilters() {
    const row = document.getElementById('figure-category-filters');
    if (!row) return;

    const items = [{ id: 'all', name: 'すべて' }, ...CATEGORIES.map((c) => ({ id: c.id, name: c.name }))];
    row.innerHTML = '<span class="pill-label">体系:</span>' + items.map((item) => {
      const active = state.figureCategory === item.id;
      return `<button type="button" class="filter-chip ${active ? 'is-active' : ''}" data-fig-cat="${escapeHtml(item.id)}">${escapeHtml(item.name)}</button>`;
    }).join('');

    row.querySelectorAll('[data-fig-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.figureCategory = btn.getAttribute('data-fig-cat');
        renderFigureFilters();
        renderFigures();
      });
    });
  }

  function renderFigures() {
    const grid = document.getElementById('figures-grid');
    const countEl = document.getElementById('figure-results-count');
    if (!grid) return;

    const q = state.figureQuery.trim().toLowerCase();
    const filtered = FIGURES.filter((fig) => {
      if (state.figureCategory !== 'all' && fig.category !== state.figureCategory) return false;
      if (q) {
        const hay = [fig.name, fig.alias, fig.role, fig.symbol, fig.desc, getCategory(fig.category).name].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length}名を表示中（全${FIGURES.length}名）`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1 / -1;">該当する神・人物が見つかりませんでした。</div>`;
      return;
    }

    grid.innerHTML = filtered.map((fig) => {
      const cat = getCategory(fig.category);
      const storyButtons = (fig.stories || []).map((sid) => {
        const s = getStory(sid);
        if (!s) return '';
        return `<button type="button" class="inline-story-link" data-fig-story="${escapeHtml(s.id)}">${escapeHtml(s.title)}</button>`;
      }).join('');

      return `
        <article class="figure-card">
          <div class="figure-head">
            <div>
              <h3 class="figure-name">${escapeHtml(fig.name)}</h3>
              <div class="figure-alias">${escapeHtml(fig.alias)}</div>
            </div>
            <span class="cat-label">
              <span class="cat-label-dot" style="background:${cat.color};"></span>
              ${escapeHtml(cat.name)}
            </span>
          </div>
          <span class="figure-role">${escapeHtml(fig.role)}</span>
          <p class="figure-desc">${escapeHtml(fig.desc)}</p>
          <div class="figure-meta">
            <span><strong>象徴・アイテム:</strong> ${escapeHtml(fig.symbol)}</span>
            ${storyButtons ? `<div class="figure-stories">${storyButtons}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-fig-story]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openStoryModal(btn.getAttribute('data-fig-story'));
      });
    });
  }

  /* ---------- View 3: Cross-Myth Comparison ---------- */
  function renderMotifTabs() {
    const tabs = document.getElementById('motif-tabs');
    if (!tabs) return;

    tabs.innerHTML = MOTIFS.map((m) => {
      const active = state.activeMotif === m.id;
      return `<button type="button" role="tab" aria-selected="${active ? 'true' : 'false'}" class="filter-chip ${active ? 'is-active' : ''}" data-motif="${escapeHtml(m.id)}">${escapeHtml(m.label)}</button>`;
    }).join('');

    tabs.querySelectorAll('[data-motif]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeMotif = btn.getAttribute('data-motif');
        renderMotifTabs();
        renderMotifContent();
      });
    });
  }

  function renderMotifContent() {
    const container = document.getElementById('motif-content');
    if (!container) return;

    const motif = MOTIFS.find((m) => m.id === state.activeMotif) || MOTIFS[0];
    if (!motif) return;

    container.innerHTML = `
      <div class="motif-card">
        <div class="motif-intro">
          <h3>${escapeHtml(motif.title)}</h3>
          <p>${escapeHtml(motif.intro)}</p>
        </div>
        <div class="motif-grid">
          ${motif.entries.map((entry) => `
            <div class="motif-entry">
              <span class="motif-entry-realm">${escapeHtml(entry.realm)}</span>
              <h4 class="motif-entry-title">${escapeHtml(entry.title)}</h4>
              <p class="motif-entry-text">${escapeHtml(entry.text)}</p>
              ${entry.storyId ? `<div style="margin-top:auto;padding-top:6px;"><button type="button" class="inline-story-link" data-motif-story="${escapeHtml(entry.storyId)}">この物語の要約を読む →</button></div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-motif-story]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openStoryModal(btn.getAttribute('data-motif-story'));
      });
    });
  }

  /* ---------- View 4: Guide, Timeline, Idioms & Quiz ---------- */
  function renderStarterGuide() {
    const list = document.getElementById('starter-list');
    if (!list) return;

    list.innerHTML = STARTER_GUIDE.map((item, idx) => {
      const story = getStory(item.storyId);
      if (!story) return '';
      const cat = getCategory(story.category);
      return `
        <button type="button" class="starter-item" data-starter-story="${escapeHtml(story.id)}">
          <span class="starter-num">0${idx + 1}</span>
          <div>
            <p class="starter-title">${escapeHtml(story.title)} <span style="font-size:0.76rem;color:var(--accent-gold);font-weight:500;">（${escapeHtml(cat.name)}）</span></p>
            <p class="starter-reason">${escapeHtml(item.reason)}</p>
          </div>
        </button>
      `;
    }).join('');

    list.querySelectorAll('[data-starter-story]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openStoryModal(btn.getAttribute('data-starter-story'));
      });
    });
  }

  function renderTimeline() {
    const list = document.getElementById('timeline-list');
    if (!list) return;

    document.querySelectorAll('[data-timeline]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-timeline') === state.activeTimeline);
    });

    const items = TIMELINES[state.activeTimeline] || [];
    list.innerHTML = items.map((step) => `
      <div class="timeline-step">
        <div class="timeline-era">${escapeHtml(step.era)}</div>
        <h4 class="timeline-heading">${escapeHtml(step.heading)}</h4>
        <p class="timeline-desc">${escapeHtml(step.desc)}</p>
      </div>
    `).join('');
  }

  function renderIdioms() {
    const grid = document.getElementById('idioms-grid');
    if (!grid) return;

    grid.innerHTML = IDIOMS.map((item) => `
      <article class="idiom-card">
        <span class="idiom-origin">${escapeHtml(item.origin)}</span>
        <div class="idiom-word">${escapeHtml(item.word)}</div>
        <p class="idiom-meaning">${escapeHtml(item.meaning)}</p>
        <div style="margin-top:auto;padding-top:6px;">
          <button type="button" class="inline-story-link" data-idiom-story="${escapeHtml(item.storyId)}">元の物語を読む →</button>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-idiom-story]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openStoryModal(btn.getAttribute('data-idiom-story'));
      });
    });
  }

  function renderQuiz() {
    const box = document.getElementById('quiz-box');
    if (!box || QUIZ.length === 0) return;

    if (state.quizFinished) {
      const pct = Math.round((state.quizScore / QUIZ.length) * 100);
      let rank = '神話見習い';
      if (pct >= 90) rank = 'オリュンポス大書庫の賢者';
      else if (pct >= 70) rank = '博識な神話研究家';
      else if (pct >= 50) rank = '物語の旅人';

      box.innerHTML = `
        <div class="quiz-progress">QUIZ COMPLETE</div>
        <h4 class="quiz-question">結果：${QUIZ.length}問中 ${state.quizScore}問正解（${pct}%） — 称号「${rank}」</h4>
        <p style="font-size:0.9rem;color:var(--text-secondary);margin:0 0 18px;">
          気になったエピソードは「物語ライブラリ」や「神話クロス比較」でさらに深掘りできます。
        </p>
        <button type="button" class="btn-primary" id="quiz-restart-btn">もう一度チャレンジする</button>
      `;
      document.getElementById('quiz-restart-btn').addEventListener('click', () => {
        state.quizIndex = 0;
        state.quizScore = 0;
        state.quizAnswered = false;
        state.quizSelected = null;
        state.quizFinished = false;
        renderQuiz();
      });
      return;
    }

    const q = QUIZ[state.quizIndex];
    box.innerHTML = `
      <div class="quiz-progress">QUESTION ${state.quizIndex + 1} / ${QUIZ.length} ・ 現在の正解数: ${state.quizScore}</div>
      <h4 class="quiz-question">${escapeHtml(q.question)}</h4>
      <div class="quiz-options">
        ${q.options.map((opt, idx) => {
          let cls = 'quiz-option';
          if (state.quizAnswered) {
            if (idx === q.answer) cls += ' is-correct';
            else if (idx === state.quizSelected) cls += ' is-wrong';
          }
          return `<button type="button" class="${cls}" data-quiz-opt="${idx}" ${state.quizAnswered ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
        }).join('')}
      </div>
      ${state.quizAnswered ? `
        <div class="quiz-feedback">
          <strong>${state.quizSelected === q.answer ? '正解！' : '惜しい！正解は「' + escapeHtml(q.options[q.answer]) + '」です。'}</strong><br>
          ${escapeHtml(q.explanation)}
        </div>
        <button type="button" class="btn-primary" id="quiz-next-btn">
          ${state.quizIndex < QUIZ.length - 1 ? '次の問題へ →' : '結果を見る →'}
        </button>
      ` : ''}
    `;

    box.querySelectorAll('[data-quiz-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.quizAnswered) return;
        const chosen = Number(btn.getAttribute('data-quiz-opt'));
        state.quizSelected = chosen;
        state.quizAnswered = true;
        if (chosen === q.answer) state.quizScore += 1;
        renderQuiz();
      });
    });

    const nextBtn = document.getElementById('quiz-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (state.quizIndex < QUIZ.length - 1) {
          state.quizIndex += 1;
          state.quizAnswered = false;
          state.quizSelected = null;
        } else {
          state.quizFinished = true;
        }
        renderQuiz();
      });
    }
  }

  /* ---------- Hash Routing ---------- */
  function handleHash() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#story/')) {
      const id = decodeURIComponent(hash.slice('#story/'.length));
      if (getStory(id)) {
        openStoryModal(id, false);
        return;
      }
    }
    if (state.currentStoryId) {
      closeStoryModal(false);
    }
    const clean = hash.replace(/^#/, '');
    if (['stories', 'figures', 'compare', 'guide'].includes(clean)) {
      switchView(clean, false);
    }
  }

  /* ---------- Event Binding ---------- */
  function bindEvents() {
    // Navigation buttons
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-view');
        history.pushState(null, '', `#${target}`);
        switchView(target, true);
      });
    });

    // Footer nav buttons
    document.querySelectorAll('[data-footer-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-footer-view');
        history.pushState(null, '', `#${target}`);
        switchView(target, true);
      });
    });

    // Brand home
    const brandHome = document.getElementById('brand-home');
    if (brandHome) {
      brandHome.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('stories', false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Hero buttons
    const exploreBtn = document.getElementById('hero-explore-btn');
    if (exploreBtn) {
      exploreBtn.addEventListener('click', () => switchView('stories', true));
    }
    const guideBtn = document.getElementById('hero-guide-btn');
    if (guideBtn) {
      guideBtn.addEventListener('click', () => {
        history.pushState(null, '', '#guide');
        switchView('guide', true);
      });
    }

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    // Font size cycle
    const fontToggle = document.getElementById('font-size-toggle');
    if (fontToggle) {
      fontToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-font-size') || 'md';
        const next = current === 'sm' ? 'md' : current === 'md' ? 'lg' : 'sm';
        applyFontSize(next);
      });
    }

    // Story Search
    const searchInput = document.getElementById('story-search-input');
    const searchClear = document.getElementById('story-search-clear');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.searchQuery = searchInput.value;
        if (searchClear) searchClear.classList.toggle('is-visible', state.searchQuery.length > 0);
        renderStories();
      });
    }
    if (searchClear) {
      searchClear.addEventListener('click', () => {
        state.searchQuery = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        searchClear.classList.remove('is-visible');
        renderStories();
      });
    }

    // Bookmarks & Reset
    const bmFilterBtn = document.getElementById('filter-bookmarks-btn');
    if (bmFilterBtn) {
      bmFilterBtn.addEventListener('click', () => {
        state.bookmarksOnly = !state.bookmarksOnly;
        renderStories();
      });
    }
    const resetBtn = document.getElementById('filter-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', resetStoryFilters);
    }

    // Figure Search
    const figSearch = document.getElementById('figure-search-input');
    if (figSearch) {
      figSearch.addEventListener('input', () => {
        state.figureQuery = figSearch.value;
        renderFigures();
      });
    }

    // Timeline Toggle
    document.querySelectorAll('[data-timeline]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTimeline = btn.getAttribute('data-timeline');
        renderTimeline();
      });
    });

    // Modal close handlers
    const closeBtn = document.getElementById('reader-close-btn');
    const backdrop = document.getElementById('reader-modal-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', () => closeStoryModal(true));
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeStoryModal(true);
      });
    }

    // Periodic Center PR Modal close handlers
    const prCloseBtn = document.getElementById('pr-modal-close-btn');
    const prDismissBtn = document.getElementById('pr-modal-dismiss-btn');
    const prBackdrop = document.getElementById('pr-modal-backdrop');
    if (prCloseBtn) prCloseBtn.addEventListener('click', closePrModal);
    if (prDismissBtn) prDismissBtn.addEventListener('click', closePrModal);
    if (prBackdrop) {
      prBackdrop.addEventListener('click', (e) => {
        if (e.target === prBackdrop) closePrModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (state.prModalOpen) {
        closePrModal();
      } else if (state.currentStoryId) {
        closeStoryModal(true);
      }
    });

    window.addEventListener('hashchange', handleHash);
  }

  /* ---------- Periodic Center PR Modal (Every 30 Minutes) ---------- */
  function getStoredPrNextAt() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.prNextAt);
      const val = Number(raw);
      return Number.isFinite(val) && val > 0 ? val : null;
    } catch {
      return null;
    }
  }

  function savePrNextAt(timestamp) {
    state.prNextAt = timestamp;
    try {
      localStorage.setItem(STORAGE_KEYS.prNextAt, String(timestamp));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  function scheduleNextPrModal(targetTimestamp) {
    if (state.prTimerId !== null) {
      window.clearTimeout(state.prTimerId);
      state.prTimerId = null;
    }
    state.prNextAt = targetTimestamp;
    const delay = Math.max(0, targetTimestamp - Date.now());
    state.prTimerId = window.setTimeout(() => {
      state.prTimerId = null;
      openPrModal();
    }, delay);
  }

  function openPrModal() {
    if (state.prModalOpen) return;
    const backdrop = document.getElementById('pr-modal-backdrop');
    if (!backdrop) return;

    if (state.prTimerId !== null) {
      window.clearTimeout(state.prTimerId);
      state.prTimerId = null;
    }

    state.prModalOpen = true;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Advance next timestamp while open so other tabs or refreshes won't immediately re-trigger
    savePrNextAt(Date.now() + PR_MODAL_INTERVAL_MS);
  }

  function closePrModal() {
    if (!state.prModalOpen) return;
    const backdrop = document.getElementById('pr-modal-backdrop');
    if (backdrop) {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    state.prModalOpen = false;

    if (!state.currentStoryId) {
      document.body.style.overflow = '';
    }

    const nextAt = Date.now() + PR_MODAL_INTERVAL_MS;
    savePrNextAt(nextAt);
    scheduleNextPrModal(nextAt);
  }

  function initPrModalScheduler() {
    const now = Date.now();
    const savedNextAt = getStoredPrNextAt();

    if (!savedNextAt) {
      const nextAt = now + PR_MODAL_INTERVAL_MS;
      savePrNextAt(nextAt);
      scheduleNextPrModal(nextAt);
    } else if (savedNextAt <= now) {
      scheduleNextPrModal(now + 1200);
    } else {
      scheduleNextPrModal(savedNextAt);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden || state.prModalOpen) return;
      const nextAt = getStoredPrNextAt() || state.prNextAt;
      if (nextAt && nextAt <= Date.now()) {
        openPrModal();
      } else if (nextAt) {
        scheduleNextPrModal(nextAt);
      }
    });

    window.addEventListener('storage', (e) => {
      if (e.key !== STORAGE_KEYS.prNextAt || state.prModalOpen) return;
      const nextAt = getStoredPrNextAt();
      if (nextAt && nextAt > Date.now()) {
        scheduleNextPrModal(nextAt);
      }
    });
  }

  /* ---------- Init ---------- */
  function init() {
    initPreferences();
    updateProgressCounters();
    renderRealms();
    renderThemeTags();
    renderStories();
    renderFigureFilters();
    renderFigures();
    renderMotifTabs();
    renderMotifContent();
    renderStarterGuide();
    renderTimeline();
    renderIdioms();
    renderQuiz();
    bindEvents();
    handleHash();
    initPrModalScheduler();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
