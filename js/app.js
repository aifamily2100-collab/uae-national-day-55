/* ===== منصة اليوم الوطني الـ55 — مدرسة عالية ===== */
const C = window.APP_CONFIG || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

// صور: يُستخدم الملف المحلي في assets/images إن وُجد، وإلا صورة من ويكيميديا كومنز
const WIKI = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=1400`;
function pickImg(local, wiki){
  return new Promise(res => {
    const i = new Image();
    i.onload = () => res(local);
    i.onerror = () => res(wiki ? WIKI(wiki) : '');
    i.src = local;
  });
}

/* ---------- إعدادات عامة ---------- */
$('#schoolTop').textContent = `${C.SCHOOL} · ${C.MINISTRY}`;
$('#deptTop').textContent = `بإشراف ${C.DEPARTMENT}`;
$('#principalName').textContent = `${C.PRINCIPAL} — مديرة المدرسة`;
$('#schoolName2').textContent = C.SCHOOL;
$('#ftSchool').textContent = C.SCHOOL;
$('#ftMin').textContent = C.MINISTRY;
$('#ftPr').textContent = C.PRINCIPAL;
$('#ftDept').textContent = C.DEPARTMENT;
$$('img[data-cfg]').forEach(img => { img.onerror = () => img.remove(); img.src = C[img.dataset.cfg] || ''; });

window.addEventListener('load', () => { setTimeout(() => $('#loader').classList.add('hide'), 500); setTimeout(() => fireworks(5), 1200); });
setTimeout(() => $('#loader').classList.add('hide'), 3500);

/* ---------- الهيدر والتنقل ---------- */
const burger = $('#burger'), nav = $('#nav');
burger.onclick = () => nav.classList.toggle('open');
$$('#nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
const onScroll = () => {
  $('#top').classList.toggle('solid', scrollY > 60);
  $('#toTop').classList.toggle('show', scrollY > 800);
  let cur = '';
  $$('section[id]').forEach(s => { if (s.offsetTop - 120 <= scrollY) cur = s.id; });
  $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
$('#toTop').onclick = () => scrollTo({ top: 0 });

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }), { threshold: .12 });
const observe = () => $$('.reveal:not(.show)').forEach(r => io.observe(r));
observe();

/* ---------- عرض الصور في الواجهة ---------- */
const heroImgs = [
  ['assets/images/hero-1.jpg', 'Sheikh_Zayed_Grand_Mosque_@_Abu_Dhabi_(15856602738).jpg'],
  ['assets/images/hero-2.jpg', 'Burj_Khalifa_Dubai,_UAE_at_Sunset_001_by_Eric_Chamchoum.jpg'],
  ['assets/images/hero-3.jpg', 'Qasr_Al_Watan_in_March_2022_10.jpg'],
  ['assets/images/hero-4.jpg', 'Burj_Khalifa_Night_View_01.jpg']
];
(async () => {
  const box = $('#slides');
  const urls = (await Promise.all(heroImgs.map(([l, w]) => pickImg(l, w)))).filter(Boolean);
  urls.forEach((u, i) => { const d = document.createElement('div'); d.style.backgroundImage = `url("${u}")`; if (!i) d.className = 'on'; box.appendChild(d); });
  let k = 0; const ds = box.children;
  if (ds.length > 1) setInterval(() => { ds[k].classList.remove('on'); k = (k + 1) % ds.length; ds[k].classList.add('on'); }, 6000);
})();

/* ---------- العد التنازلي ---------- */
function tick() {
  const now = new Date(), y = now.getFullYear(), el = $('#countdown');
  if (now.getMonth() === 11 && now.getDate() === 2) { el.innerHTML = '<div class="today">🎉 اليوم عيد الاتحاد — كل عام والإمارات بخير</div>'; return; }
  let t = new Date(y, 11, 2); if (now > t) t = new Date(y + 1, 11, 2);
  const d = t - now;
  el.innerHTML = [[Math.floor(d / 864e5), 'يوم'], [Math.floor(d / 36e5) % 24, 'ساعة'], [Math.floor(d / 6e4) % 60, 'دقيقة'], [Math.floor(d / 1e3) % 60, 'ثانية']]
    .map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`).join('');
}
tick(); setInterval(tick, 1000);

/* ---------- العدادات ---------- */
function countTo(el, to) {
  const from = +el.textContent || 0, t0 = performance.now(), dur = 1400;
  const step = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { $$('[data-to]').forEach(b => countTo(b, +b.dataset.to)); o.disconnect(); } })).observe($('#stats'));

/* ---------- السلام الوطني ---------- */
const aud = $('#aud');
$('#anthemBtn').onclick = async () => {
  if (!aud.src) aud.src = C.ANTHEM;
  if (!aud.paused) { aud.pause(); $('#anthemTxt').textContent = 'السلام الوطني'; return; }
  try { await aud.play(); $('#anthemTxt').textContent = 'إيقاف السلام الوطني'; }
  catch { toast('ملف السلام الوطني غير مضاف بعد (assets/anthem.mp3)', true); }
};
aud.onended = () => $('#anthemTxt').textContent = 'السلام الوطني';

/* ---------- قصة الاتحاد ---------- */
const story = [
  ['1968', 'اتفاقية الاتحاد', 'في 18 فبراير 1968 التقى الشيخ زايد والشيخ راشد، طيّب الله ثراهما، في عرقوب السديرة واتفقا على قيام الاتحاد («اتفاقية عرقوب السديرة»).', 'Zayed_bin_Sultan_Al_Nahyan.jpg', '#00843D'],
  ['1971', 'ميلاد الدولة', 'في 2 ديسمبر 1971 أُعلن قيام دولة الإمارات العربية المتحدة ورُفع علمها لأول مرة في دار الاتحاد بدبي.', 'After_the_flag_raising_ceremony_at_the_Union_House_in_Dubai.jpg', '#E4002B'],
  ['1972', 'اكتمال البيت', 'في 10 فبراير 1972 انضمت رأس الخيمة لتكتمل الإمارات السبع تحت راية واحدة.', 'Flag_of_the_United_Arab_Emirates.svg', '#13214a']
];
$('#storyRail').innerHTML = story.map(([y, h, p, ic, col], i) =>
  `<article class="st-card reveal" style="transition-delay:${i * .08}s">${/\.(jpg|svg|png)$/.test(ic)
    ? `<div class="ph" style="background-image:url('${WIKI(ic)}'),linear-gradient(135deg,#13214a,#0a1430);background-position:center 25%;background-size:cover"><span class="yr">${y}</span></div>`
    : `<div class="ph ic-ph" style="background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.25),transparent 60%),${col}"><span class="big-ic">${ic}</span><span class="yr">${y}</span></div>`}<div class="tx"><h3>${h}</h3><p>${p}</p></div></article>`).join('');
