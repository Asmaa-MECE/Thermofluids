/* English, responsive global annotation engine */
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
    saveTimer: 0,
    resizeTimer: 0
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
  root.append(svg);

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
    updateStatus();
  }

  function docPoint(event) {
    const matrix = svg.getScreenCTM();
    if (!matrix) {
      const rect = svg.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const localPoint = point.matrixTransform(matrix.inverse());
    return { x: localPoint.x, y: localPoint.y };
  }
  function pressure(event) {
    return Number.isFinite(event.pressure) && event.pressure > 0
      ? Math.max(0.2, Math.min(1, event.pressure))
      : 0.75;
  }
  function pathD(points) {
    if (!points.length) return '';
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
  function addPath(stroke) {
    const path = sv('path', {
      d: pathD(stroke.points),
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
    state.strokes.forEach(addPath);
    updateViewBox();
  }
  function updateViewBox() {
    svg.style.height = '0px';
    const widthValue = Math.max(root.clientWidth, window.innerWidth);
    const heightValue = Math.max(root.scrollHeight, document.body.scrollHeight, window.innerHeight);
    svg.setAttribute('viewBox', `0 0 ${widthValue} ${heightValue}`);
    svg.style.width = `${widthValue}px`;
    svg.style.height = `${heightValue}px`;
  }

  const inputAllowed = (event) => state.inputMode === 'all' || event.pointerType === 'pen';
  const isToolbarEvent = (event) =>
    event.target instanceof Element && Boolean(event.target.closest('.annotation-toolbar'));
  const newId = () =>
    crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const startStroke = (event) => {
    if (state.mode !== 'writing' || !inputAllowed(event) || isToolbarEvent(event)) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (state.current || state.erasing !== null) return;
    event.preventDefault();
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
      points: [{ ...point, pressure: pressure(event) }],
      sectionId: event.target.closest?.('[id]')?.id || null
    };
    addPath(state.current);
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
    const { node, ...saved } = current;
    state.strokes.push(saved);
    state.undone = [];
    state.current = null;
    node.setAttribute('d', pathD(saved.points));
    saved.node = undefined;
    state.strokes[state.strokes.length - 1].node = node;
    persist();
  };
  document.addEventListener('pointerup', finish, { capture: true, passive: false });
  document.addEventListener('pointercancel', finish, { capture: true, passive: false });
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
      for (const strokePoint of stroke.points) {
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
      const request = state.db.transaction(STORE, 'readonly').objectStore(STORE).get(pageId);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => resolve(null);
    });
  }
  function persist() {
    clearTimeout(state.saveTimer);
    state.saveTimer = setTimeout(() => {
      const data = {
        pageId,
        updatedAt: new Date().toISOString(),
        strokes: state.strokes.map(({ node, ...stroke }) => stroke)
      };
      try {
        if (state.db) {
          const transaction = state.db.transaction(STORE, 'readwrite');
          transaction.objectStore(STORE).put(data, pageId);
          transaction.onerror = () => toast('Could not save annotations locally');
        } else {
          localStorage.setItem(`${DB_NAME}:${pageId}`, JSON.stringify(data));
        }
      } catch (_) {
        console.warn('Annotation save failed');
        toast('Could not save annotations locally');
      }
    }, 80);
  }
  async function restore() {
    try {
      await openDB();
      const data = await readSaved();
      if (data?.strokes) state.strokes = data.strokes;
    } catch (_) {
      try {
        const data = JSON.parse(localStorage.getItem(`${DB_NAME}:${pageId}`) || 'null');
        if (data?.strokes) state.strokes = data.strokes;
      } catch (_) {}
    }
    render();
  }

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

  window.addEventListener('resize', () => {
    clearTimeout(state.resizeTimer);
    state.resizeTimer = setTimeout(() => {
      updateViewBox();
      render();
    }, 120);
  });
  new MutationObserver((mutations) => {
    if (mutations.every((mutation) =>
      svg.contains(mutation.target) ||
      mutation.target === svg ||
      mutation.target.classList?.contains('annotation-toast'))) return;
    clearTimeout(state.resizeTimer);
    state.resizeTimer = setTimeout(updateViewBox, 120);
  }).observe(document.body, { subtree: true, childList: true });
  window.addEventListener('load', updateViewBox);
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
