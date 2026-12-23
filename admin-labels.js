const ICONS = ['ac', 'hairdryer', 'shower', 'parking', 'fan', 'wifi', 'bed', 'linen', 'lounge', 'breakfast', 'dining', 'laundry', 'towel', 'snorkel', 'scooter', 'dive', 'lock', 'luggage', 'taxi', 'games', 'camera', 'firstaid', 'sun', 'clean', 'water', 'clock', 'check', 'smoke', 'curtain', 'plug', 'tv', 'gamepad', 'shop', 'reception', 'handshake', 'paw', 'boat', 'tag', 'percent', 'ticket', 'star', 'gift', 'people', 'cocktail', 'beer', 'chatbubble', 'smile'];
const S = {
  site: { label: 'Site settings', fields: [['name', 'Business name'], ['showActivities', 'Show the "Things to do" section on the home page', 'check'], ['showFind', 'Show the "Find us" section on the home page', 'check'], ['showFaq', 'Show the "Quick answers" section on the home page', 'check'], ['showContact', 'Show the "Contact" section on the home page', 'check'], ['logo', 'Logo', 'image'], ['heroImage', 'Home page big photo', 'image'], ['heroTitle', 'Home headline'], ['heroText', 'Home intro', 'area'], ['cloudbedsUrl', 'Cloudbeds booking link'], ['booqableUrl', 'Booqable shop link'], ['whatsapp', 'WhatsApp number'], ['gtkArrive', 'Good to know: Arriving and leaving (extra lines, one each)', 'area'], ['gtkMoney', 'Good to know: Deposit and cancellation (one line each)', 'area'], ['gtkRules', 'Good to know: House rules (one line each)', 'area'], ['scooterNote', 'Scooter safety note (shown above the scooters)', 'area'], ['whatsappName', 'Name shown next to WhatsApp'], ['scooterWhatsapp', 'Scooter WhatsApp number'], ['scooterWhatsappName', 'Name shown next to scooter WhatsApp'], ['address', 'Address', 'area'], ['mapUrl', 'Google Maps link'], ['checkin', 'Check-in time'], ['checkout', 'Check-out time'], ['locationText', 'Getting here text', 'area'], ['footerNote', 'Footer note']] },
  texts: { label: 'Menu & button text', obj: 'site', fields: [['navRooms', 'Menu: rooms'], ['quickTitle', 'Quick answers: title'], ['quickQa', 'Quick answers: one per line, question | answer', 'area'], ['whyImg1', 'Why page: photo of the front', 'image'], ['whyImg2', 'Why page: breakfast photo', 'image'], ['whyImg3', 'Why page: lounge photo', 'image'], ['hopBig', 'Scooter section: giant words'], ['hopTitle', 'Scooter section: title'], ['hopText', 'Scooter section: text'], ['hopBtn', 'Scooter section: button'], ['hopImg1', 'Scooter section: postcard photo', 'image'], ['hopImg2', 'Scooter section: stamp (logo)', 'image'], ['navScooters', 'Menu: scooters'], ['navGuide', 'Menu: guide'], ['navLocation', 'Menu: location'], ['navWhy', 'Menu: why book with us'], ['navContact', 'Menu: contact'], ['navBefore', 'Menu: before you arrive'], ['bookLabel', 'Main booking button'], ['bookStyle', 'Book-direct block: style (A = simple, B = with 3 cards)', 'select', ['A', 'B']], ['bookTitle', 'A: title'], ['bookText', 'A: text', 'area'], ['bookFreeCancel', 'A + B: free cancellation line'], ['bookTitleB', 'B: title'], ['bookTextB', 'B: text', 'area'], ['bookCard1T', 'B card 1 title (text = cancellation line)'], ['bookCard2T', 'B card 2 title'], ['bookCard2D', 'B card 2 text', 'area'], ['bookCard3T', 'B card 3 title'], ['bookCard3D', 'B card 3 text', 'area'], ['bookBtn', 'Main button'], ['bookContactBtn', 'Contact button'], ['bestforTitle', 'Who Nok is best for: title'], ['bestforEyebrow', 'Who Nok is best for: small label'], ['whyMoreBtn', 'Home: button to the Why book with us page'], ['partnerTitle', 'Scooter partner block: title'], ['partnerText', 'Scooter partner block: text', 'area'], ['partnerBtn', 'Scooter partner block: button'], ['googleRating', 'Google rating (e.g. 4.8). Blank or [..] = hidden'], ['googleCount', 'Number of Google reviews'], ['googleUrl', 'Link to your Google reviews'], ['availLabel', 'Room page button (check availability)'], ['perksTitle', 'Perks section: title'], ['perksIntro', 'Perks section: short intro'], ['perksRules', 'Perks section: rules line (one per line)', 'area'], ['nearTitle', 'Location page: distances title'], ['locEyebrow', 'Location page: small title'], ['locTitle', 'Location page: big title'], ['placeCats', 'Location page: filter groups (one per line)', 'area'], ['mapEmbed', 'Google My Maps embed link (optional, blank = hostel pin only)'], ['roomsIntro', 'Rooms page: short intro'], ['scooterBtn', 'Scooter card button'], ['locationBtn', 'Find us button'], ['mapBtn', 'Map button'], ['activitiesTitle', 'Title: activities strip'], ['amenitiesTitle', 'Title: icons list on the Rooms page'], ['directBtn', 'Reasons to book direct: button text'], ['directStub', 'Reasons to book direct: big words on the stub'], ['ticketLook', 'Reasons to book direct: ticket inside (night = dark, cream = light)', 'select', ['night', 'cream']], ['ticketColor', 'Reasons to book direct: colour of the ticket edge and stub', 'color'], ['whyTitle', 'Title: why book direct'], ['whyText', 'Why book direct: paragraph'], ['roomsTitle', 'Title: rooms'], ['scootersTitle', 'Title: scooters'], ['findTitle', 'Title: find us']] },
  legal: { label: 'Legal & business info', obj: 'site', fields: [['ageRule', 'Age rule'], ['depositText', 'Deposit text (blank = hidden)'], ['cancelText', 'Cancellation text (blank = see booking page)'], ['houseRules', 'House rules (one per line)', 'area'], ['faqTitle', 'Title: quick answers'], ['legalReviewed', 'Type yes after a lawyer has checked Privacy and Terms']] },
  safety: { label: 'Safety page', fields: [['title', 'Page title'], ['intro', 'Intro', 'area'], ['tips', 'Tips (one per line)', 'area'], ['emergencyTitle', 'Emergency box title'], ['emergency', 'Emergency numbers (one per line)', 'area'], ['draft', 'Show "draft, owner must review" note', 'check']] },
  places: { label: 'Places nearby (Location page)', list: 1, fields: [['name', 'Place name'], ['cat', 'Group (type exactly as in the filter groups)'], ['dist', 'Distance text, e.g. 700 m or 15 min by scooter'], ['link', 'Link (optional, blank = Google Maps directions)'], ['hide', 'Hide for now', 'check']] },
  faq: { label: 'Quick answers (FAQ)', list: 1, fields: [['q', 'Question'], ['a', 'Answer', 'area']] },
  activities: { label: 'Activities strip', list: 1, fields: [['title', 'Title'], ['text', 'Short text', 'area'], ['image', 'Photo', 'image'], ['link', 'Link (optional)']] },
  reasons: { label: '5 reasons to stay', list: 1, fields: [['t', 'Title'], ['icon', 'Icon', 'select', ICONS], ['d', 'Short text (home page)', 'area'], ['image', 'Photo (blank = plain colour card)', 'image'], ['color', 'Card colour when there is no photo (auto = by position; green, cream, white, sand, orange, lime)', 'select', ['auto', 'green', 'cream', 'white', 'sand', 'orange', 'lime']], ['more', 'More details for the Why book with us page (one line each)', 'area']] },
  bestfor: { label: 'Who Nok is best for', list: 1, fields: [['t', 'Small tag (e.g. BACKPACKERS)'], ['h', 'Headline on the card'], ['d', 'Short text (shown on hover)', 'area'], ['points', '3 points (one line each)', 'area'], ['linkText', 'Link text (e.g. View rooms)'], ['link', 'Link address (blank = the rooms page)'], ['image', 'Photo', 'image'], ['hide', 'Hide for now', 'check']] },
  direct: { label: 'Reasons to book direct', list: 1, fields: [['t', 'Title'], ['d', 'Text', 'area'], ['hide', 'Hide for now', 'check']] },
  perks: { label: 'House rules & perks', list: 1, fields: [['t', 'Title'], ['d', 'Text', 'area'], ['icon', 'Icon', 'select', ICONS]] },
  amenities: { label: 'Room icons', list: 1, fields: [['name', 'Name (short)'], ['icon', 'Icon', 'select', ICONS], ['hide', 'Hide for now (tick = not shown on the website)', 'check']] },
  rooms: { label: 'Rooms', list: 1, fields: [['name', 'Room name'], ['desc', 'Description', 'area'], ['price', 'Price text'], ['link', 'Booking link for this room (Cloudbeds). Blank = main booking link'], ['details', 'In this room (one line each)', 'area'], ['image', 'Main photo (first picture)', 'image'], ['images', 'More photos (shown when guests click the arrows)', 'gallery']] },
  scooters: { label: 'Scooters', list: 1, fields: [['name', 'Name'], ['desc', 'Description', 'area'], ['price', 'Price text'], ['image', 'Photo', 'image']] },
  posts: { label: 'Guide posts', list: 1, fields: [['title', 'Title'], ['date', 'Date (YYYY-MM-DD)'], ['published', 'Show on the website', 'check'], ['image', 'Cover photo', 'image'], ['body', 'Text (blank line = new paragraph)', 'area']] }
};
const SICONS = ['helmet', 'clock', 'truck', 'phone', 'snorkel', 'fuel', 'scooter', 'chat'];
const SS = {
  site: { label: 'Page texts & links', fields: [['name', 'Business name'], ['logo', 'Logo', 'image'], ['shopUrl', 'Booking shop link (Booqable)'], ['whatsapp', 'WhatsApp number'], ['heroTag', 'Small tag above the headline'], ['heroTitle', 'Headline'], ['heroText', 'Headline text', 'area'], ['rentBtn', 'Main button text'], ['whatsBtn', 'WhatsApp button text'], ['scootersTitle', 'Title: scooters'], ['includedTitle', 'Title: included'], ['extrasTitle', 'Title: extras'], ['faqTitle', 'Title: quick answers'], ['contactTitle', 'Title: contact'], ['contactText', 'Contact text', 'area'], ['shopNote', 'Footer note', 'area'], ['faqIntro', 'Rental info page: intro', 'area'], ['beforeRentNote', 'Rental info page: "before you rent" box', 'area']] },
  scooters: { label: 'Scooters', list: 1, fields: [['name', 'Name'], ['image', 'Photo or poster', 'image'], ['line1', 'Price line 1 (for example ฿300 per day)'], ['line2', 'Price line 2 (optional)']] },
  included: { label: 'Included with rental', list: 1, fields: [['name', 'Name (short)'], ['note', 'Small note (optional)'], ['icon', 'Icon', 'select', SICONS]] },
  lesson: { label: 'Scooter lesson', fields: [['title', 'Title'], ['image', 'Photo or poster', 'image'], ['text', 'Intro text', 'area'], ['steps', 'Steps (one line each)', 'area'], ['note', 'Note box', 'area'], ['btn', 'Button text']] },
  about: { label: 'About us page', fields: [['title', 'Page title'], ['intro', 'Short line under the title'], ['text', 'Text (one paragraph per line)', 'area']] },
  includedPage: { label: 'What is included page', fields: [['title', 'Page title'], ['intro', 'Short line under the title'], ['listTitle', 'Title above the list'], ['items', 'List (one line each)', 'area'], ['note', 'Note (optional)', 'area']] },
  extras: { label: 'Good extras', list: 1, fields: [['name', 'Name (short)'], ['note', 'Price or note'], ['icon', 'Icon', 'select', SICONS]] },
  faq: { label: 'Quick answers (FAQ). A blank answer stays hidden', list: 1, fields: [['q', 'Question'], ['a', 'Answer (blank = not shown on the website)', 'area']] }
};