observe();

/* ---------- الخريطة التفاعلية ---------- */
const EM = {
  abudhabi: { n: 'أبوظبي', cap: 'مدينة أبوظبي — عاصمة الدولة', pop: 'أكبر إمارة في الدولة', land: 'جامع الشيخ زايد الكبير، قصر الوطن، واحة ليوا', fact: 'أبوظبي أكبر إمارة في الدولة، ومدينة أبوظبي هي عاصمة دولة الإمارات.', img: 'Sheikh_Zayed_Grand_Mosque_@_Abu_Dhabi_(15856602738).jpg', pin: [341, 216], founding: true },
  dubai: { n: 'دبي', cap: 'مدينة دبي', pop: 'من إمارات الاتحاد 1971', land: 'برج خليفة، دار الاتحاد', fact: 'في «دار الاتحاد» بدبي رُفع علم دولة الإمارات لأول مرة يوم 2 ديسمبر 1971.', img: 'Burj_Khalifa_Dubai,_UAE_at_Sunset_001_by_Eric_Chamchoum.jpg', pin: [440, 145], founding: true },
  sharjah: { n: 'الشارقة', cap: 'مدينة الشارقة', pop: 'من إمارات الاتحاد 1971', land: 'مسجد النور، كورنيش الشارقة', fact: 'من الإمارات التي أعلنت قيام الاتحاد في 2 ديسمبر 1971.', img: 'Al_Noor_Mosque_(10).jpg', pin: [470, 125], founding: true },
  ajman: { n: 'عجمان', cap: 'مدينة عجمان', pop: 'من إمارات الاتحاد 1971', land: 'متحف عجمان', fact: 'من الإمارات التي أعلنت قيام الاتحاد في 2 ديسمبر 1971.', img: 'Ajman_Museum_Entrance.jpg', pin: [468, 101], founding: true },
  uaq: { n: 'أم القيوين', cap: 'مدينة أم القيوين', pop: 'من إمارات الاتحاد 1971', land: 'قلعة أم القيوين', fact: 'من الإمارات التي أعلنت قيام الاتحاد في 2 ديسمبر 1971.', img: 'Umm_Al_Quwain_Fort.jpg', pin: [486, 90], founding: true },
  rak: { n: 'رأس الخيمة', cap: 'مدينة رأس الخيمة', pop: 'انضمت في 10 فبراير 1972', land: 'جبل جيس', fact: 'انضمت رأس الخيمة إلى الاتحاد في 10 فبراير 1972، فاكتمل عقد الإمارات السبع.', img: 'Mountain_view_with_road,_Jebel_Jais,_Ras_al_Khaimah,_UAE.jpg', pin: [522, 55], founding: false },
  fujairah: { n: 'الفجيرة', cap: 'مدينة الفجيرة', pop: 'من إمارات الاتحاد 1971', land: 'مسجد البدية', fact: 'فيها مسجد البدية، أقدم مسجد قائم في دولة الإمارات.', img: 'Al_Bidya_Mosque.jpg', pin: [560, 128], founding: true }
};
const svg = $('#uaeMap'), FULL = [0, 0, 600, 460];
let vb = [...FULL], vbAnim;
function setVB(target) {
  cancelAnimationFrame(vbAnim);
  const from = [...vb], t0 = performance.now();
  const st = t => { const p = Math.min(1, (t - t0) / 700), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    vb = from.map((v, i) => v + (target[i] - v) * e); svg.setAttribute('viewBox', vb.join(' ')); if (p < 1) vbAnim = requestAnimationFrame(st); };
  vbAnim = requestAnimationFrame(st);
}
$('#pins').innerHTML = Object.entries(EM).map(([k, e]) => `<g class="pin" data-id="${k}"><circle cx="${e.pin[0]}" cy="${e.pin[1]}" r="3.5"/><text x="${e.pin[0] + 5}" y="${e.pin[1] - 5}">${e.n}</text></g>`).join('');
$('#chips').innerHTML = Object.entries(EM).map(([k, e]) => `<button class="chip" data-id="${k}">${e.n}</button>`).join('');
function showEm(id, zoom = true) {
  const e = EM[id];
  $$('.em,.chip').forEach(x => x.classList.toggle('active', x.dataset.id === id));
  if (zoom) { const b = $('#em-' + id).getBBox(), pad = Math.max(b.width, b.height) * .6 + 20, w = b.width + pad * 2, h = w * 460 / 600;
    setVB([b.x + b.width / 2 - w / 2, b.y + b.height / 2 - h / 2, w, h]); }
  $('#selLabel').textContent = '';
  $('#info').innerHTML = `<img src="${WIKI(e.img)}" alt="${e.n}" onerror="this.remove()"><span class="kicker">${e.pop}</span><h3>${e.n}${e.founding ? '<span class="badge">من المؤسِّسات 1971</span>' : ''}</h3>
    <dl><dt>العاصمة</dt><dd>${e.cap}</dd><dt>معالم</dt><dd>${e.land}</dd></dl><div class="fact">💡 <b>هل تعلمون؟</b> ${e.fact}</div>`;
  $('#info').animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 450 });
}
$('#zoomOut').onclick = () => { setVB(FULL); $$('.em,.chip').forEach(x => x.classList.remove('active')); };
$('#chips').addEventListener('click', ev => { const id = ev.target.dataset.id; if (id) showEm(id); });

