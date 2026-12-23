const $ = s => document.querySelector(s), h = (t, a = {}, ...k) => { const e = Object.assign(document.createElement(t), a); e.append(...k); return e; };
const PAGES = { 'Nok Guesthouse': [['/', 'Home'], ['/why', 'Why book with us'], ['/rooms', 'Rooms'], ['/location', 'Location & contact'], ['/before', 'Before you arrive'], ['/privacy', 'Privacy & Terms']],
  'Tao Scooters': [['/taoscooter', 'Home'], ['/taoscooter/lessons', 'Lessons'], ['/taoscooter/faq', 'Rental info'], ['/taoscooter/about', 'About us']] };
let page = '/', data, dirty = false;
const api = () => page.startsWith('/taoscooter') ? '/admin/api/scooter' : '/admin/api/data';
const frame = $('#view'), panel = $('#fields'), status = m => $('#status').textContent = m;
const changed = () => { dirty = true; status('Not saved yet'); $('#save').disabled = false; };
function find(v, o = data, skip = 'textEdits') {   // where is this text stored?
  for (const k in o) {
    const x = o[k]; if (k === skip) continue;
    if (typeof x === 'string') {
      if (x.trim() === v) return { get: () => o[k], set: n => o[k] = n };
      const L = x.split('\n'), i = L.findIndex(l => l.trim() === v);
      if (L.length > 1 && i >= 0) return { set: n => { L[i] = n.replace(/\n/g, ' '); o[k] = L.join('\n'); } };
    } else if (x && typeof x === 'object') { const r = find(v, x); if (r) return r; }
  }
}
function override(shown, scope) {   // text written into the code: keep a replacement
  const map = ((data.textEdits ||= {})[scope] ||= {});
  const orig = Object.keys(map).find(k => map[k] === shown) || shown;
  return { set: n => { if (n === orig) delete map[orig]; else map[orig] = n; } };
}
function build() {
  const doc = frame.contentDocument; panel.replaceChildren();
  doc.head.append(h('style', { textContent: '*{cursor:pointer}.ed-on{outline:3px solid #e8a317!important;outline-offset:2px}' }));
  const blocks = [...doc.querySelectorAll('header.top,.bar,section,footer')].filter((b, _, all) => !all.some(o => o !== b && o.contains(b)));
  blocks.forEach((block, n) => {
    const shared = block.matches('header,.bar,footer'), scope = shared ? '*' : page, box = h('details'), seen = new Map();
    const title = block.matches('footer') ? 'Footer' : shared ? 'Menu' : (block.querySelector('h1,h2,h3')?.textContent.trim() || 'Section ' + (n + 1));
    box.append(h('summary', {}, title));
    box.ontoggle = () => box.open && block.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const add = (el, label, input) => {
      const row = h('label', {}, label, input); box.append(row);
      const show = () => { box.open = true; setTimeout(() => { input.focus(); row.scrollIntoView({ block: 'center' }); }); };
      (el.edits ||= []).push(show);
      input.onfocus = () => { doc.querySelectorAll('.ed-on').forEach(x => x.classList.remove('ed-on')); el.classList.add('ed-on'); el.scrollIntoView({ block: 'center' }); };
    };
    const walk = doc.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    for (let t; (t = walk.nextNode());) {
      const v = t.data.trim(), el = t.parentElement;
      if (!/[\p{L}\p{N}]/u.test(v) || el.closest('script,style,svg,noscript')) continue;
      if (seen.has(v)) { seen.get(v).push(t); continue; }
      const nodes = [t]; seen.set(v, nodes);
      const target = find(v) || override(v, scope);
      const input = h('textarea', { value: v, rows: Math.ceil(v.length / 38) || 1 });
      input.oninput = () => { target.set(input.value); nodes.forEach(x => x.data = input.value); changed(); };
      add(el, el.closest('a,button') ? 'Button or link text' : /^H\d$/.test(el.tagName) ? 'Heading' : 'Text', input);
    }
    block.querySelectorAll('img[src]').forEach(img => {
      const target = find(img.getAttribute('src').replace(/^(?!https?:|blob:)(\.\.?\/)*/, '/')); if (!target) return;
      const file = h('input', { type: 'file', accept: 'image/*' });
      file.onchange = async () => {
        const u = await upload(file.files[0]); if (u) { target.set(u); img.src = u; changed(); status('Photo added. Press Save changes.'); }
      };
      add(img, 'Photo: ' + (img.alt || 'no description'), file);
    });
    block.querySelectorAll('a[href]').forEach(a => {
      const target = a.getAttribute('href').length > 1 && find(a.getAttribute('href')); if (!target?.get) return;
      const input = h('input', { value: target.get() });
      input.oninput = () => { target.set(input.value); changed(); };
      add(a, 'Link for “' + a.textContent.trim().slice(0, 30) + '”', input);
    });
    block.box = box; box.block = block; panel.append(box);
  });
  lists();
  settings();
  blocks.forEach(b => { if (b.box.children.length < 2) b.box.remove(); });
  doc.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    for (let el = e.target; el; el = el.parentElement) if (el.edits) return el.edits[0]();
  }, true);
}
async function open(p) {
  if (dirty && !$('#leave').dataset.ok) { $('#leave').hidden = false; $('#leave').onclick = () => { dirty = false; $('#leave').hidden = true; open(p); }; return; }
  $('#leave').hidden = true; page = p; dirty = false; $('#save').disabled = true;
  const r = await fetch(api()); if (r.status === 401) return ($('#login').hidden = false);
  data = await r.json(); $('#login').hidden = true; status('');
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.p === p));
  frame.onload = build; frame.src = '..' + (p === '/' ? '/' : p + '/');
}
for (const [site, list] of Object.entries(PAGES)) $('nav').append(h('b', {}, site), ...list.map(([p, name]) => { const b = h('button', { textContent: name, onclick: () => open(p) }); b.dataset.p = p; return b; }));
$('#save').onclick = async () => {
  const r = await fetch(api(), { method: 'PUT', body: JSON.stringify(data) });
  if (r.status === 401) return ($('#login').hidden = false);
  if (!r.ok) return status('Could not save: ' + (await r.json()).error);
  dirty = false; $('#save').disabled = true; status('Preview only: nothing was saved to the real website.');
};
$('#size').onclick = e => { const on = document.body.classList.toggle('phone'); e.target.textContent = on ? 'Computer view' : 'Phone view'; };
$('#go').onclick = async () => { const r = await fetch('/admin/login', { method: 'POST', body: JSON.stringify({ password: $('#pw').value }) }); if (r.ok) { $('#login').hidden = true; if (!dirty) open(page); } else $('#msg').textContent = (await r.json()).error; };
window.onbeforeunload = () => dirty || undefined;
open('/');