/* ---- added in step 6: every hidden item has a field. Blank = hidden on the website. ---- */
S.site.fields.push(['tagline', 'Tagline (blank = hidden)'], ['sunsetImage', 'Sunset at Nang Yuan photo (blank = hidden; when filled it becomes the home photo)', 'image'], ['videoUrl', 'Video tour link (blank = hidden)'], ['ratingValue', 'Rating number from a review site, e.g. 9.5 (blank = hidden)'], ['ratingSource', 'Rating: review site name, e.g. Booking.com'], ['ratingUrl', 'Rating: link (optional)'], ['googleRating', 'Google rating (blank = hidden)'], ['googleCount', 'Google review count'], ['googleUrl', 'Google reviews link'], ['showReviews', 'Show the guest reviews section', 'check'], ['showServices', 'Show the ferry, tours, dive and SIM section', 'check']);
S.reasons.fields.push(['hide', 'Hide for now', 'check']);
S.faq.fields.push(['hide', 'Hide for now', 'check']);
S.scooters.fields.push(['hide', 'Hide for now', 'check']);
S.reviews = { label: 'Guest reviews', list: 1, fields: [['name', 'First name (or "Guest from England")'], ['source', 'Source, e.g. Google review'], ['detail', 'Extra, e.g. Solo traveller or Translated by Google'], ['score', 'Score, e.g. 5 stars or 10 / 10'], ['date', 'Date (optional)'], ['text', 'Review text (exactly as the guest wrote it)', 'area'], ['hide', 'Hide for now', 'check']] };
S.services = { label: 'Ferry, tours, dive, SIM', list: 1, fields: [['t', 'Name'], ['d', 'Details (blank = hidden)', 'area'], ['price', 'Price (blank = hidden)'], ['hide', 'Hide for now', 'check']] };
S.details = { label: 'Hidden details (fill to show)', list: 1, fields: [['t', 'Label'], ['group', 'Shows on: stay = Before you arrive, area = Location, about or direct = Why book with us', 'select', ['stay', 'area', 'about', 'direct']], ['d', 'Text (blank = hidden)', 'area'], ['hide', 'Hide for now', 'check']] };
SS.scooters.fields.push(['specs', 'Specs (one line each, blank = hidden)', 'area'], ['bestFor', 'Who it is best for (blank = hidden)'], ['hide', 'Hide for now', 'check']);
SS.lesson.fields.push(['instructor', 'Instructor (blank = hidden)'], ['language', 'Lesson language (blank = hidden)'], ['where', 'Where the lesson is (blank = hidden)'], ['hideDetails', 'Hide the steps and the note box', 'check']);
SS.about.fields.push(['story', 'Our story (blank = hidden)', 'area'], ['team', 'The team (blank = hidden)', 'area'], ['videoUrl', 'Video link (blank = hidden)']);
SS.why = { label: 'Why Tao', list: 1, fields: [['t', 'Title'], ['d', 'Text (optional)'], ['hide', 'Hide for now', 'check']] };
SS.reviews = { label: 'Reviews', list: 1, fields: [['name', 'First name'], ['source', 'Source, e.g. Google review'], ['detail', 'Extra, e.g. Translated by Google'], ['score', 'Score (optional)'], ['text', 'Review text', 'area'], ['hide', 'Hide for now', 'check']] };
SS.rules = { label: 'Rental rules (blank = hidden)', fields: [['title', 'Section title'], ['fuel', 'Fuel rule', 'area'], ['damage', 'Damage rules', 'area'], ['accident', 'Accident rules', 'area'], ['insurance', 'Insurance rules', 'area'], ['damagePrices', 'Damage price list', 'area']] };
SS.routes = { label: 'Routes page (blank = no page)', fields: [['title', 'Page title'], ['intro', 'Intro', 'area'], ['text', 'Routes (one paragraph per line)', 'area']] };
SS.gallery = { label: 'Photos and videos', list: 1, fields: [['image', 'Photo', 'image'], ['caption', 'Caption (optional)'], ['hide', 'Hide for now', 'check']] };
const app = document.getElementById('app'); let data, sdata, mode = 'hostel', tab = 'site';
const h = (t, a = {}, ...k) => { const e = document.createElement(t); Object.assign(e, a); k.flat(Infinity).forEach(c => e.append(c)); return e; };
async function api(m, b, u = '/admin/api/data') { const r = await fetch(u, { method: m, body: b && JSON.stringify(b) }); if (r.status === 401) throw 401; const j = await r.json(); if (!r.ok) throw new Error(j.error); return j; }
function login(msg = '') {
  const pw = h('input', { type: 'password', id: 'pw' });
  app.replaceChildren(h('h1', {}, 'Admin login'), h('label', { htmlFor: 'pw' }, 'Password'), pw, h('p', {}, msg),
    h('button', { className: 'go', onclick: async () => { const r = await fetch('/admin/login', { method: 'POST', body: JSON.stringify({ password: pw.value }) }); r.ok ? start() : login('Wrong password. Try again.'); } }, 'Log in'));
}
function field(obj, [k, label, kind, opts]) {
  if (kind === 'select') { if (!obj[k]) obj[k] = opts[0]; const sel = h('select', { onchange: () => obj[k] = sel.value }, opts.map(o => h('option', { value: o, selected: obj[k] === o }, o))); return [h('label', {}, label), sel]; }
  if (kind === 'color') {
    const P = ['#B6FF3B', '#FF6A13', '#F6F0E2', '#9CC7FF', '#FFD400', '#1B3B2A'];
    if (!/^#[0-9a-f]{6}$/i.test(obj[k] || '')) obj[k] = P[0];
    const pick = h('input', { type: 'color', value: obj[k], oninput: () => { obj[k] = pick.value; mark(); } });
    const sw = P.map(c => h('button', { type: 'button', title: c, style: 'width:36px;height:36px;border-radius:50%;border:2px solid #0004;margin:0 6px 6px 0;background:' + c, onclick: () => { obj[k] = c; pick.value = c; mark(); } }));
    const mark = () => sw.forEach(b => b.style.outline = b.title.toLowerCase() === obj[k].toLowerCase() ? '3px solid #1B3B2A' : '');
    mark();
    return [h('label', {}, label), h('div', {}, sw, pick)];
  }
  if (kind === 'check') { const c = h('input', { type: 'checkbox', checked: !!obj[k], onchange: () => obj[k] = c.checked }); return h('label', {}, c, ' ' + label); }
  if (kind === 'gallery') {
    obj[k] = Array.isArray(obj[k]) ? obj[k] : [];
    const box = h('div', {});
    const draw = () => box.replaceChildren(...obj[k].map((src, n) => h('div', {}, h('img', { className: 'pv', src, alt: '' }), h('button', { type: 'button', onclick: () => { obj[k].splice(n, 1); draw(); } }, 'Remove this photo'))));
    draw();
    const f = h('input', { type: 'file', accept: 'image/*', multiple: true, onchange: async () => {
      for (const file of f.files) { const r = await fetch('/admin/api/upload', { method: 'POST', headers: { 'X-Filename': file.name }, body: file }), j = await r.json(); if (!r.ok) { alert(j.error); break; } obj[k].push(j.path); }
      f.value = ''; draw(); } });
    return [h('label', {}, label), box, f];
  }
  if (kind === 'image') {
    const pv = h('img', { className: 'pv', alt: '' }); pv.onerror = () => pv.style.display = 'none'; pv.onload = () => pv.style.display = ''; pv.src = obj[k] || '';
    const i = h('input', { type: 'text', value: obj[k] || '', oninput: () => { obj[k] = i.value; pv.src = i.value; } });
    const f = h('input', { type: 'file', accept: 'image/*', onchange: async () => {
      const file = f.files[0]; if (!file) return;
      const r = await fetch('/admin/api/upload', { method: 'POST', headers: { 'X-Filename': file.name }, body: file }), j = await r.json();
      if (!r.ok) return alert(j.error); obj[k] = j.path; i.value = j.path; pv.src = j.path; } });
    return [h('label', {}, label), pv, f, i];
  }
  const i = h(kind === 'area' ? 'textarea' : 'input', { value: obj[k] ?? '', oninput: () => obj[k] = i.value }); if (kind !== 'area') i.type = 'text';
  return [h('label', {}, label), i];
}
function render() {
  const SCH = mode === 'scooter' ? SS : S, DT = mode === 'scooter' ? sdata : data, s = SCH[tab], body = [], msg = h('span', {});
  if (!s.list) body.push(s.fields.map(f => field(DT[s.obj || tab], f)));
  else {
    DT[tab].forEach((it, n) => body.push(h('div', { className: 'item' }, h('h3', {}, it.name || it.title || it.t || it.q || 'Item ' + (n + 1)), s.fields.map(f => field(it, f)),
      h('p', {}, h('button', { onclick: () => { if (confirm('Delete this item?')) { DT[tab].splice(n, 1); render(); } } }, 'Delete this item')))));
    body.push(h('button', { onclick: () => { const it = {}; s.fields.forEach(f => it[f[0]] = f[2] === 'check' ? true : ''); if (tab === 'posts') { it.id = 'post-' + Date.now().toString(36); it.date = new Date().toISOString().slice(0, 10); } DT[tab].push(it); render(); } }, '+ Add item'));
  }
  app.replaceChildren(...[h('h1', {}, 'Admin'), h('p', {}, h('a', { href: mode === 'scooter' ? '/taoscooter' : '/', target: '_blank' }, 'View website')),
    h('div', { className: 'tabs' }, [['hostel', 'Hostel website'], ['scooter', 'Tao Scooters website']].map(([m, l]) => h('button', { className: m === mode ? 'on' : '', onclick: () => { mode = m; tab = 'site'; render(); } }, l))),
    h('div', { className: 'tabs' }, Object.entries(SCH).map(([k, v]) => h('button', { className: k === tab ? 'on' : '', onclick: () => { tab = k; render(); } }, v.label))),
    body, h('div', { className: 'bar' }, h('button', { className: 'go', onclick: async () => {
      try { if (mode === 'scooter') await api('PUT', sdata, '/admin/api/scooter'); else { data.posts.forEach(p => { if (!p.id) p.id = 'post-' + Date.now().toString(36); }); await api('PUT', data); } msg.textContent = 'Saved. Refresh the website to see changes.'; } catch (e) { msg.textContent = 'Could not save: ' + e.message; } } }, 'Save changes'), msg)].flat(Infinity));
}
async function start() { try { data = await api('GET'); sdata = await api('GET', null, '/admin/api/scooter'); render(); } catch (e) { login(); } }
start();