// تحدّي الخريطة
let game = null;
function gameAsk() {
  if (!game.q.length) {
    clearInterval(game.timer);
    const s = game.score, t = game.sec;
    $('#ask').innerHTML = `🏁 انتهى التحدّي! <b>${s}/7</b> في ${t} ثانية`;
    $('#gfb').textContent = s === 7 ? '🏆 ممتاز! أنتم خبراء خريطة الإمارات' : 'أحسنتم! جرّبوا مرة أخرى لتحصلوا على العلامة الكاملة';
    $('#gameBtn').textContent = 'إعادة التحدّي'; $('#gameBtn').hidden = false;
    const best = +localStorage.getItem('uae55_best') || 0;
    if (s > best) localStorage.setItem('uae55_best', s);
    if (s >= 6) fireworks(4);
    game = null; return;
  }
  game.cur = game.q.pop(); game.tries = 0;
  $('#ask').innerHTML = `أين تقع <b>${EM[game.cur].n}</b>؟`;
}
$('#gameBtn').onclick = () => {
  setVB(FULL); $$('.em').forEach(x => x.classList.remove('active', 'right', 'wrong'));
  $('#pins').style.display = 'none';
  game = { q: Object.keys(EM).sort(() => Math.random() - .5), score: 0, sec: 0 };
  game.timer = setInterval(() => $('#gTime').textContent = ++game.sec, 1000);
  $('#gScore').textContent = 0; $('#gTime').textContent = 0; $('#gfb').textContent = ''; $('#gameBtn').hidden = true;
  gameAsk();
};
svg.addEventListener('click', ev => {
  const p = ev.target.closest('.em'); if (!p) return;
  const id = p.dataset.id;
  if (!game) return showEm(id);
  if (p.classList.contains('right')) return;
  if (id === game.cur) {
    p.classList.add('right'); if (!game.tries) game.score++;
    $('#gScore').textContent = game.score; $('#gfb').textContent = '✅ إجابة صحيحة!';
    setTimeout(() => { if (game) gameAsk(); else $('#pins').style.display = ''; }, 700);
    if (game.q.length === 0) setTimeout(() => $('#pins').style.display = '', 800);
  } else {
    game.tries++; p.classList.add('wrong'); $('#gfb').textContent = `❌ هذه ${EM[id].n}، حاولوا مرة أخرى`;
    setTimeout(() => p.classList.remove('wrong'), 700);
  }
});

/* ---------- الرموز ---------- */
const syms = [
  ['<div class="mini-flag"><i></i><b></b><b></b><b></b></div>', 'العلم', 'رُفع أول مرة في 2 ديسمبر 1971', 'رُفع لأول مرة في دار الاتحاد بدبي يوم قيام الدولة، ونحتفي به كل عام في «يوم العلم» في 3 نوفمبر. ألوانه: الأحمر والأخضر والأبيض والأسود.'],
  ['🎵', 'السلام الوطني', '«عيشي بلادي»', 'نردّده واقفين باحترام في الطابور الصباحي والمناسبات الوطنية. لحّنه محمد عبد الوهاب وكتب كلماته الشيخ عبدالله الحسن.'],
  ['🦅', 'الصقر', 'شعار الدولة', 'الصقر هو شعار دولة الإمارات العربية المتحدة، ونراه على الوثائق والمباني الرسمية.'],
  ['🌳', 'شجرة الغاف', 'الشجرة الوطنية', 'الغاف هي الشجرة الوطنية لدولة الإمارات، تعيش في الصحراء وتمنح الظلّ.'],
  ['🕌', 'مسجد البدية', 'في إمارة الفجيرة', 'مسجد البدية في الفجيرة هو أقدم مسجد قائم في دولة الإمارات.'],
  ['👨‍👩‍👧', 'عام الأسرة 2026', 'الإمارات… عائلةٌ من العائلات', 'يتزامن عيد الاتحاد الـ55 مع عام الأسرة، احتفاءً بالأسر والأجيال التي صنعت مسيرة الوطن.']
];
$('#symGrid').innerHTML = syms.map(([ic, h, s, b], i) =>
  `<div class="sym reveal" style="transition-delay:${i * .07}s" tabindex="0"><div class="sym-in"><div class="sym-f"><div class="ic">${ic}</div><h3>${h}</h3><small>${s}</small><small style="margin-top:.6rem">↻ اضغطوا للقلب</small></div><div class="sym-b"><h3>${h}</h3><p>${b}</p></div></div></div>`).join('');
$$('.sym').forEach(s => { s.onclick = () => s.classList.toggle('flip'); s.onkeydown = e => e.key === 'Enter' && s.click(); });
observe();