// Add, remove and reorder
const LISTS = { '/': 'rooms reasons activities perks direct bestfor reviews gallery', '/why': 'reasons direct', '/rooms': 'rooms amenities', '/location': 'places', '/before': 'details services',
  '/taoscooter': 'steps scooters why included extras reviews faq gallery', '/taoscooter/faq': 'included extras faq', '/taoscooter/about': 'gallery' };
const SAMPLES = { steps: { t: '', d: '', hide: false }, reviews: { name: '', source: '', detail: '', score: '', text: '', hide: false }, faq: { q: '', a: '' },
  scooters: { name: '', image: '', line1: '', line2: '', specs: '', bestFor: '', hide: false }, included: { icon: '', name: '', note: '' }, extras: { icon: '', name: '', note: '', hide: false }, why: { t: '', d: '', hide: false } };
const NAMES = { steps: 'Steps', rooms: 'Rooms', reasons: 'Reasons to stay', activities: 'Things to do', perks: 'Rules and perks', direct: 'Book direct reasons', bestfor: 'Who it is for', reviews: 'Guest reviews (real ones only)', gallery: 'Photos', amenities: 'Amenities', places: 'Nearby places', details: 'Guest information', services: 'Ferry, tours, dive, SIM', scooters: 'Scooters', why: 'Why Tao', included: 'Included', extras: 'Extras', faq: 'Questions' };
// Make a photo smaller before it is saved: longest side 1600 pixels. GIFs are not changed.
async function shrink(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  try {
    const pic = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(pic.width, pic.height));
    const c = h('canvas', { width: Math.round(pic.width * k), height: Math.round(pic.height * k) });
    c.getContext('2d').drawImage(pic, 0, 0, c.width, c.height);
    const make = type => new Promise(ok => c.toBlob(ok, type, 0.82));
    let out = await make('image/webp');   // keeps see-through parts
    if (out?.type !== 'image/webp') out = file.type === 'image/jpeg' ? await make('image/jpeg') : null;
    if (!out || out.size >= file.size) return file;
    return new File([out], file.name.replace(/\.\w+$/, '') + (out.type === 'image/webp' ? '.webp' : '.jpg'), { type: out.type });
  } catch { return file; }
}
async function upload(original) {
  status('Uploading photo…');
  const file = await shrink(original);
  const r = await fetch('/admin/api/upload', { method: 'POST', headers: { 'X-Filename': file.name }, body: file }), j = await r.json();
  if (!r.ok) return status(j.error);
  return j.path;
}
function lists(openKey, openItem) {
  document.querySelectorAll('.list').forEach(x => x.remove());
  const keys = (LISTS[page] || '').split(' ').filter(k => Array.isArray(data[k])); if (!keys.length) return;
  const sections = [...panel.children].filter(b => b.block);
  for (const key of keys) {
    const list = data[key], box = h('details', { open: key === openKey }, h('summary', {}, `+ Add or delete: ${NAMES[key]} (${list.length})`));
    box.className = 'list';
    const sample = key === 'gallery' ? { image: '', caption: '' } : Object.assign({}, SAMPLES[key], ...list);
    const redo = item => { changed(); lists(key, item); };
    list.forEach((item, i) => {
      const title = item.name || item.title || item.t || item.q || item.caption || 'New item';
      const card = h('details', { open: item === openItem }, h('summary', {}, title));
      for (const f of Object.keys(sample)) {
        const type = typeof sample[f];
        if (f === 'id' || (type !== 'string' && type !== 'boolean')) continue;
        let input;
        if (type === 'boolean' || f === 'hide') { input = h('input', { type: 'checkbox', checked: !!item[f] }); input.onchange = () => { item[f] = input.checked; changed(); }; }
        else if (f === 'image') { input = h('input', { type: 'file', accept: 'image/*' }); input.onchange = async () => { const u = await upload(input.files[0]); if (u) { item[f] = u; redo(item); status('Photo added. Press Save changes.'); } }; }
        else { input = h('textarea', { value: item[f] || '', rows: 2 }); input.oninput = () => { item[f] = input.value; changed(); }; }
        card.append(h('label', {}, f === 'image' && item.image ? 'image (has a photo; choose to replace)' : ({ t: 'title', d: 'description', q: 'question', a: 'answer' }[f] || f), input));
      }
      const move = to => { list.splice(i, 1); list.splice(to, 0, item); redo(item); };
      const del = h('button', { textContent: 'Delete' });
      del.onclick = () => { if (del.textContent === 'Delete') return (del.textContent = 'Press again to delete'); list.splice(i, 1); redo(); };
      card.append(h('button', { textContent: 'Move up', disabled: !i, onclick: () => move(i - 1) }), ' ', h('button', { textContent: 'Move down', disabled: i === list.length - 1, onclick: () => move(i + 1) }), ' ', del);
      box.append(card);
    });
    box.append(h('button', { textContent: '+ Add new', onclick: () => {
      const item = Object.fromEntries(Object.entries(sample).map(([k, v]) => [k, Array.isArray(v) ? [] : typeof v === 'boolean' ? false : typeof v === 'number' ? 0 : '']));
      list.push(item); redo(item);
    } }));
    // put the list inside the section that shows these items
    const names = list.flatMap(x => [x.name, x.title, x.t, x.q].filter(Boolean));
    const score = b => names.filter(n => b.block.textContent.includes(n)).length;
    const home = sections.filter(b => !b.block.matches('header,.bar,footer')).sort((a, b) => score(b) - score(a))[0];
    if (home && score(home)) { home.append(box); if (box.open) home.open = true; } else panel.append(box);
  }
}


