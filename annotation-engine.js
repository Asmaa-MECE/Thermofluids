/* English, responsive global annotation engine (v2)
   Strokes are anchored to the content block (and the tab) they were drawn on,
   so they stay in place when you switch tabs or rotate the screen. */
(() => {
  'use strict';

  const DB_NAME = 'study-annotations';
  const STORE = 'pages';
  const annotationColors = [
    { name: 'Ink', value: '#20201e' },
    { name: 'Coral', value: '#ef3047' },
    { name: 'Mint', value: '#559b70' },
    { name: 'Lavender', value: '#876db5' },
    { name: 'Rose', value: '#cb607a' },
    { name: 'Blue', value: '#4689ac' },
    { name: 'Peach', value: '#de8067' },
    { name: 'Yellow', value: '#bc9024' }
  ];
  const pageId = document.body.dataset.lessonId ||
    location.pathname.replace(/\W+/g, '-').replace(/^-|-$/g, '') ||
    'home';
  const storageKey = pageId + '::v4';   // new format; old absolute-position drawings are not reused

  /* A "panel" is one tab's content. Strokes belong to exactly one panel. */
  const PANEL_SEL = '.panel[id], .lesson-section[id]';
  /* Only these block elements can be anchors (inline spans change when math is typeset) */
  const BLOCK_TAGS = new Set(['P', 'LI', 'H2', 'H3', 'H4', 'FIGURE', 'FIGCAPTION', 'TD', 'TH', 'TABLE',
    'UL', 'OL', 'DIV', 'SECTION', 'BUTTON', 'DETAILS', 'SUMMARY', 'ARTICLE']);
  /* Elements that are rebuilt dynamically: never anchor into them */
  const UNSTABLE = '.katex, .tx, .meme-pop, .fb, .annotation-toolbar, .annotation-toast';
  const VOLATILE_PANEL = 'exam';        // the exam is regenerated randomly, so its notes are not saved

  const state = {
    mode: 'reading',
    tool: 'pen',
    color: annotationColors[0].value,
    width: 3,
    opacity: 1,
    inputMode: 'all',
    strokes: [],
    undone: [],
    current: null,
    erasing: null,
    db: null,
    saveTimer: 0
  };

  const root = document.documentElement;
  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
      key === 'text' ? node.textContent = value : node.setAttribute(key, value);
    });
    children.forEach((child) => node.append(child));
    return node;
  };
  const sv = (tag, attrs = {}) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  };

  const svg = sv('svg', {
    class: 'annotation-layer',
    'aria-hidden': 'true',
    viewBox: `0 0 ${Math.max(root.clientWidth, 1)} ${Math.max(root.scrollHeight, 1)}`
  });
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.style.maxWidth = 'none';
  svg.style.maxHeight = 'none';
  root.append(svg);

  const styleEl = document.createElement('style');
  styleEl.textContent = `
    html.annotation-writing.annotation-stylus .annotation-layer.is-active { pointer-events: none !important; }
    html.annotation-writing, html.annotation-writing body { touch-action: none !important; }
    html.annotation-writing .annotation-layer { touch-action: none !important; }`;
  document.head.append(styleEl);

  const toast = (message) => {
    let node = document.querySelector('.annotation-toast');
    if (!node) {
      node = el('div', { class: 'annotation-toast', role: 'status' });
      document.body.append(node);
    }
    node.textContent = message;
    node.classList.add('is-visible');
    clearTimeout(node._timer);
    node._timer = setTimeout(() => node.classList.remove('is-visible'), 2200);
  };

  const button = (label, title, action, extra = '') => {
    const node = el('button', {
      type: 'button',
      title,
      'aria-label': title,
      class: extra
    });
    node.textContent = label;
    node.addEventListener('click', action);
    return node;
  };

  const toolbar = el('div', {
    class: 'annotation-toolbar',
    role: 'toolbar',
    'aria-label': 'Study annotation tools'
  });
  const drag = el('span', {
    class: 'drag-handle',
    title: 'Drag to move toolbar',
    'aria-hidden': 'true',
    text: '⠿'
  });
  const collapse = button('−', 'Collapse annotation toolbar', () => {
    toolbar.classList.toggle('is-collapsed');
    collapse.textContent = toolbar.classList.contains('is-collapsed') ? '+' : '−';
  }, 'collapse');
  const status = el('span', { class: 'mode-status' });

  const updateStatus = () => {
    status.innerHTML = state.mode === 'writing'
      ? 'Mode: <strong>Writing</strong>'
      : 'Mode: <strong>Reading</strong>';
  };
  const setMode = (mode) => {
    state.mode = mode;
    const writing = mode === 'writing';
    svg.classList.toggle('is-active', writing);
    root.classList.toggle('annotation-writing', writing);
    if (!writing) {
      state.lock = null;
      state.current = null;
      state.erasing = null;
    }
    refreshToolbar();
    if (writing) toast('Writing mode: draw directly on the page');
  };
  const setTool = (tool) => {
    state.tool = tool;
    if (state.mode !== 'writing') setMode('writing');
    else refreshToolbar();
  };

  const modeBtn = button('Write', 'Switch between reading and writing', () =>
    setMode(state.mode === 'writing' ? 'reading' : 'writing'), 'mode-btn');
  const inputBtn = button('All input', 'Switch input compatibility', () => {
    state.inputMode = state.inputMode === 'all' ? 'stylus' : 'all';
    refreshToolbar();
    toast(state.inputMode === 'all'
      ? 'Input: stylus, touch or mouse'
      : 'Precision: stylus only');
  });
  const penBtn = button('Pen', 'Pen tool', () => setTool('pen'));
  const highBtn = button('Highlight', 'Highlighter tool', () => setTool('highlighter'));
  const eraseBtn = button('Erase', 'Eraser tool', () => setTool('eraser'));
  const undoBtn = button('↶', 'Undo', undo);
  const redoBtn = button('↷', 'Redo', redo);
  const colorPalette = el('div', {
    class: 'annotation-color-palette',
    role: 'group',
    'aria-label': 'Annotation color'
  });
  const colorButtons = annotationColors.map(({ name, value }) => {
    const swatch = button('', `${name} annotation color`, () => {
      state.color = value;
      refreshToolbar();
    }, 'color-swatch');
    swatch.style.backgroundColor = value;
    swatch.setAttribute('data-color', value);
    swatch.setAttribute('aria-pressed', 'false');
    colorPalette.append(swatch);
    return swatch;
  });
  const width = el('input', {
    type: 'range',
    min: '1',
    max: '14',
    value: state.width,
    step: '1',
    title: 'Line width',
    'aria-label': 'Line width'
  });
  width.addEventListener('input', () => { state.width = Number(width.value); });
  const clearBtn = button('Clear', 'Clear annotations on this page', () => {
    if (state.strokes.length && confirm('Delete all annotations from this page?')) {
      state.strokes = [];
      state.undone = [];
      render();
      persist();
      toast('Annotations cleared');
    }
  });

  toolbar.append(
    drag, status, modeBtn, inputBtn,
    el('span', { class: 'toolbar-divider' }),
    penBtn, highBtn, eraseBtn,
    el('span', { class: 'toolbar-divider' }),
    undoBtn, redoBtn, colorPalette, width, clearBtn, collapse
  );
  document.body.append(toolbar);

  function refreshToolbar() {
    [penBtn, highBtn, eraseBtn].forEach((node) => node.classList.remove('is-selected'));
    ({ pen: penBtn, highlighter: highBtn, eraser: eraseBtn }[state.tool]).classList.add('is-selected');
    modeBtn.classList.toggle('is-selected', state.mode === 'writing');
    modeBtn.textContent = state.mode === 'writing' ? 'Read' : 'Write';
    modeBtn.title = state.mode === 'writing'
      ? 'Return to reading mode'
      : 'Enable writing mode';
    inputBtn.classList.toggle('is-selected', state.inputMode === 'all');
    inputBtn.textContent = state.inputMode === 'all' ? 'All input' : 'Stylus';
    colorButtons.forEach((swatch) => {
      swatch.setAttribute('aria-pressed', String(swatch.dataset.color === state.color));
    });
    toolbar.classList.toggle('is-writing', state.mode === 'writing');
    root.classList.toggle('annotation-stylus', state.mode === 'writing' && state.inputMode === 'stylus');
    updateStatus();
  }

  /* ---------- geometry helpers ---------- */
  function docPoint(event) {
    // document coordinates = client coordinates + scroll offset
    return { x: event.clientX + window.scrollX, y: event.clientY + window.scrollY };
  }
  function pressure(event) {
    return Number.isFinite(event.pressure) && event.pressure > 0
      ? Math.max(0.2, Math.min(1, event.pressure))
      : 0.75;
  }
  function pathD(points) {
    if (!points || !points.length) return '';
    if (points.length === 1) return `M ${points[0].x} ${points[0].y} l .1 .1`;
    if (points.length === 2) return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length - 1; i++) {
      const point = points[i];
      const next = points[i + 1];
      d += ` Q ${point.x} ${point.y} ${(point.x + next.x) / 2} ${(point.y + next.y) / 2}`;
    }
    const previous = points.at(-2);
    const last = points.at(-1);
    return d + ` Q ${previous.x} ${previous.y} ${last.x} ${last.y}`;
  }

  /* ---------- anchoring ----------
     A stroke stores points as fractions of an anchor element's box:
       anchor = { panel: "<panel id>", path: [child indexes from the panel] }
     If the stroke was drawn outside any panel, anchor = null and the points are
     { x: fraction of page width, y: pixels from the top of the page }. */
  const eligible = (node) => BLOCK_TAGS.has(node.tagName) && !node.closest(UNSTABLE);

  function docBox(node) {
    const r = node.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return null;      // hidden (display:none) or empty
    return { left: r.left + window.scrollX, top: r.top + window.scrollY, w: r.width, h: r.height };
  }

  /* ----- text anchoring: pin a stroke to the word under the pen so it follows reflow ----- */
  const TEXT_BLOCK = 'p, li, td, th, h2, h3, h4, figcaption, .note, .stmt, .sol-text, .explain, .opt';
  function stableTexts(block) {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && !n.parentElement.closest(UNSTABLE))
        ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    });
    const list = [];
    while (walker.nextNode()) list.push(walker.currentNode);
    return list;
  }
  function textOffsetOf(block, node, offset) {
    let total = 0;
    for (const t of stableTexts(block)) {
      if (t === node) return total + Math.min(offset, t.nodeValue.length);
      total += t.nodeValue.length;
    }
    return null;
  }
  function snapOffset(block, off) {            // move to the nearest visible (non-space) character
    const str = stableTexts(block).map((t) => t.nodeValue).join('');
    if (!str.trim()) return null;
    const i = Math.max(0, Math.min(off, str.length - 1));
    for (let d = 0; d < str.length; d++) {
      if (i + d < str.length && /\S/.test(str[i + d])) return i + d;
      if (i - d >= 0 && /\S/.test(str[i - d])) return i - d;
    }
    return null;
  }
  function charRect(block, off) {
    let total = 0;
    for (const t of stableTexts(block)) {
      const len = t.nodeValue.length;
      if (off < total + len) {
        const i = off - total;
        const range = document.createRange();
        range.setStart(t, i);
        range.setEnd(t, Math.min(i + 1, len));
        const rects = range.getClientRects();
        const r = rects[0] || range.getBoundingClientRect();
        if (!r || (!r.width && !r.height)) return null;
        return { left: r.left + window.scrollX, top: r.top + window.scrollY, w: 1, h: 1,
          cx: r.left + window.scrollX + r.width / 2, cy: r.top + window.scrollY + r.height / 2 };
      }
      total += len;
    }
    return null;
  }
  function caretAt(clientX, clientY) {          // text position under the pen (the svg layer must not block the hit test)
    let node = null, offset = 0;
    svg.style.setProperty('pointer-events', 'none', 'important');
    try {
      if (document.caretPositionFromPoint) {
        const pos = document.caretPositionFromPoint(clientX, clientY);
        if (pos) { node = pos.offsetNode; offset = pos.offset; }
      } else if (document.caretRangeFromPoint) {
        const range = document.caretRangeFromPoint(clientX, clientY);
        if (range) { node = range.startContainer; offset = range.startOffset; }
      }
    } catch (_) {}
    svg.style.removeProperty('pointer-events');
    return node && node.nodeType === 3 ? { node, offset } : null;
  }

  function anchorize(startEl, pts, caret) {
    const pageW = Math.max(root.clientWidth, 1);
    /* Writing in a margin or above the content still belongs to the tab that is open */
    const visiblePanel = () => Array.from(document.querySelectorAll(PANEL_SEL)).find((n) => docBox(n)) || null;
    const panel = (startEl && startEl.closest ? startEl.closest(PANEL_SEL) : null) || visiblePanel();
    if (!panel) {
      return { anchor: null, points: pts.map((p) => ({ x: p.x / pageW, y: p.y, pressure: p.pressure })) };
    }
    const xs = pts.map((p) => p.x - window.scrollX);
    const ys = pts.map((p) => p.y - window.scrollY);
    const bb = { l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys) };
    const pad = 12;
    let node = startEl && panel.contains(startEl) ? startEl : panel;
    while (node && node !== panel) {
      if (eligible(node)) {
        const r = node.getBoundingClientRect();
        if (r.width >= 1 && r.height >= 1 &&
          bb.l >= r.left - pad && bb.r <= r.right + pad && bb.t >= r.top - pad && bb.b <= r.bottom + pad) break;
      }
      node = node.parentElement;
    }
    if (!node) node = panel;
    if (!docBox(node)) node = panel;
    const path = [];
    for (let n = node; n !== panel; n = n.parentElement) {
      path.unshift(Array.prototype.indexOf.call(n.parentElement.children, n));
    }

    /* Over text: pin to the character under the pen (px offsets, so it follows line wrapping) */
    if (node !== panel && caret && node.matches(TEXT_BLOCK) && node.contains(caret.node)) {
      let off = textOffsetOf(node, caret.node, caret.offset);
      if (off !== null) off = snapOffset(node, off);
      if (off !== null) {
        const ref = charRect(node, off);
        if (ref && Math.hypot(pts[0].x - ref.cx, pts[0].y - ref.cy) < 90) {
          return {
            anchor: { panel: panel.id, path, text: off },
            points: pts.map((p) => ({ x: p.x - ref.left, y: p.y - ref.top, pressure: p.pressure }))
          };
        }
      }
    }

    /* Otherwise: fractions of the block's box */
    const box = docBox(node);
    const fy = node.tagName === 'FIGURE';            // pictures keep their aspect ratio: scale y with height
    const hh = fy ? box.h : 1;
    const a = { panel: panel.id, path };
    if (fy) a.fy = true;
    return {
      anchor: a,
      points: pts.map((p) => ({
        x: (p.x - box.left) / box.w,
        y: (p.y - box.top) / hh,
        pressure: p.pressure
      }))
    };
  }

  function resolveBox(anchor, cache) {
    if (!anchor) return { left: 0, top: 0, w: Math.max(root.clientWidth, 1), h: 1 };
    const key = anchor.panel + '|' + anchor.path.join('.') + '|' + (anchor.text == null ? '' : anchor.text) + '|' + (anchor.fy ? 'f' : '');
    if (cache.has(key)) return cache.get(key);
    let box = null;
    let node = document.getElementById(anchor.panel);
    for (const index of anchor.path) {
      node = node ? node.children[index] : null;
      if (!node) break;
    }
    if (node) {
      if (anchor.text != null) {
        const ref = docBox(node) ? charRect(node, anchor.text) : null;
        box = ref ? { left: ref.left, top: ref.top, w: 1, h: 1 } : null;
      } else {
        const b = docBox(node);
        box = b ? { left: b.left, top: b.top, w: b.w, h: anchor.fy ? b.h : 1 } : null;
      }
    }
    cache.set(key, box);
    return box;
  }

  function updateViewBox() {
    svg.style.height = '0px';
    const widthValue = Math.max(root.clientWidth, window.innerWidth);
    const heightValue = Math.max(root.scrollHeight, document.body.scrollHeight, window.innerHeight);
    svg.setAttribute('viewBox', `0 0 ${widthValue} ${heightValue}`);
    svg.style.width = `${widthValue}px`;
    svg.style.height = `${heightValue}px`;
  }

  /* Re-place every saved stroke from its anchor's current position */
  function layout() {
    updateViewBox();
    const cache = new Map();
    state.strokes.forEach((stroke) => {
      if (!stroke.node) return;
      const box = resolveBox(stroke.anchor, cache);
      if (!box) {                                   // tab hidden or block missing: hide it
        stroke.abs = null;
        stroke.node.style.display = 'none';
        return;
      }
      stroke.abs = stroke.points.map((p) => ({ x: box.left + p.x * box.w, y: box.top + p.y * box.h }));
      stroke.node.setAttribute('d', pathD(stroke.abs));
      stroke.node.style.display = '';
    });
  }

  function addPath(stroke, d) {
    const path = sv('path', {
      d: d || '',
      fill: 'none',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      stroke: stroke.color,
      'stroke-width': stroke.width,
      opacity: stroke.opacity,
      'data-stroke-id': stroke.id
    });
    path.style.pointerEvents = 'none';
    svg.append(path);
    stroke.node = path;
  }
  function render() {
    svg.querySelectorAll('path[data-stroke-id]').forEach((node) => node.remove());
    state.strokes.forEach((stroke) => addPath(stroke, ''));
    layout();
  }

  /* ---------- drawing ---------- */
  const inputAllowed = (event) => state.inputMode === 'all' || event.pointerType === 'pen';
  const isToolbarEvent = (event) =>
    event.target instanceof Element && Boolean(event.target.closest('.annotation-toolbar'));
  const newId = () =>
    crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const elementUnder = (event) =>
    document.elementsFromPoint(event.clientX, event.clientY)
      .find((n) => n !== root && n !== svg && !svg.contains(n) && !toolbar.contains(n)) || null;

  const startStroke = (event) => {
    if (state.mode !== 'writing' || !inputAllowed(event) || isToolbarEvent(event)) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (state.current || state.erasing !== null) return;
    event.preventDefault();
    state.lock = { x: window.scrollX, y: window.scrollY, id: event.pointerId };
    try {
      (event.target instanceof Element ? event.target : svg).setPointerCapture(event.pointerId);
    } catch (_) {}

    const point = docPoint(event);
    if (state.tool === 'eraser') {
      state.erasing = event.pointerId;
      eraseAt(point);
      return;
    }
    state.current = {
      id: newId(),
      pointerId: event.pointerId,
      tool: state.tool,
      color: state.color,
      width: state.tool === 'highlighter' ? Math.max(state.width * 4, 12) : state.width,
      opacity: state.tool === 'highlighter' ? 0.28 : state.opacity,
      points: [{ ...point, pressure: pressure(event) }],   // document coordinates while drawing
      startEl: elementUnder(event),
      caret: caretAt(event.clientX, event.clientY)
    };
    addPath(state.current, pathD(state.current.points));
  };
  document.addEventListener('pointerdown', startStroke, { capture: true, passive: false });
  document.addEventListener('pointermove', (event) => {
    if (state.erasing === event.pointerId) {
      event.preventDefault();
      eraseAt(docPoint(event));
      return;
    }
    const current = state.current;
    if (!current || event.pointerId !== current.pointerId || !inputAllowed(event)) return;
    event.preventDefault();
    const events = (event.getCoalescedEvents && event.getCoalescedEvents()) || [];
    (events.length ? events : [event]).forEach((pointEvent) => {
      const point = docPoint(pointEvent);
      const last = current.points.at(-1);
      if (Math.hypot(point.x - last.x, point.y - last.y) < 1.2) return;
      current.points.push({ ...point, pressure: pressure(pointEvent) });
    });
    current.node.setAttribute('d', pathD(current.points));
  }, { capture: true, passive: false });

  const finish = (event) => {
    if (state.lock && (!event || event.pointerId === state.lock.id)) state.lock = null;
    if (state.erasing !== null && (!event || event.pointerId === state.erasing)) state.erasing = null;
    const current = state.current;
    if (!current) return;
    if (event && event.pointerId !== current.pointerId) return;
    if (event && event.cancelable) event.preventDefault();
    if (event && event.type === 'pointercancel' && current.points.length < 2) {
      current.node.remove();
      state.current = null;
      return;
    }
    const { anchor, points } = anchorize(current.startEl, current.points, current.caret);
    state.strokes.push({
      id: current.id,
      tool: current.tool,
      color: current.color,
      width: current.width,
      opacity: current.opacity,
      anchor,
      points,
      volatile: Boolean(anchor && anchor.panel === VOLATILE_PANEL),
      node: current.node,
      abs: current.points
    });
    state.undone = [];
    state.current = null;
    persist();
  };
  document.addEventListener('pointerup', finish, { capture: true, passive: false });
  document.addEventListener('pointercancel', finish, { capture: true, passive: false });
  /* Stylus touches never scroll the page (the pen writes); finger touches are left alone so they can scroll */
  ['touchstart', 'touchmove'].forEach((type) => document.addEventListener(type, (event) => {
    if (state.mode !== 'writing' || isToolbarEvent(event)) return;
    const pen = Array.from(event.changedTouches || []).some((t) => t.touchType === 'stylus');
    if ((pen || penActive()) && event.cancelable) event.preventDefault();
  }, { capture: true, passive: false }));
  /* Safety net: if a browser still starts scrolling while the pen is down, put the page back */
  window.addEventListener('scroll', () => {
    if (state.lock && (window.scrollX !== state.lock.x || window.scrollY !== state.lock.y)) {
      window.scrollTo(state.lock.x, state.lock.y);
    }
  }, { passive: true });

  /* ---------- stylus mode: the finger scrolls by hand, the pen only writes ----------
     Native touch scrolling is off in writing mode (touch-action: none), so the pen can never scroll.
     Finger drags are turned into scrolling here (page, or a table / tab bar that scrolls sideways). */
  const fingerOn = () => state.mode === 'writing' && state.inputMode === 'stylus';
  const finger = { id: null, sx: 0, sy: 0, x: 0, y: 0, t: 0, vx: 0, vy: 0, moved: false, hEl: null, vEl: null, raf: 0, block: 0 };
  const canScroll = (node, axis) => {
    const cs = getComputedStyle(node);
    const ov = axis === 'x' ? cs.overflowX : cs.overflowY;
    return /(auto|scroll)/.test(ov) && (axis === 'x' ? node.scrollWidth > node.clientWidth + 1 : node.scrollHeight > node.clientHeight + 1);
  };
  const scrollerFor = (start, axis) => {
    for (let n = start instanceof Element ? start : null; n && n !== document.body && n !== root; n = n.parentElement) {
      if (canScroll(n, axis)) return n;
    }
    return axis === 'y' ? window : null;
  };
  const moveBy = (dx, dy) => {
    if (dx && finger.hEl) finger.hEl.scrollLeft += dx;
    if (dy) (finger.vEl === window ? window.scrollBy(0, dy) : finger.vEl.scrollTop += dy);
  };
  const stopMomentum = () => { cancelAnimationFrame(finger.raf); finger.raf = 0; };
  /* Palm rejection: while the pen is writing (or has just written / is hovering), every touch is ignored */
  let lastPen = 0;
  const penActive = () => Boolean(state.current) || state.erasing !== null || performance.now() - lastPen < 60;
  const cancelFinger = () => {
    stopMomentum();
    if (finger.id !== null) { finger.id = null; finger.block = performance.now() + 350; }
  };
  ['pointerdown', 'pointermove', 'pointerup'].forEach((type) =>
    document.addEventListener(type, (event) => {
      if (event.pointerType !== 'pen') return;
      if (type === 'pointermove' && !(event.buttons & 1)) return;   // hovering above the screen does not count
      lastPen = performance.now();
      if (finger.id !== null) cancelFinger();                  // pen touched down: whatever the hand was doing is a palm
    }, true));
  document.addEventListener('pointerdown', (event) => {
    if (!fingerOn() || event.pointerType !== 'touch' || isToolbarEvent(event) || finger.id !== null) return;
    if (penActive() || event.width > 60 || event.height > 60) return;
    stopMomentum();
    Object.assign(finger, { id: event.pointerId, sx: event.clientX, sy: event.clientY, x: event.clientX, y: event.clientY,
      t: performance.now(), vx: 0, vy: 0, moved: false,
      hEl: scrollerFor(event.target, 'x'), vEl: scrollerFor(event.target, 'y') });
  }, true);
  document.addEventListener('pointermove', (event) => {
    if (event.pointerId !== finger.id || !fingerOn()) return;
    if (penActive()) { cancelFinger(); return; }
    if (!finger.moved && Math.hypot(event.clientX - finger.sx, event.clientY - finger.sy) < 8) return;
    finger.moved = true;
    const now = performance.now();
    const dx = finger.x - event.clientX, dy = finger.y - event.clientY;
    const dt = Math.max(now - finger.t, 1);
    finger.vx = 0.8 * finger.vx + 0.2 * (dx / dt);
    finger.vy = 0.8 * finger.vy + 0.2 * (dy / dt);
    finger.x = event.clientX; finger.y = event.clientY; finger.t = now;
    moveBy(dx, dy);
    event.preventDefault();
  }, { capture: true, passive: false });
  const endFinger = (event) => {
    if (event.pointerId !== finger.id) return;
    finger.id = null;
    if (!finger.moved) return;
    finger.block = performance.now() + 350;            // a drag must not count as a tap on whatever is underneath
    let last = performance.now();
    let { vx, vy } = finger;
    if (performance.now() - finger.t > 80) return;     // finger rested before lifting: no fling
    const step = (now) => {
      const dt = now - last; last = now;
      vx *= Math.pow(0.995, dt); vy *= Math.pow(0.995, dt);
      moveBy(vx * dt, vy * dt);
      if (Math.abs(vx) > 0.02 || Math.abs(vy) > 0.02) finger.raf = requestAnimationFrame(step);
    };
    finger.raf = requestAnimationFrame(step);
  };
  document.addEventListener('pointerup', endFinger, true);
  document.addEventListener('pointercancel', endFinger, true);

  /* In stylus mode the pen must not "click" buttons or tabs it writes over, and a finger drag is not a tap */
  document.addEventListener('click', (event) => {
    if (fingerOn() && performance.now() < finger.block && !isToolbarEvent(event)) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (state.mode === 'writing' && state.inputMode === 'stylus' && event.pointerType === 'pen' && !isToolbarEvent(event)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
  document.addEventListener('contextmenu', (event) => {
    if (state.mode === 'writing' && !isToolbarEvent(event)) event.preventDefault();
  }, { capture: true });
  document.addEventListener('selectstart', (event) => {
    if (state.mode === 'writing' && !isToolbarEvent(event)) event.preventDefault();
  }, { capture: true });

  function eraseAt(point) {
    let best = null;
    let distance = 22;
    for (const stroke of state.strokes) {
      if (!stroke.abs) continue;                      // hidden (other tab): cannot be erased from here
      for (const strokePoint of stroke.abs) {
        const currentDistance = Math.hypot(strokePoint.x - point.x, strokePoint.y - point.y);
        if (currentDistance < distance) {
          best = stroke;
          distance = currentDistance;
        }
      }
    }
    if (best) {
      state.strokes = state.strokes.filter((stroke) => stroke !== best);
      state.undone.push(best);
      render();
      persist();
    }
  }
  function undo() {
    const stroke = state.strokes.pop();
    if (stroke) {
      state.undone.push(stroke);
      render();
      persist();
    }
  }
  function redo() {
    const stroke = state.undone.pop();
    if (stroke) {
      state.strokes.push(stroke);
      render();
      persist();
    }
  }

  /* ---------- saving ---------- */
  function openDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('IndexedDB unavailable'));
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(STORE);
      request.onsuccess = () => {
        state.db = request.result;
        resolve(state.db);
      };
      request.onerror = () => reject(request.error);
    });
  }
  function readSaved() {
    return new Promise((resolve) => {
      if (!state.db) return resolve(null);
      const request = state.db.transaction(STORE, 'readonly').objectStore(STORE).get(storageKey);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => resolve(null);
    });
  }
  const serializable = () => state.strokes
    .filter((stroke) => !stroke.volatile)
    .map(({ node, abs, ...stroke }) => stroke);
  function saveNow() {
    clearTimeout(state.saveTimer);
    state.saveTimer = 0;
    const data = {
      pageId,
      version: 4,
      updatedAt: new Date().toISOString(),
      strokes: serializable()
    };
    try {
      if (state.db) {
        const transaction = state.db.transaction(STORE, 'readwrite');
        transaction.objectStore(STORE).put(data, storageKey);
        transaction.onerror = () => toast('Could not save annotations locally');
      } else {
        localStorage.setItem(`${DB_NAME}:${storageKey}`, JSON.stringify(data));
      }
    } catch (_) {
      console.warn('Annotation save failed');
      toast('Could not save annotations locally');
    }
  }
  function persist() {
    clearTimeout(state.saveTimer);
    state.saveTimer = setTimeout(saveNow, 1200);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && state.saveTimer) saveNow(); });
  window.addEventListener('pagehide', () => { if (state.saveTimer) saveNow(); });
  const valid = (stroke) => stroke && Array.isArray(stroke.points) && stroke.points.length &&
    (stroke.anchor === null || (stroke.anchor && typeof stroke.anchor.panel === 'string' && Array.isArray(stroke.anchor.path)));
  async function restore() {
    try {
      await openDB();
      const data = await readSaved();
      if (data?.strokes) state.strokes = data.strokes.filter(valid);
    } catch (_) {
      try {
        const data = JSON.parse(localStorage.getItem(`${DB_NAME}:${storageKey}`) || 'null');
        if (data?.strokes) state.strokes = data.strokes.filter(valid);
      } catch (_) {}
    }
    render();
  }

  /* ---------- toolbar dragging ---------- */
  let dragState = null;
  drag.addEventListener('pointerdown', (event) => {
    dragState = {
      x: event.clientX,
      y: event.clientY,
      left: toolbar.offsetLeft,
      top: toolbar.offsetTop
    };
    drag.setPointerCapture(event.pointerId);
  });
  drag.addEventListener('pointermove', (event) => {
    if (!dragState) return;
    toolbar.style.left = `${Math.max(8, dragState.left + event.clientX - dragState.x)}px`;
    toolbar.style.top = `${Math.max(8, dragState.top + event.clientY - dragState.y)}px`;
    toolbar.style.right = 'auto';
    toolbar.style.bottom = 'auto';
  });
  drag.addEventListener('pointerup', () => { dragState = null; });
  drag.addEventListener('pointercancel', () => { dragState = null; });

  /* ---------- keep strokes glued to their content ---------- */
  let raf = 0;
  const schedule = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; layout(); });
  };
  window.addEventListener('resize', schedule);
  window.addEventListener('orientationchange', () => { schedule(); setTimeout(schedule, 300); });
  window.addEventListener('load', schedule);
  window.addEventListener('pageshow', schedule);
  document.addEventListener('load', schedule, true);
  document.addEventListener('animationend', schedule, true);    // pop-in animations scale the boxes while they run
  document.addEventListener('transitionend', schedule, true);          // images finishing loading shift the layout
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(document.body);
  new MutationObserver((mutations) => {
    const relevant = mutations.some((m) =>
      !(m.target.closest && m.target.closest('.annotation-toolbar, .annotation-toast')));
    if (relevant) { schedule(); clearTimeout(state.lateTimer); state.lateTimer = setTimeout(schedule, 500); }                                  // tab switch, solution shown/hidden, math typeset...
  }).observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['hidden', 'class', 'style']
  });

  /* The exam is regenerated randomly: drop its (unsaved) notes when a new one is built */
  document.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('#exam-btn')) {
      state.strokes = state.strokes.filter((stroke) => !stroke.volatile);
      state.undone = state.undone.filter((stroke) => !stroke.volatile);
      render();
    }
  });

  window.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === 'z' &&
      !(event.target instanceof Element && event.target.closest('input, textarea'))) {
      event.preventDefault();
      event.shiftKey ? redo() : undo();
    }
    if (event.key === 'Escape' && state.mode === 'writing') setMode('reading');
  });

  refreshToolbar();
  restore();
  window.StudyAnnotations = {
    pageId,
    setMode,
    setTool,
    clear: () => {
      state.strokes = [];
      state.undone = [];
      render();
      persist();
    }
  };
})();