/* ---------- المعرض ---------- */
const landmarks = [
  ['assets/images/g1.jpg', 'Sheikh_Zayed_Grand_Mosque_@_Abu_Dhabi_(15856602738).jpg', 'جامع الشيخ زايد الكبير — أبوظبي'],
  ['assets/images/g2.jpg', 'Burj_Khalifa_Dubai,_UAE_at_Sunset_001_by_Eric_Chamchoum.jpg', 'برج خليفة — دبي'],
  ['assets/images/g3.jpg', 'Burj_Khalifa_Night_View_01.jpg', 'دبي ليلاً'],
  ['assets/images/g4.jpg', 'Qasr_Al_Watan_in_March_2022_10.jpg', 'قصر الوطن — أبوظبي'],
  ['assets/images/g5.jpg', 'Sharjah_Corniche_2012_(14).jpg', 'كورنيش الشارقة'],
  ['assets/images/g6.jpg', 'Al_Noor_Mosque_(10).jpg', 'مسجد النور — الشارقة'],
  ['assets/images/g7.jpg', 'Mountain_view_with_road,_Jebel_Jais,_Ras_al_Khaimah,_UAE.jpg', 'جبل جيس — رأس الخيمة'],
  ['assets/images/g8.jpg', 'Al_Bidya_Mosque.jpg', 'مسجد البدية — الفجيرة'],
  ['assets/images/g9.jpg', 'Liwa_Desert_Dune.jpg', 'واحة ليوا — أبوظبي']
];
let gal = [], galFilter = 'all', studentMedia = [];
(async () => {
  const urls = await Promise.all(landmarks.map(([l, w]) => pickImg(l, w)));
  gal = landmarks.map(([, , cap], i) => ({ src: urls[i], cap, cat: 'landmarks', type: 'image' }));
  renderGal();
})();
function renderGal() {
  const items = [...gal, ...studentMedia].filter(g => galFilter === 'all' || g.cat === galFilter);
  if (!items.length) {
    $('#galGrid').innerHTML = `<div class="empty"><div class="ic">📸</div>لا توجد مشاركات معتمدة بعد — ستظهر هنا صور ورسومات الطلاب فور اعتمادها.<br><a class="btn btn-gold" href="#share" style="margin-top:1rem">شاركوا الآن</a></div>`;
    return;
  }
  $('#galGrid').innerHTML = items.map((g, i) => `<figure class="g-it" data-i="${i}">${g.type === 'video' ? '<span class="vid">▶ مقطع</span><div style="height:200px;display:grid;place-items:center;font-size:3rem">🎬</div>' : `<img loading="lazy" src="${esc(g.src)}" alt="${esc(g.cap)}" onerror="this.closest('figure').remove()">`}<figcaption>${esc(g.cap)}</figcaption></figure>`).join('');
  $$('.g-it').forEach(f => f.onclick = () => openLB(items, +f.dataset.i));
}
$('#galTabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (!b) return; $$('.tab').forEach(t => t.classList.toggle('active', t === b)); galFilter = b.dataset.f; renderGal(); });
let lbItems = [], lbI = 0;
function openLB(items, i) { lbItems = items; lbI = i; drawLB(); $('#lightbox').classList.add('open'); }
function drawLB() {
  const g = lbItems[lbI];
  $('#lbMedia').innerHTML = g.type === 'video' ? `<iframe src="${esc(g.src)}" allow="autoplay" allowfullscreen></iframe>` : `<img src="${esc(g.src)}" alt="">`;
  $('#lbCap').textContent = g.cap;
}
$('#lbX').onclick = () => { $('#lightbox').classList.remove('open'); $('#lbMedia').innerHTML = ''; };
$('#lbNext').onclick = () => { lbI = (lbI + 1) % lbItems.length; drawLB(); };
$('#lbPrev').onclick = () => { lbI = (lbI - 1 + lbItems.length) % lbItems.length; drawLB(); };
$('#lightbox').onclick = e => { if (e.target.id === 'lightbox') $('#lbX').click(); };
addEventListener('keydown', e => {
  if (!$('#lightbox').classList.contains('open')) return;
  if (e.key === 'Escape') $('#lbX').click(); if (e.key === 'ArrowLeft') $('#lbNext').click(); if (e.key === 'ArrowRight') $('#lbPrev').click();
});

/* ---------- أدوات الرسم ---------- */
function flag(c, x, y, w, h) {
  // الشريط الأحمر جهة السارية (يسار العلم)
  c.fillStyle = '#E4002B'; c.fillRect(x, y, w * .25, h);
  ['#00843D', '#fff', '#000'].forEach((col, i) => { c.fillStyle = col; c.fillRect(x + w * .25, y + i * h / 3, w * .75, h / 3); });
}
function fitText(c, txt, max, size, weight = 900, fam = 'Cairo') {
  do { c.font = `${weight} ${size}px ${fam}`; size -= 2; } while (c.measureText(txt).width > max && size > 14);
}
function stars(c, W, H, n, col) { for (let i = 0; i < n; i++) { c.fillStyle = col.replace('A', (Math.random() * .5 + .1).toFixed(2)); c.beginPath(); c.arc(Math.random() * W, Math.random() * H, Math.random() * 2.5 + .5, 0, 7); c.fill(); } }

/* ---------- الاستوديو: بطاقة التهنئة ---------- */
const themes = [
  { bg: ['#00843D', '#0b0b0b', '#E4002B'], fg: '#fff', ac: '#f5d98a', dot: 'rgba(255,255,255,A)' },
  { bg: ['#fbf3df', '#efd9a0', '#c99a2e'], fg: '#2a1d05', ac: '#8a1020', dot: 'rgba(160,110,20,A)' },
  { bg: ['#0a1430', '#13214a', '#1c5d8c'], fg: '#fff', ac: '#e0b84f', dot: 'rgba(255,255,255,A)' },
  { bg: ['#ffffff', '#f3faf6', '#e2f3e8'], fg: '#0a1430', ac: '#00843D', dot: 'rgba(0,132,61,A)' }
];
let theme = 0, seed = Math.random();
function drawCard() {
  const cv = $('#cardCv'), c = cv.getContext('2d'), W = cv.width, H = cv.height, t = themes[theme];
  const g = c.createLinearGradient(0, 0, W, H); t.bg.forEach((col, i) => g.addColorStop(i / 2, col));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  stars(c, W, H, 120, t.dot);
  // زخرفة دوائر
  c.strokeStyle = t.ac; c.globalAlpha = .25; c.lineWidth = 2;
  for (let r = 120; r < 700; r += 70) { c.beginPath(); c.arc(W / 2, 360, r, 0, Math.PI * 2); c.stroke(); }
  c.globalAlpha = 1;
  c.strokeStyle = t.ac; c.lineWidth = 6; c.strokeRect(36, 36, W - 72, H - 72); c.lineWidth = 2; c.strokeRect(54, 54, W - 108, H - 108);
  flag(c, W / 2 - 130, 170, 260, 156);
  c.textAlign = 'center'; c.direction = 'rtl';
  c.fillStyle = t.ac; c.font = '900 210px Cairo'; c.fillText('55', W / 2, 600);
  c.fillStyle = t.fg; c.font = '800 54px "Reem Kufi"'; c.fillText('عيد الاتحاد', W / 2, 690);
  fitText(c, $('#cMsg').value, W - 200, 80, 400, '"Aref Ruqaa"'); c.fillStyle = t.ac; c.fillText($('#cMsg').value, W / 2, 840);
  c.fillStyle = t.fg; c.font = '600 40px Cairo'; c.fillText('مع أطيب التهاني من', W / 2, 960);
  const name = $('#cName').value.trim() || 'اكتبوا اسمكم';
  fitText(c, name, W - 220, 78); c.fillText(name, W / 2, 1060);
  c.font = '600 28px Cairo'; c.globalAlpha = .75; c.fillText(`${C.SCHOOL} · 2 ديسمبر 2026`, W / 2, H - 100); c.globalAlpha = 1;
}
$('#cName').oninput = drawCard; $('#cMsg').onchange = drawCard;
$('#cTheme').onclick = e => { const b = e.target.closest('.th'); if (!b) return; $$('.th').forEach(x => x.classList.toggle('active', x === b)); theme = +b.dataset.t; drawCard(); };
const dl = (cv, name) => { const a = document.createElement('a'); a.download = name + '.png'; a.href = cv.toDataURL('image/png'); a.click(); fireworks(2); setTimeout(() => toast('✅ تم التحميل! شاركونا به على لوح المشاركات 👇'), 600); };
$('#cDl').onclick = () => dl($('#cardCv'), 'بطاقة-تهنئة-عيد-الاتحاد-55');
$('#cWa').onclick = () => open('https://wa.me/?text=' + encodeURIComponent(`🇦🇪 ${$('#cMsg').value}\nعيد الاتحاد الـ55 — ${$('#cName').value}\n${location.href}`), '_blank');

/* ---------- الاستوديو: إطار الصورة ---------- */
let userImg = null;
function drawFrame() {
  const cv = $('#frameCv'), c = cv.getContext('2d'), W = cv.width;
  c.fillStyle = '#0a1430'; c.fillRect(0, 0, W, W);
  c.save(); c.beginPath(); c.arc(W / 2, W / 2 - 40, 400, 0, Math.PI * 2); c.clip();
  if (userImg) { const z = +$('#fZoom').value, s = Math.max(800 / userImg.width, 800 / userImg.height) * z, w = userImg.width * s, h = userImg.height * s;
    c.drawImage(userImg, W / 2 - w / 2, W / 2 - 40 - h / 2, w, h); }
  else { c.fillStyle = '#1b2d5e'; c.fillRect(0, 0, W, W); c.fillStyle = '#8f9bc4'; c.font = '700 44px Cairo'; c.textAlign = 'center'; c.fillText('📷 اختاروا صورة', W / 2, W / 2 - 30); }
  c.restore();
  // حلقة بألوان العلم
  const cols = ['#00843D', '#ffffff', '#000000', '#E4002B'];
  cols.forEach((col, i) => { c.beginPath(); c.strokeStyle = col; c.lineWidth = 34; c.arc(W / 2, W / 2 - 40, 420, -Math.PI / 2 + i * Math.PI / 2, -Math.PI / 2 + (i + 1) * Math.PI / 2); c.stroke(); });
  c.beginPath(); c.strokeStyle = '#e0b84f'; c.lineWidth = 6; c.arc(W / 2, W / 2 - 40, 440, 0, Math.PI * 2); c.stroke();
  // شريط النص
  c.fillStyle = '#e0b84f'; const by = W - 150;
  c.beginPath(); c.roundRect ? c.roundRect(140, by, W - 280, 100, 50) : c.rect(140, by, W - 280, 100); c.fill();
  c.fillStyle = '#0a1430'; c.textAlign = 'center'; c.direction = 'rtl'; const tx = $('#fTxt').value;
  fitText(c, tx, W - 340, 56); c.fillText(tx, W / 2, by + 68);
  // شارة 55
  c.beginPath(); c.fillStyle = '#E4002B'; c.arc(W - 170, 170, 95, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.stroke();
  c.fillStyle = '#fff'; c.font = '900 80px Cairo'; c.fillText('55', W - 170, 195);
}
$('#fImg').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const i = new Image(); i.onload = () => { userImg = i; drawFrame(); }; i.src = r.result; }; r.readAsDataURL(f); };
$('#fZoom').oninput = drawFrame; $('#fTxt').oninput = drawFrame;
$('#fDl').onclick = () => userImg ? dl($('#frameCv'), 'صورتي-عيد-الاتحاد-55') : toast('اختاروا صورة أولاً', true);
$$('.st-tab').forEach(b => b.onclick = () => {
  const box = b.closest('.studio');
  box.querySelectorAll('.st-tab').forEach(x => x.classList.toggle('active', x === b));
  box.querySelectorAll('.st-pane').forEach(p => p.classList.toggle('active', p.id === 'p-' + b.dataset.p));
});
document.fonts.ready.then(() => { drawCard(); drawFrame(); drawFuture(); });

