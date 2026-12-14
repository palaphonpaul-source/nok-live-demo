/* Demo-only helper: lets the owner try changes on the demo page.
   Everything is saved in THIS browser only (localStorage). Nothing is sent anywhere.
   Tools: Edit text, Sticky note, Remove (red X), My list (copy / download / clear). */
(function () {
  /* วาง Database URL ของ Firebase ระหว่างเครื่องหมาย ' ' เช่น 'https://xxxx.firebasedatabase.app' */
  var SYNC_URL = 'https://dwdasdwasd-default-rtdb.asia-southeast1.firebasedatabase.app';
  var script = document.currentScript, base = new URL('.', script.src).pathname, KEY = 'nok-demo-feedback-v1';
  var rel = location.pathname.slice(base.length).replace(/index\.html$/, '');
  var NAMES = { '': 'Hostel home', 'rooms/': 'Hostel rooms', 'privacy/': 'Privacy', 'terms/': 'Terms', 'taoscooter/': 'Tao Scooters home', 'taoscooter/faq/': 'Tao Scooters: rental info', 'taoscooter/safety/': 'Tao Scooters: ride safe', 'admin/': 'Admin preview' };
  var PAGE = NAMES[rel] || rel || 'Page';
  var S; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.edits = S.edits || []; S.notes = S.notes || []; S.xs = S.xs || []; S.draw = S.draw || [];
  var DESKTOP = window.matchMedia('(hover: hover) and (pointer: fine)').matches, DRAW = { arrow: 1, pen: 1 };
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} count(); queue(); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var IGNORE = '#dt,#dt-panel,#dt-hint,.dt-note,#demo-bar,#consent';
  var path = function (el) { var a = []; for (; el && el !== document.body; el = el.parentElement) a.unshift(el.tagName.toLowerCase() + ':nth-child(' + (Array.prototype.indexOf.call(el.parentElement.children, el) + 1) + ')'); return a.join('>'); };
  var find = function (p) { try { return document.body.querySelector(':scope>' + p); } catch (e) { return null; } };
  var clip = function (t, n) { t = (t || '').replace(/\s+/g, ' ').trim(); return t.length > (n || 60) ? t.slice(0, n || 60) + '…' : t; };
  var where = function (el) { var s = el && el.closest('section,footer,article,details'); var h = s && s.querySelector('h1,h2,h3,summary'); return h && h !== el ? clip(h.textContent, 40) : ''; };
  var EDITABLE = 'h1,h2,h3,h4,p,li,summary,figcaption,a.btn,a.go,small,span.eyebrow';
  var REMOVABLE = 'article,details,li,section,footer,.cards>div';
  var editable = function (el) { return el.matches(EDITABLE) && !el.closest(IGNORE) && !el.children.length && el.textContent.trim(); };

  /* ---------- look ---------- */
  var st = document.createElement('style');
  st.textContent = '#demo-bar a[href$="admin/"]{display:none}#dt{position:fixed;right:8px;top:50%;transform:translateY(-50%);z-index:130;display:flex;flex-direction:column;gap:8px;font:600 11px/1.2 system-ui,sans-serif}' +
    '#dt button{width:66px;padding:8px 4px;border:2px solid #111;background:#fff;color:#111;box-shadow:3px 3px 0 #111;cursor:pointer;font:inherit;position:relative}#dt button b{display:block;font-size:20px;line-height:1.1}#dt button.on{background:#ffd400}#dt button i{position:absolute;top:-8px;right:-8px;min-width:20px;padding:1px 4px;border-radius:99px;background:#d00;color:#fff;font-style:normal;font-size:11px}' +
    '#dt-hint{position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:140;background:#111;color:#ffd400;padding:8px 16px;border-radius:99px;font:600 14px system-ui,sans-serif;max-width:92vw;text-align:center}' +
    'body.dt-edit [data-dt-ce]{outline:2px dashed #1a73e8;outline-offset:2px;cursor:text}body.dt-x :is(' + REMOVABLE + '):hover{outline:3px dashed #d00;outline-offset:-3px;cursor:crosshair}body.dt-note{cursor:copy}' +
    '[data-dt-x]{position:relative!important;outline:3px dashed #d00;outline-offset:-3px}[data-dt-x]::after{content:"";position:absolute;inset:0;z-index:20;pointer-events:none;background:linear-gradient(to top right,transparent calc(50% - 2px),#d00 calc(50% - 2px) calc(50% + 2px),transparent calc(50% + 2px)),linear-gradient(to top left,transparent calc(50% - 2px),#d00 calc(50% - 2px) calc(50% + 2px),transparent calc(50% + 2px)),rgba(255,255,255,.6)}' +
    '.dt-note{position:absolute;z-index:120;width:190px;background:#fff59d;border:1px solid #c9b800;box-shadow:3px 4px 10px rgba(0,0,0,.35);font:15px/1.4 system-ui,sans-serif;color:#222}.dt-nh{display:flex;justify-content:space-between;align-items:center;padding:3px 8px;background:#ffe94d;cursor:move;font-size:11px;font-weight:700;touch-action:none}.dt-nh button{border:0;background:none;font-size:16px;cursor:pointer;color:#222}.dt-note textarea{display:block;width:100%;box-sizing:border-box;min-height:90px;border:0;background:transparent;padding:8px;font:inherit;resize:vertical}' +
    '#dt-panel{position:fixed;inset:0;z-index:150;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:14px}#dt-panel[hidden]{display:none}#dt-panel>div{background:#fff;color:#222;width:min(680px,100%);max-height:88vh;overflow:auto;padding:18px 20px;border:2px solid #111;box-shadow:6px 6px 0 #111;font:15px/1.5 system-ui,sans-serif}' +
    '#dt-panel h2{margin:0 0 4px;font-size:20px}#dt-panel ul{margin:6px 0 14px;padding-left:18px}#dt-panel li{margin:6px 0}#dt-panel li button{border:0;background:none;color:#d00;cursor:pointer;font-weight:700}#dt-panel .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}#dt-panel .row button,#dt-panel .row a{padding:9px 14px;border:2px solid #111;background:#fff;color:#111;font:600 14px system-ui,sans-serif;cursor:pointer;text-decoration:none}#dt-panel .row .go{background:#ffd400}';
  document.head.appendChild(st);

  /* ---------- toolbar ---------- */
  var bar = document.createElement('div'); bar.id = 'dt';
  bar.innerHTML = (DESKTOP ? '<button data-m="arrow" title="Drag to point at something"><b>➜</b>Arrow<br>ลูกศร</button><button data-m="pen" title="Drag to draw"><b>〰</b>Draw<br>วาด</button><button data-m="undo" title="Undo last drawing"><b>↶</b>Undo<br>ย้อนกลับ</button>' : '') + '<button data-m="edit" title="Click any text and type"><b>✎</b>Edit text<br>แก้ข้อความ</button><button data-m="note" title="Click where you want a sticky note"><b>📝</b>Sticky note<br>โน้ต</button><button data-m="x" title="Click a section or item you do not want"><b>✗</b>Remove<br>ไม่เอา</button><button data-m="list"><b>📋</b>My list<br>รายการ<i>0</i></button>';
  document.body.appendChild(bar);
  var hint = document.createElement('div'); hint.id = 'dt-hint'; hint.hidden = true; document.body.appendChild(hint);
  var HINTS = { arrow: 'Drag to draw an arrow. Esc to stop. · ลากเพื่อชี้', pen: 'Drag to draw. Esc to stop. · กดค้างแล้วลากเพื่อวาด', edit: 'Click any text and type. Click "Edit text" again to stop. · คลิกข้อความแล้วพิมพ์ได้เลย', note: 'Click where you want the sticky note. · คลิกตรงที่อยากแปะโน้ต', x: 'Click what you do NOT want (red X). Click again to undo. · คลิกส่วนที่ไม่เอา' };
  var mode = null;
  var count = function () { var n = S.edits.length + S.notes.length + S.xs.length + (S.draw || []).length; $('#dt [data-m=list] i').textContent = n; $('#dt [data-m=list] i').hidden = !n; };
  function setMode(m) {
    mode = mode === m ? null : m;
    document.body.classList.toggle('dt-edit', mode === 'edit'); document.body.classList.toggle('dt-x', mode === 'x'); document.body.classList.toggle('dt-note', mode === 'note');
    document.body.classList.toggle('dt-draw', !!DRAW[mode]);
    Array.prototype.forEach.call(document.querySelectorAll('[data-dt-ce]'), function (e) { e.removeAttribute('contenteditable'); e.removeAttribute('data-dt-ce'); });
    if (mode === 'edit') Array.prototype.forEach.call(document.querySelectorAll(EDITABLE), function (e) { if (editable(e)) { if (e.dataset.dtOrig === undefined) e.dataset.dtOrig = e.textContent; e.setAttribute('contenteditable', 'true'); e.setAttribute('data-dt-ce', ''); } });
    Array.prototype.forEach.call(bar.querySelectorAll('button[data-m]'), function (b) { b.classList.toggle('on', b.dataset.m === mode); });
    hint.hidden = !mode; hint.textContent = HINTS[mode] || '';
  }
  bar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.m === 'undo') { for (var k = S.draw.length - 1; k >= 0; k--) if (S.draw[k].page === PAGE) { S.draw.splice(k, 1); save(); render(); break; } return; } if (b.dataset.m === 'list') { setMode(null); openPanel(); } else setMode(b.dataset.m); });

  /* ---------- clicks while a tool is on ---------- */
  document.addEventListener('click', function (e) {
    if (!mode || e.target.closest(IGNORE)) return;
    if (mode === 'edit') { if (e.target.closest('a,button,summary,label')) e.preventDefault(); e.stopPropagation(); return; }
    e.preventDefault(); e.stopPropagation();
    if (mode === 'note') { addNote(e.pageX, e.pageY, where(document.elementFromPoint(e.clientX, e.clientY)), true); setMode(null); }
    if (mode === 'x') toggleX(e.target.closest(REMOVABLE));
  }, true);

  /* ---------- edit text ---------- */
  document.addEventListener('input', function (e) {
    var el = e.target; if (!el.hasAttribute || !el.hasAttribute('data-dt-ce')) return;
    var p = path(el), i = S.edits.findIndex(function (x) { return x.page === PAGE && x.path === p; }), before = el.dataset.dtOrig, after = el.textContent;
    if (after === before) { if (i > -1) S.edits.splice(i, 1); } else if (i > -1) S.edits[i].after = after; else S.edits.push({ page: PAGE, path: p, label: where(el), before: before, after: after });
    save();
  });
  document.addEventListener('keydown', function (e) {
    var el = e.target; if (!el.hasAttribute || !el.hasAttribute('data-dt-ce')) return;
    if (e.key === 'Enter') { e.preventDefault(); el.blur(); }
    if (e.key === ' ' && el.tagName === 'SUMMARY') { e.preventDefault(); document.execCommand('insertText', false, ' '); }   // keep spaces from toggling the FAQ
  });

  /* ---------- red X ---------- */
  function toggleX(el) {
    if (!el || el.closest(IGNORE) || el.matches('.top,header')) return;
    var p = path(el), i = S.xs.findIndex(function (x) { return x.page === PAGE && x.path === p; });
    if (i > -1) { S.xs.splice(i, 1); el.removeAttribute('data-dt-x'); } else { S.xs.push({ page: PAGE, path: p, label: clip((el.querySelector('h1,h2,h3,summary') || el).textContent, 60), where: where(el.parentElement) }); el.setAttribute('data-dt-x', ''); }
    save();
  }

  /* ---------- sticky notes ---------- */
  function drawNote(n) {
    var w = document.documentElement.clientWidth, d = document.createElement('div'); d.className = 'dt-note';
    d.style.left = Math.max(0, Math.min(n.x * w, w - 196)) + 'px'; d.style.top = n.y + 'px';
    d.innerHTML = '<div class="dt-nh"><span>Note · โน้ต</span><button title="Delete">✕</button></div><textarea placeholder="Write what you want here… เขียนสิ่งที่อยากได้"></textarea>';
    var ta = d.querySelector('textarea'); ta.value = n.text || '';
    ta.addEventListener('input', function () { n.text = ta.value; save(); });
    d.querySelector('button').onclick = function () { S.notes.splice(S.notes.indexOf(n), 1); d.remove(); save(); };
    var h = d.querySelector('.dt-nh'); h.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return; var sx = e.pageX, sy = e.pageY, ox = parseFloat(d.style.left), oy = parseFloat(d.style.top); h.setPointerCapture(e.pointerId);
      var mv = function (m) { d.style.left = ox + m.pageX - sx + 'px'; d.style.top = oy + m.pageY - sy + 'px'; };
      var up = function () { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); n.x = parseFloat(d.style.left) / document.documentElement.clientWidth; n.y = parseFloat(d.style.top); save(); };
      h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up);
    });
    document.body.appendChild(d); return ta;
  }
  function addNote(px, py, ctx, focus) { var n = { page: PAGE, x: px / document.documentElement.clientWidth, y: py, where: ctx, text: '' }; S.notes.push(n); save(); var ta = drawNote(n); if (focus) ta.focus(); }

  /* ---------- my list ---------- */
  var panel = document.createElement('div'); panel.id = 'dt-panel'; panel.hidden = true; document.body.appendChild(panel);
  function lines() {
    var out = [], pages = {};
    S.edits.forEach(function (x) { (pages[x.page] = pages[x.page] || []).push('CHANGE TEXT' + (x.label ? ' (near "' + x.label + '")' : '') + ': "' + clip(x.before, 80) + '"  ->  "' + clip(x.after, 120) + '"'); });
    S.xs.forEach(function (x) { (pages[x.page] = pages[x.page] || []).push('REMOVE (X): ' + x.label + (x.where ? '  [in "' + x.where + '"]' : '')); });
    S.notes.forEach(function (x) { (pages[x.page] = pages[x.page] || []).push('NOTE' + (x.where ? ' (near "' + x.where + '")' : '') + ': ' + (x.text || '(empty)')); });
    (S.draw || []).forEach(function (x) { (pages[x.page] = pages[x.page] || []).push((x.type === 'arrow' ? 'ARROW' : 'DRAWING') + (x.where ? ' (near "' + x.where + '")' : '') + ': see it on a computer'); });
    Object.keys(pages).forEach(function (p) { out.push('== ' + p + ' =='); pages[p].forEach(function (l) { out.push('- ' + l); }); out.push(''); });
    return out.join('\n').trim();
  }
  function openPanel() {
    var t = lines(), esc = function (s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
    var items = [].concat(S.edits.map(function (x, i) { return ['edits', i, x.page + ' · changed text: ' + clip(x.after, 60)]; }), S.xs.map(function (x, i) { return ['xs', i, x.page + ' · remove: ' + x.label]; }), S.notes.map(function (x, i) { return ['notes', i, x.page + ' · note: ' + clip(x.text || '(empty)', 60)]; }), (S.draw || []).map(function (x, i) { return ['draw', i, x.page + ' · ' + (x.type === 'arrow' ? 'arrow ลูกศร' : 'drawing ภาพวาด') + (x.where ? ' (' + x.where + ')' : '')]; }));
    panel.innerHTML = '<div><h2>My list · รายการของฉัน</h2><p>' + (SYNC_URL ? 'Shared live with everyone who opens this demo. · ทุกคนที่เปิดเว็บนี้เห็นร่วมกัน' : 'Saved only in this browser. · บันทึกในเครื่องนี้เท่านั้น') + '</p>' + (items.length ? '<ul>' + items.map(function (x) { return '<li>' + esc(x[2]) + ' <button data-k="' + x[0] + '" data-i="' + x[1] + '" title="Remove from list">✕</button></li>'; }).join('') + '</ul>' : '<p><b>Nothing yet.</b> Use ✎ Edit text, 📝 Sticky note or ✗ Remove first.</p>') +
      '<div class="row"><button class="go" data-a="copy">Copy all · ก๊อป</button><button data-a="dl">Download .txt</button>' + (t && t.length < 1500 ? '<a target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent('Nok website demo feedback\n\n' + t) + '">Send by WhatsApp</a>' : '') + '<button data-a="clear">Clear all</button><button data-a="close">Close · ปิด</button></div></div>';
    panel.hidden = false; panel.dataset.text = t;
  }
  panel.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (e.target === panel) { panel.hidden = true; return; } if (!b) return;
    if (b.dataset.k) { var it = S[b.dataset.k].splice(+b.dataset.i, 1)[0]; if (b.dataset.k === 'xs' && it.page === PAGE) { var el = find(it.path); if (el) el.removeAttribute('data-dt-x'); } save(); render(); openPanel(); return; }
    var a = b.dataset.a;
    if (a === 'close') panel.hidden = true;
    if (a === 'copy') { var t = panel.dataset.text; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Copied ✓'; }, function () { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); b.textContent = 'Copied ✓'; }); }
    if (a === 'dl') { var u = URL.createObjectURL(new Blob([panel.dataset.text || 'Nothing yet'], { type: 'text/plain' })), l = document.createElement('a'); l.href = u; l.download = 'nok-demo-feedback.txt'; l.click(); URL.revokeObjectURL(u); }
    if (a === 'clear' && confirm('Delete your whole list? ลบทั้งหมดใช่ไหม')) { S = { edits: [], notes: [], xs: [], draw: [] }; save(); location.reload(); }
  });

  /* ---------- arrows and drawing (computer only) ---------- */
  var render = function () {};
  if (DESKTOP) {
    var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), live = null;
    svg.setAttribute('style', 'position:absolute;left:0;top:0;z-index:110;pointer-events:none;overflow:hidden'); svg.setAttribute('width', 0); svg.setAttribute('height', 0);
    document.body.appendChild(svg);
    st.textContent += 'body.dt-draw{cursor:crosshair;user-select:none}body.dt-draw *{cursor:crosshair!important}#dt *{cursor:pointer!important}';
    var shape = function (type, pts) {   // pts are page pixels
      var d = 'M' + pts.map(function (q) { return q[0] + ' ' + q[1]; }).join('L');
      if (type === 'arrow') {
        var a = pts[0], b = pts[pts.length - 1], g = Math.atan2(b[1] - a[1], b[0] - a[0]);
        d += 'M' + (b[0] - 18 * Math.cos(g - .5)) + ' ' + (b[1] - 18 * Math.sin(g - .5)) + 'L' + b[0] + ' ' + b[1] + 'L' + (b[0] - 18 * Math.cos(g + .5)) + ' ' + (b[1] - 18 * Math.sin(g + .5));
      }
      var el = document.createElementNS(NS, 'path'); el.setAttribute('d', d); el.setAttribute('fill', 'none'); el.setAttribute('stroke', '#e00000'); el.setAttribute('stroke-width', '4'); el.setAttribute('stroke-linecap', 'round'); el.setAttribute('stroke-linejoin', 'round');
      svg.appendChild(el); return el;
    };
    var box = function (el) { var r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width || 1, h: r.height || 1 }; };
    render = function () {
      svg.textContent = ''; svg.setAttribute('width', 0); svg.setAttribute('height', 0);
      var W = document.documentElement.scrollWidth, H = document.documentElement.scrollHeight; svg.setAttribute('width', W); svg.setAttribute('height', H);
      (S.draw || []).forEach(function (x) {
        if (x.page !== PAGE) return; var el = x.path ? find(x.path) : document.body; if (!el) return; var r = box(el);
        shape(x.type, x.pts.map(function (q) { return [r.x + q[0] * r.w, r.y + q[1] * r.h]; }));
      });
    };
    document.addEventListener('pointerdown', function (e) {
      if (!DRAW[mode] || e.button !== 0 || e.target.closest(IGNORE)) return;
      e.preventDefault();
      var type = mode, anchor = e.target.closest('section,footer,header,main') || document.body, pts = [[e.pageX, e.pageY]];
      var mv = function (m) {
        var q = [m.pageX, m.pageY], z = pts[pts.length - 1];
        if (type === 'arrow') pts[1] = q; else if (Math.hypot(q[0] - z[0], q[1] - z[1]) > 4) pts.push(q); else return;
        if (live) live.remove(); live = shape(type, pts);
      };
      var up = function () {
        removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); live = null;
        var z = pts[pts.length - 1];
        if (pts.length > 1 && (type === 'pen' || Math.hypot(z[0] - pts[0][0], z[1] - pts[0][1]) > 10)) {
          var r = box(anchor);
          S.draw = S.draw || [];
          S.draw.push({ page: PAGE, type: type, path: anchor === document.body ? '' : path(anchor), where: where(anchor.querySelector('p') || anchor), pts: pts.map(function (q) { return [+((q[0] - r.x) / r.w).toFixed(4), +((q[1] - r.y) / r.h).toFixed(4)]; }) });
          save();
        }
        render();
      };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && DRAW[mode]) setMode(mode); });
    addEventListener('load', render); addEventListener('resize', render);
    if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(document.body);
    render();
  }

  /* ---------- restore saved work on this page ---------- */
  S.edits.forEach(function (x) { if (x.page !== PAGE) return; var el = find(x.path); if (el && !el.children.length) { el.dataset.dtOrig = x.before; el.textContent = x.after; } });
  S.xs.forEach(function (x) { if (x.page !== PAGE) return; var el = find(x.path); if (el) el.setAttribute('data-dt-x', ''); });
  S.notes.forEach(function (n) { if (n.page === PAGE) drawNote(n); });
  count();
  if (!localStorage.getItem('nok-demo-tip')) { try { localStorage.setItem('nok-demo-tip', '1'); } catch (e) {} hint.hidden = false; hint.textContent = 'Try the 4 buttons on the right → · ลองกดปุ่มทางขวา'; setTimeout(function () { if (!mode) hint.hidden = true; }, 6000); }
  /* ---------- live sync (Firebase Realtime Database, no library) ---------- */
  var timer = null, incoming = null, sent = [];
  function api() { return SYNC_URL.replace(/\/+$/, '') + '/nokdemo.json'; }
  function send() {
    clearTimeout(timer); timer = null; incoming = null;
    var t = JSON.stringify(S); sent.push(t); if (sent.length > 30) sent.shift();
    fetch(api(), { method: 'PUT', body: JSON.stringify(t), keepalive: true })
      .then(function (r) { if (!r.ok) throw 0; })
      .catch(function () { hint.hidden = false; hint.textContent = 'ซิงก์ไม่สำเร็จ · Sync failed'; });
  }
  function queue() { if (!SYNC_URL) return; clearTimeout(timer); timer = setTimeout(send, 400); }
  if (SYNC_URL && window.EventSource) {
    new EventSource(api()).addEventListener('put', function (e) {
      var v = JSON.parse(e.data).data;
      if (v === null) { if (S.edits.length + S.notes.length + S.xs.length) queue(); return; }
      if (sent.indexOf(v) === -1) incoming = v;
    });
    window.addEventListener('pagehide', function () { if (timer) send(); });
    setInterval(function () {   // wait until this person stops editing, then show the other person's changes
      var a = document.activeElement;
      if (incoming === null || timer || mode || !panel.hidden || (a && a.tagName === 'TEXTAREA')) return;
      var v = incoming; incoming = null;
      if (v === JSON.stringify(S)) return;
      try { localStorage.setItem(KEY, v); if (localStorage.getItem(KEY) === v) location.reload(); } catch (err) {}
    }, 1000);
  }
})();