// Everything that was only in the old admin
let LABELS = {};
const labelsReady = fetch('/admin.js').then(r => r.text()).then(t => { for (const [, k, l] of t.matchAll(/\['(\w+)', ["']([^"'\n]+)["']/g)) LABELS[k] ||= l; });
async function settings() {
  await labelsReady;
  $('#settings')?.remove();
  const all = h('details', { id: 'settings' }, h('summary', {}, 'All other settings')), search = h('input', { placeholder: 'Search settings', type: 'search' });
  all.append(search);
  for (const group of ['site', 'lesson', 'safety', 'rules', 'routes']) {
    const o = data[group]; if (!o) continue;
    for (const [k, v] of Object.entries(o)) {
      if (typeof v !== 'string' && typeof v !== 'boolean') continue;
      const check = typeof v === 'boolean', input = check ? h('input', { type: 'checkbox', checked: v }) : h('textarea', { value: v, rows: 1 });
      input[check ? 'onchange' : 'oninput'] = () => { o[k] = check ? input.checked : input.value; changed(); };
      all.append(h('label', {}, (group === 'site' ? '' : group + ': ') + (({ heroVideo: 'YouTube video link (only with the owner’s permission)', reviewUrl: 'Google review link', hideDetails: 'Hide steps and note on the home page', good: 'Good to know list (one line each)', heroImage: 'top photo file', poster: 'tall lesson picture file', link: 'Lesson booking link', mapText: 'delivery area text', mapPlace: 'map: shop address or place name' })[k] || LABELS[k] || k.replace(/([A-Z])/g, ' $1').toLowerCase()), input));
    }
  }
  if (page === '/taoscooter') {   // works even when the current photo file is missing
    const file = h('input', { type: 'file', accept: 'image/*' });
    file.onchange = async () => { const u = await upload(file.files[0]); if (u) { data.site.heroImage = u; changed(); status('Photo added. Press Save changes.'); } };
    all.append(h('label', {}, 'Top photo of the home page (choose to replace)', file));
  }
  search.oninput = () => all.querySelectorAll('label').forEach(l => l.hidden = !l.textContent.toLowerCase().includes(search.value.toLowerCase()));
  panel.append(all);
}