/* ---------- أنا إماراتي المستقبل ---------- */
const JOBS = [
  ['🧑‍🚀', 'رائد فضاء', 'أستكشف الفضاء وأرفع علم الإمارات بين النجوم'],
  ['🤖', 'مبرمج ذكاء اصطناعي', 'أصنع تقنيات ذكية تخدم الناس'],
  ['🩺', 'طبيب', 'أعالج المرضى وأحافظ على صحة أهل وطني'],
  ['👩‍🏫', 'معلم', 'أعلّم الأجيال وأبني عقول المستقبل'],
  ['🛠️', 'مهندس', 'أبني مدناً وجسوراً تفخر بها الإمارات'],
  ['✈️', 'طيار', 'أحلّق بطائرات الإمارات حول العالم'],
  ['👮', 'شرطي', 'أحمي وطني وأحافظ على أمنه'],
  ['🌱', 'عالم بيئة', 'أحمي صحراءنا وبحرنا وأشجار الغاف'],
  ['🎨', 'فنان', 'أرسم جمال الإمارات وتراثها'],
  ['⚽', 'رياضي', 'أرفع اسم الإمارات في البطولات'],
  ['🔬', 'عالم', 'أكتشف علوماً جديدة تنفع البشرية'],
  ['🎖️', 'جندي', 'أدافع عن وطني بكل فخر']
];
let job = 0;
$('#jobs').innerHTML = JOBS.map(([ic, n], i) => `<button type="button" class="job${i ? '' : ' active'}" data-i="${i}"><span>${ic}</span>${n}</button>`).join('');
$('#jobs').onclick = e => { const b = e.target.closest('.job'); if (!b) return; $$('.job').forEach(x => x.classList.toggle('active', x === b)); job = +b.dataset.i; drawFuture(); };
['fuName', 'fuWish'].forEach(id => $('#' + id).oninput = drawFuture); $('#fuGrade').onchange = drawFuture;
function drawFuture() {
  const cv = $('#futureCv'), c = cv.getContext('2d'), W = cv.width, H = cv.height, [ic, jn, line] = JOBS[job];
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1430'); g.addColorStop(.6, '#1b2d5e'); g.addColorStop(1, '#13214a');
  c.fillStyle = g; c.fillRect(0, 0, W, H); stars(c, W, H * .6, 160, 'rgba(255,255,255,A)');
  // الأرض والتلال
  c.fillStyle = '#e8c98a'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, H - 260); c.quadraticCurveTo(W * .3, H - 380, W * .6, H - 270); c.quadraticCurveTo(W * .85, H - 200, W, H - 300); c.lineTo(W, H); c.fill();
  c.fillStyle = '#d4ad62'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, H - 160); c.quadraticCurveTo(W * .5, H - 260, W, H - 150); c.lineTo(W, H); c.fill();
  // أعمدة العلم
  c.fillStyle = '#ccc'; c.fillRect(W - 190, H - 640, 8, 420); flag(c, W - 182, H - 640, 150, 90);
  // الدائرة والأيقونة
  c.beginPath(); c.arc(W / 2, 420, 220, 0, 7); c.fillStyle = 'rgba(224,184,79,.18)'; c.fill();
  c.beginPath(); c.arc(W / 2, 420, 180, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#e0b84f'; c.stroke();
  c.textAlign = 'center'; c.direction = 'rtl'; c.font = '200px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji"'; c.fillText(ic, W / 2, 490);
  c.fillStyle = '#f5d98a'; c.font = '800 46px "Reem Kufi"'; c.fillText('أنا إماراتي المستقبل', W / 2, 130);
  const nm = $('#fuName').value.trim() || 'اسمي';
  c.fillStyle = '#fff'; fitText(c, nm, W - 200, 96); c.fillText(nm, W / 2, 720);
  if ($('#fuGrade').value) { c.font = '600 34px Cairo'; c.fillStyle = '#cfd8f5'; c.fillText('الصف ' + $('#fuGrade').value, W / 2, 775); }
  c.fillStyle = '#fff'; c.font = '700 48px Cairo'; c.fillText('عندما أكبر سأصبح', W / 2, 860);
  c.fillStyle = '#e0b84f'; fitText(c, jn, W - 200, 92, 900); c.fillText(jn, W / 2, 960);
  c.fillStyle = '#14182b'; const wish = $('#fuWish').value.trim() || line; fitText(c, wish, W - 160, 42, 700); c.fillText(wish, W / 2, H - 150);
  c.font = '600 26px Cairo'; c.fillStyle = '#4a3a10'; c.fillText(`${C.SCHOOL} · عيد الاتحاد الـ55`, W / 2, H - 70);
}
$('#fuDl').onclick = () => dl($('#futureCv'), 'أنا-إماراتي-المستقبل');

/* ---------- لعبة المطابقة ---------- */
const MATCH = {
  // [نص البطاقة الأولى، صورة البطاقة الثانية، تعليق الصورة]
  landmark: [['أبوظبي', 'Sheikh_Zayed_Grand_Mosque_@_Abu_Dhabi_(15856602738).jpg', 'جامع الشيخ زايد'], ['دبي', 'Burj_Khalifa_Dubai,_UAE_at_Sunset_001_by_Eric_Chamchoum.jpg', 'برج خليفة'], ['الشارقة', 'Al_Noor_Mosque_(10).jpg', 'مسجد النور'], ['رأس الخيمة', 'Mountain_view_with_road,_Jebel_Jais,_Ras_al_Khaimah,_UAE.jpg', 'جبل جيس'], ['الفجيرة', 'Al_Bidya_Mosque.jpg', 'مسجد البدية'], ['عجمان', 'Ajman_Museum_Entrance.jpg', 'متحف عجمان'], ['أم القيوين', 'Umm_Al_Quwain_Fort.jpg', 'قلعة أم القيوين']],
  symbol: [['علم الدولة', 'Flag_of_the_United_Arab_Emirates.svg', 'يوم العلم 3 نوفمبر'], ['شعار الدولة', 'Falco_cherrug_cherrug_(Gray,_1834).jpg', 'الصقر'], ['الشجرة الوطنية', 'Al_Ghaf_tree_.jpg', 'الغاف'], ['أول رئيس للدولة', 'Zayed_bin_Sultan_Al_Nahyan.jpg', 'الشيخ زايد'], ['رُفع العلم لأول مرة', 'After_the_flag_raising_ceremony_at_the_Union_House_in_Dubai.jpg', 'دار الاتحاد بدبي'], ['أقدم مسجد قائم', 'Al_Bidya_Mosque.jpg', 'مسجد البدية'], ['أكبر إمارة في الدولة', 'Sheikh_Zayed_Grand_Mosque_@_Abu_Dhabi_(15856602738).jpg', 'أبوظبي']]
};
const MIMG = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=420`;
const M_BACK = '<span class="m-back"><span class="mini-flag"><i></i><b></b><b></b><b></b></span><small>55</small></span>';
let mState = {};
function newMatch() {
  clearInterval(mState.timer);
  const pairs = [...MATCH[$('#mMode').value]].sort(() => Math.random() - .5).slice(0, 6);
  const cards = pairs.flatMap((p, i) => [{ k: i, t: p[0], s: '', kind: 'a' }, { k: i, t: p[2], s: p[1], kind: 'b' }]).sort(() => Math.random() - .5);
  mState = { open: [], pairs: 0, moves: 0, sec: 0, lock: false, started: false };
  $('#mTot').textContent = pairs.length; $('#mPairs').textContent = 0; $('#mMoves').textContent = 0; $('#mTime').textContent = 0;
  $('#mGrid').innerHTML = cards.map(cd => `<button class="mcard" data-k="${cd.k}">${M_BACK}<span class="m-front ${cd.kind}">${cd.s
    ? `<img src="${MIMG(cd.s)}" alt="${cd.t}"><b class="cap">${cd.t}</b>`
    : `<b>${cd.t}</b>`}</span></button>`).join('');
}
$('#mGrid').onclick = e => {
  const b = e.target.closest('.mcard'); if (!b || mState.lock || b.classList.contains('flip')) return;
  if (!mState.started) { mState.started = true; mState.timer = setInterval(() => $('#mTime').textContent = ++mState.sec, 1000); }
  b.classList.add('flip'); mState.open.push(b);
  if (mState.open.length < 2) return;
  const [x, y] = mState.open; mState.moves++; $('#mMoves').textContent = mState.moves;
  if (x.dataset.k === y.dataset.k) {
    x.classList.add('done'); y.classList.add('done'); mState.open = []; mState.pairs++; $('#mPairs').textContent = mState.pairs;
    if (mState.pairs === +$('#mTot').textContent) { clearInterval(mState.timer); fireworks(5); toast(`🏆 أحسنتم! أنهيتم اللعبة في ${mState.moves} محاولة و${mState.sec} ثانية`); }
  } else {
    mState.lock = true;
    setTimeout(() => { x.classList.remove('flip'); y.classList.remove('flip'); mState.open = []; mState.lock = false; }, 900);
  }
};
$('#mNew').onclick = newMatch; $('#mMode').onchange = newMatch; newMatch();

/* ---------- لوحة تلوين العلم ---------- */
const COLORS = [['#E4002B', 'أحمر'], ['#00843D', 'أخضر'], ['#ffffff', 'أبيض'], ['#000000', 'أسود'], ['#1e6fd9', 'أزرق'], ['#f5c400', 'أصفر'], ['#8e44ad', 'بنفسجي'], ['#ff8c1a', 'برتقالي']];
const RIGHT = { red: '#E4002B', green: '#00843D', white: '#ffffff', black: '#000000' };
let paint = COLORS[0][0];
$('#palette').innerHTML = COLORS.map(([c, n], i) => `<button class="sw${i ? '' : ' active'}" data-c="${c}" style="background:${c}" title="${n}" aria-label="${n}"></button>`).join('');
$('#palette').onclick = e => { const b = e.target.closest('.sw'); if (!b) return; $$('.sw').forEach(x => x.classList.toggle('active', x === b)); paint = b.dataset.c; };
const resetFlag = () => { $$('.cpart').forEach(p => { p.setAttribute('fill', '#f4f1ea'); p.dataset.c = ''; }); $('#colFb').textContent = ''; };
$('#colorFlag').addEventListener('click', e => {
  const p = e.target.closest('.cpart'); if (!p) return;
  p.setAttribute('fill', paint); p.dataset.c = paint;
  p.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 300 });
  if ($$('.cpart').every(x => x.dataset.c === RIGHT[x.dataset.part])) { $('#colFb').textContent = '🎉 رائع! لوّنتم علم الإمارات بشكل صحيح'; fireworks(4); }
});
$('#colCheck').onclick = () => {
  const parts = $$('.cpart'), empty = parts.filter(p => !p.dataset.c).length, wrong = parts.filter(p => p.dataset.c && p.dataset.c !== RIGHT[p.dataset.part]).length;
  $('#colFb').textContent = empty ? `باقي ${empty} ${empty > 2 ? 'أجزاء' : 'جزء'} بدون لون 🖍️` : wrong ? `هناك ${wrong} ${wrong > 2 ? 'أجزاء' : 'جزء'} بلون غير صحيح، حاولوا مرة أخرى 💪` : '🎉 رائع! لوّنتم علم الإمارات بشكل صحيح';
  if (!empty && !wrong) fireworks(4);
};
$('#colReset').onclick = resetFlag; resetFlag();
$('#colDl').onclick = () => {
  const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 900; const c = cv.getContext('2d');
  c.fillStyle = '#fbf8f2'; c.fillRect(0, 0, 1200, 900);
  const map = { red: [0, 0, 1, 3], green: [1, 0, 3, 1], white: [1, 1, 3, 1], black: [1, 2, 3, 1] };
  $$('.cpart').forEach(p => { const [x, y, w, h] = map[p.dataset.part]; c.fillStyle = p.dataset.c || '#f4f1ea'; c.fillRect(150 + x * 225, 150 + y * 180, w * 225, h * 180); });
  c.strokeStyle = '#14182b'; c.lineWidth = 6; c.strokeRect(150, 150, 900, 540);
  c.fillStyle = '#14182b'; c.textAlign = 'center'; c.direction = 'rtl'; c.font = '800 54px Cairo'; c.fillText('لوّنتُ علم وطني', 600, 100);
  c.font = '600 30px Cairo'; c.fillText(`${C.SCHOOL} · عيد الاتحاد الـ55`, 600, 790);
  dl(cv, 'علم-الإمارات-بألواني');
};

/* ---------- المسابقة ---------- */
const Q = [
  ['في أي يوم أُعلن قيام دولة الإمارات العربية المتحدة؟', ['2 ديسمبر 1971', '10 فبراير 1972', '18 فبراير 1968'], 0],
  ['كم عدد الإمارات التي أعلنت الاتحاد يوم 2 ديسمبر 1971؟', ['سبع إمارات', 'ست إمارات', 'خمس إمارات'], 1],
  ['أي إمارة انضمت إلى الاتحاد في 10 فبراير 1972؟', ['الفجيرة', 'عجمان', 'رأس الخيمة'], 2],
  ['من هو أول رئيس لدولة الإمارات؟', ['الشيخ زايد بن سلطان آل نهيان', 'الشيخ راشد بن سعيد آل مكتوم', 'الشيخ صقر بن محمد القاسمي'], 0],
  ['ما هي عاصمة دولة الإمارات؟', ['دبي', 'أبوظبي', 'الشارقة'], 1],
  ['ما الشجرة الوطنية لدولة الإمارات؟', ['النخلة', 'السدر', 'الغاف'], 2],
  ['ما اسم المسبار الإماراتي الذي وصل إلى المريخ؟', ['مسبار الأمل', 'مسبار زايد', 'مسبار الاتحاد'], 0],
  ['متى نحتفل بيوم العلم؟', ['3 نوفمبر', '2 ديسمبر', '10 فبراير'], 0],
  ['في أي إمارة رُفع علم الاتحاد لأول مرة (دار الاتحاد)؟', ['أبوظبي', 'الشارقة', 'دبي'], 2],
  ['من كان أول نائب لرئيس الدولة؟', ['الشيخ راشد بن سعيد آل مكتوم', 'الشيخ سلطان بن محمد القاسمي', 'الشيخ حمد بن محمد الشرقي'], 0]
];
let qi = 0, qRes = [], qOrder = [];
function startQuiz() { qi = 0; qRes = []; qOrder = Q.map((_, i) => i).sort(() => Math.random() - .5); $('#qTot').textContent = Q.length; renderQ(); }
function renderQ() {
  $('#dots').innerHTML = Q.map((_, i) => `<i class="${qRes[i] === true ? 'ok' : qRes[i] === false ? 'no' : i === qi ? 'cur' : ''}"></i>`).join('');
  if (qi >= Q.length) {
    const s = qRes.filter(Boolean).length;
    $('.quiz .q-top').style.display = 'none';
    $('#qText').innerHTML = `<div class="q-result"><div class="big">${s} / ${Q.length}</div>${s === Q.length ? '🏆 علامة كاملة! أنتم سفراء الاتحاد' : s >= 8 ? '🌟 رائع! معلوماتكم عن وطنكم ممتازة' : '💪 أحسنتم! أعيدوا المحاولة لتتعرفوا أكثر على وطنكم'}</div>`;
    $('#qOpts').innerHTML = ''; $('#qFb').textContent = ''; $('#qNext').textContent = 'إعادة التحدّي'; $('#qNext').disabled = false;
    if (s >= 6) fireworks(4); return;
  }
  $('.quiz .q-top').style.display = '';
  const [q, opts, a] = Q[qOrder[qi]];
  $('#qNum').textContent = qi + 1; $('#qText').textContent = q; $('#qFb').textContent = '';
  $('#qNext').disabled = true; $('#qNext').textContent = qi === Q.length - 1 ? 'النتيجة' : 'التالي';
  $('#qOpts').innerHTML = opts.map((o, i) => `<button class="q-opt" data-i="${i}">${o}</button>`).join('');
  $$('.q-opt').forEach(b => b.onclick = () => {
    const ok = +b.dataset.i === a; qRes[qi] = ok;
    $$('.q-opt').forEach((x, i) => { x.disabled = true; if (i === a) x.classList.add('ok'); });
    if (!ok) b.classList.add('no');
    $('#qFb').textContent = ok ? '✅ إجابة صحيحة' : '❌ الإجابة الصحيحة مظلّلة بالأخضر';
    $('#qNext').disabled = false;
    $('#dots').children[qi].className = ok ? 'ok' : 'no';
  });
}
$('#qNext').onclick = () => { if (qi >= Q.length) return startQuiz(); qi++; renderQ(); };
startQuiz();

/* ---------- لوح المشاركات (Padlet) ---------- */
(() => {
  const url = (C.PADLET_URL || '').trim(), box = $('#padletBox');
  if (!url) { box.innerHTML = '<div class="empty light"><div class="ic">🧩</div>سيظهر هنا لوح المشاركات قريباً.</div>'; return; }
  const id = url.split('?')[0].replace(/\/$/, '').split('-').pop();
  $('#padletOpen').href = url; $('#padletOpen').hidden = false;
  box.innerHTML = `<iframe src="https://padlet.com/embed/${id}" title="لوح مشاركات عيد الاتحاد" allow="camera;microphone;geolocation;display-capture;clipboard-write" loading="lazy"></iframe>`;
})();

/* ---------- الألعاب النارية ---------- */
const fx = $('#fx'), ctx = fx.getContext('2d'); let parts = [], running = false;
const sizeFx = () => { fx.width = innerWidth; fx.height = innerHeight; }; sizeFx(); addEventListener('resize', sizeFx);
function fireworks(n = 3) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cols = ['#E4002B', '#00843D', '#ffffff', '#e0b84f', '#f5d98a'];
  for (let k = 0; k < n; k++) setTimeout(() => {
    const x = innerWidth * (.15 + Math.random() * .7), y = innerHeight * (.15 + Math.random() * .35), col = cols[k % cols.length];
    for (let i = 0; i < 70; i++) { const a = Math.PI * 2 * i / 70, s = 2 + Math.random() * 4.5; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 70 + Math.random() * 30, c: Math.random() < .3 ? '#fff' : col }); }
    if (!running) { running = true; loop(); }
  }, k * 320);
}
function loop() {
  ctx.clearRect(0, 0, fx.width, fx.height);
  parts.forEach(p => { p.vy += .05; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.life--;
    ctx.globalAlpha = Math.max(0, p.life / 90); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 2.3, 0, 7); ctx.fill(); });
  ctx.globalAlpha = 1; parts = parts.filter(p => p.life > 0);
  if (parts.length) requestAnimationFrame(loop); else { running = false; ctx.clearRect(0, 0, fx.width, fx.height); }
}

/* ---------- تنبيه ---------- */
function toast(t, err) { const el = $('#toast'); el.textContent = t; el.classList.toggle('err', !!err); el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 3600); }
