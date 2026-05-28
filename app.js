// ============================================================
//  FREEZONE — app.js  (UI rendering + reservation logic)
// ============================================================

const $ = id => document.getElementById(id);
const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
};

// ── Language ──────────────────────────────────────────────────
let currentLang = localStorage.getItem('fz_lang') || 'nl';

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
         (TRANSLATIONS['nl'][key]) || key;
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    el.innerHTML = t(key);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-ph'));
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('fz_lang', lang);
  applyTranslations();
  // re-render dynamic sections in the new language
  $('activitiesGrid').innerHTML  = ''; renderActivities();
  $('tarievenGrid').innerHTML    = ''; renderTarieven();
  $('resInfoTarieven').innerHTML = '';
  $('resInfoExtra').innerHTML    = ''; renderResInfo();
  $('hoursTable').innerHTML      = ''; renderHours();
  $('contactInfo').innerHTML     = ''; renderContact();
  renderFootball(_activeSportDay);
  calculatePrice();
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// ── Navbar scroll ─────────────────────────────────────────────
window.addEventListener('scroll', () => {
  $('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

// ── Hamburger ─────────────────────────────────────────────────
$('hamburger').addEventListener('click', () => {
  const nav = document.querySelector('.nav-links');
  const open = nav.style.display === 'flex';
  Object.assign(nav.style, {
    display:         open ? 'none' : 'flex',
    flexDirection:   'column',
    position:        'absolute',
    top:             '60px',
    right:           '24px',
    background:      '#1a1a1a',
    border:          '1px solid #2e2e2e',
    padding:         '16px 24px',
    gap:             '16px'
  });
});

// ── Stats ─────────────────────────────────────────────────────
function renderStats() {
  const wrap = $('statCards');
  DB.stats.forEach(s => {
    const card = el('div', 'stat-card');
    card.innerHTML = `<div class="stat-num">${s.num}</div><div class="stat-label">${s.label}</div>`;
    wrap.appendChild(card);
  });
}

// ── Hours ─────────────────────────────────────────────────────
function renderHours() {
  const table   = $('hoursTable');
  const todayJs = new Date().getDay();
  DB.hours.forEach(h => {
    const isToday  = h.jsDay === todayJs;
    const dayLabel = currentLang === 'en' ? h.dayEn : h.day;
    const todayTxt = currentLang === 'en' ? '(today)' : '(vandaag)';
    const row = el('tr', 'hours-row' + (isToday ? ' today' : ''));
    row.innerHTML = `
      <td class="hours-day">${dayLabel}${isToday ? ` <em>${todayTxt}</em>` : ''}</td>
      <td class="hours-time">${h.open} – ${h.close}</td>`;
    table.appendChild(row);
    if (isToday) {
      $('todayHours').textContent = `${h.open} – ${h.close}`;
      $('todayLabel').textContent = `${dayLabel} ${currentLang === 'en' ? 'open' : 'open'}`;
    }
  });
}

// ── Contact ───────────────────────────────────────────────────
function renderContact() {
  const c = DB.contact;
  $('contactInfo').innerHTML = `
    <div class="contact-item">
      <div class="contact-icon">📍</div>
      <div><div class="contact-label">${t('contact.address')}</div><div class="contact-value">${c.address}</div></div>
    </div>
    <div class="contact-item">
      <div class="contact-icon">📞</div>
      <div><div class="contact-label">${t('contact.phone')}</div><div class="contact-value"><a href="${c.phoneHref}">${c.phone}</a></div></div>
    </div>
    <div class="contact-item">
      <div class="contact-icon">🌐</div>
      <div><div class="contact-label">${t('contact.website')}</div><div class="contact-value"><a href="https://${c.website}" target="_blank">${c.website}</a></div></div>
    </div>
    <div class="contact-item">
      <div class="contact-icon">📱</div>
      <div><div class="contact-label">${t('contact.social')}</div>
        <div class="contact-value">
          <a href="${c.facebook}" target="_blank">Facebook</a> &nbsp;·&nbsp;
          <a href="${c.instagram}" target="_blank">Instagram @freezonepoolcafe</a>
        </div>
      </div>
    </div>`;
}

// ── Activities ────────────────────────────────────────────────
function renderActivities() {
  const grid = $('activitiesGrid');
  DB.activities.forEach(a => {
    const name = currentLang === 'en' && a.nameEn ? a.nameEn : a.name;
    const desc = currentLang === 'en' && a.descEn ? a.descEn : a.desc;
    const card = el('div', 'activity-card');
    card.innerHTML = `
      <span class="activity-icon">${a.icon}</span>
      <div class="activity-name">${name}</div>
      <p class="activity-desc">${desc}</p>
      <div class="activity-bg">${a.icon}</div>`;
    grid.appendChild(card);
  });
}

// ── Tarieven ──────────────────────────────────────────────────
function renderTarieven() {
  const grid = $('tarievenGrid');
  const en   = currentLang === 'en';
  DB.tarieven.forEach(tr => {
    const card = el('div', 'tarief-card' + (tr.featured ? ' featured' : ''));
    const badge = en && tr.badgeEn ? tr.badgeEn : tr.badge;
    card.innerHTML = `
      ${badge ? `<div class="tarief-badge">${badge}</div>` : ''}
      <div class="tarief-time">${en && tr.timeEn ? tr.timeEn : tr.time}</div>
      <div class="tarief-price">€${tr.price}<span>/${en ? 'hr' : tr.unit}</span></div>
      <p class="tarief-desc">${en && tr.descEn ? tr.descEn : tr.desc}</p>
      <div class="tarief-extra">${en && tr.extraEn ? tr.extraEn : tr.extra}</div>`;
    grid.appendChild(card);
  });
}

// ── Beers ─────────────────────────────────────────────────────
function renderBeers() {
  const track = $('beerTrack');
  const grid  = $('beerGrid');
  const all   = [...DB.beers, ...DB.beers];
  all.forEach((b, i) => {
    const item = el('div', 'beer-item');
    item.innerHTML = `${b.name} <span class="pct">${b.abv}</span>`;
    track.appendChild(item);
    if (i < all.length - 1) track.appendChild(el('div', 'beer-dot'));
  });
  DB.beers.slice(0, 8).forEach(b => {
    const card = el('div', 'beer-card');
    card.innerHTML = `
      <span class="beer-flag">${b.flag}</span>
      <div class="beer-name">${b.name}</div>
      <div class="beer-origin">${b.origin}</div>
      <div class="beer-abv">${b.abv}</div>`;
    grid.appendChild(card);
  });
}

// ── Football schedule ─────────────────────────────────────────
let _activeSportDay = 0;

function getDateRange(daysAhead) {
  const from = new Date();
  from.setHours(0,0,0,0);
  const to = new Date(from);
  if (daysAhead === 7) to.setDate(to.getDate() + 7);
  else to.setDate(to.getDate() + daysAhead);
  return {
    from: from.toISOString().split('T')[0],
    to:   to.toISOString().split('T')[0]
  };
}

async function fetchLiveMatches(dateFrom, dateTo) {
  const cfg = FOOTBALL_CONFIG;
  if (!cfg.apiKey || cfg.apiKey === 'YOUR_API_KEY') return null;
  try {
    const url = `https://api.football-data.org/v4/matches?dateFrom=${dateFrom}&dateTo=${dateTo}`;
    const res  = await fetch(url, { headers: { 'X-Auth-Token': cfg.apiKey } });
    if (!res.ok) return null;
    const data = await res.json();
    // filter by configured competitions
    return (data.matches || []).filter(m =>
      cfg.competitions.includes(m.competition?.code)
    );
  } catch(e) {
    console.warn('Football API error:', e);
    return null;
  }
}

function matchStatus(m) {
  const s = m.status || '';
  if (s === 'IN_PLAY' || s === 'PAUSED')   return { label: t('sport.live'),     cls: 'status-live' };
  if (s === 'FINISHED')                     return { label: t('sport.finished'), cls: 'status-done' };
  if (s === 'TIMED' || s === 'SCHEDULED') {
    const kickoff = new Date(m.utcDate);
    const diff    = (kickoff - Date.now()) / 60000;
    if (diff > 0 && diff < 60) return { label: t('sport.soon'), cls: 'status-soon' };
  }
  return null;
}

function scoreDisplay(m) {
  const s = m.score;
  if (!s) return null;
  if (m.status === 'FINISHED' || m.status === 'IN_PLAY' || m.status === 'PAUSED') {
    const h = s.fullTime?.home ?? s.halfTime?.home ?? '—';
    const a = s.fullTime?.away ?? s.halfTime?.away ?? '—';
    return `${h} – ${a}`;
  }
  return null;
}

function fmtMatchDate(dateObj) {
  const locale = currentLang === 'en' ? 'en-GB' : 'nl-NL';
  const today  = new Date(); today.setHours(0,0,0,0);
  const d      = new Date(dateObj); d.setHours(0,0,0,0);
  const diff   = Math.round((d - today) / 86400000);
  if (diff === 0) return currentLang === 'en' ? 'Today'    : 'Vandaag';
  if (diff === 1) return currentLang === 'en' ? 'Tomorrow' : 'Morgen';
  return dateObj.toLocaleDateString(locale, { weekday:'long', day:'numeric', month:'long' });
}

function renderMatchCard(match, isApiMatch) {
  const card = document.createElement('div');
  card.className = 'match-card';

  if (isApiMatch) {
    const kickoff   = new Date(match.utcDate);
    const timeStr   = kickoff.toLocaleTimeString('nl-NL', { hour:'2-digit', minute:'2-digit' });
    const dateLabel = fmtMatchDate(kickoff);
    const status    = matchStatus(match);
    const score     = scoreDisplay(match);
    const comp      = match.competition?.name || '';
    const homeTeam  = match.homeTeam?.shortName || match.homeTeam?.name || '—';
    const awayTeam  = match.awayTeam?.shortName || match.awayTeam?.name || '—';
    const homeCrest = match.homeTeam?.crest
      ? `<img src="${match.homeTeam.crest}" class="team-crest" alt="${homeTeam}" onerror="this.style.display='none'">`
      : '⚽';
    const awayCrest = match.awayTeam?.crest
      ? `<img src="${match.awayTeam.crest}" class="team-crest" alt="${awayTeam}" onerror="this.style.display='none'">`
      : '⚽';

    card.innerHTML = `
      <div class="match-header">
        <div class="match-comp">${comp}</div>
        <div class="match-date-label">📅 ${dateLabel} · ${timeStr}</div>
      </div>
      <div class="match-teams">
        <div class="match-team">
          <div class="match-crest">${homeCrest}</div>
          <div class="match-name">${homeTeam}</div>
        </div>
        <div class="match-center">
          ${score
            ? `<div class="match-score">${score}</div>`
            : `<div class="match-time">${timeStr}</div>`}
          ${status ? `<div class="match-status ${status.cls}">${status.label}</div>` : ''}
        </div>
        <div class="match-team">
          <div class="match-crest">${awayCrest}</div>
          <div class="match-name">${awayTeam}</div>
        </div>
      </div>`;
  } else {
    // manual schedule entry
    const dateObj   = new Date(match.date + 'T12:00:00');
    const dateLabel = fmtMatchDate(dateObj);
    card.innerHTML = `
      <div class="match-header">
        <div class="match-comp">${match.flag || '🏆'} ${match.competition}</div>
        <div class="match-date-label">📅 ${dateLabel} · ${match.time}</div>
      </div>
      <div class="match-teams">
        <div class="match-team">
          <div class="match-crest">⚽</div>
          <div class="match-name">${match.home}</div>
        </div>
        <div class="match-center">
          <div class="match-time">${match.time}</div>
        </div>
        <div class="match-team">
          <div class="match-crest">⚽</div>
          <div class="match-name">${match.away}</div>
        </div>
      </div>`;
  }
  return card;
}

async function renderFootball(daysAhead = 0) {
  _activeSportDay = daysAhead;
  const grid = $('matchesGrid');
  grid.innerHTML = `<div class="matches-loading">⚽ ${currentLang === 'en' ? 'Loading matches...' : 'Wedstrijden laden...'}</div>`;

  // Update tab active state
  document.querySelectorAll('.sport-tab').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.day) === daysAhead);
  });

  const { from, to } = getDateRange(daysAhead);

  // Try live API first
  const apiMatches = await fetchLiveMatches(from, to);

  if (apiMatches && apiMatches.length > 0) {
    grid.innerHTML = '';
    // Sort by time
    apiMatches
      .sort((a, b) => new Date(a.utcDate) - new Date(b.utcDate))
      .forEach(m => grid.appendChild(renderMatchCard(m, true)));
    return;
  }

  // Fallback: manual schedule
  const manual = DB.footballSchedule.filter(m => m.date >= from && m.date <= to);
  grid.innerHTML = '';
  if (!manual.length) {
    grid.innerHTML = `<p class="no-matches">${t('sport.no_matches')}</p>`;
    return;
  }
  manual
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .forEach(m => grid.appendChild(renderMatchCard(m, false)));
}

// Sport tab click
document.addEventListener('click', e => {
  const tab = e.target.closest('.sport-tab');
  if (tab) renderFootball(parseInt(tab.dataset.day));
});

// Auto-refresh live scores every 60 seconds
setInterval(() => {
  if (_activeSportDay === 0) renderFootball(0);
}, 60000);

// ── Reservation sidebar ───────────────────────────────────────
function renderResInfo() {
  const en = currentLang === 'en';
  const buildList = (id, data) => {
    const ul = $(id);
    data.forEach(item => {
      const lbl = en && item.labelEn ? item.labelEn : item.label;
      const val = en && item.valueEn ? item.valueEn : item.value;
      ul.appendChild(el('li', '', `${lbl} <span>${val}</span>`));
    });
  };
  buildList('resInfoTarieven', DB.resInfoTarieven);
  buildList('resInfoExtra',    DB.resInfoExtra);
}

// ── Time slots ────────────────────────────────────────────────
function renderTimeSlots() {
  const sel = $('resTime');
  DB.timeSlots.forEach(t => {
    const opt = document.createElement('option');
    opt.value = opt.textContent = t;
    sel.appendChild(opt);
  });
}

// ── Table buttons ─────────────────────────────────────────────
function renderTables(bookedTafels = []) {
  const wrap = $('tableSelect');
  wrap.innerHTML = '';
  DB.tables.forEach(t => {
    const btn = el('button', 'table-btn');
    btn.type        = 'button';
    btn.textContent = t.id;
    if (bookedTafels.includes(t.id)) {
      btn.classList.add('taken');
      btn.title = 'Al gereserveerd';
    } else {
      btn.addEventListener('click', () => {
        wrap.querySelectorAll('.table-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        calculatePrice();
      });
    }
    wrap.appendChild(btn);
  });
}

// ── Price calculator ──────────────────────────────────────────
function calculatePrice() {
  const time    = $('resTime').value;
  const duur    = $('resDuur').value;
  const preview = $('pricePreview');
  if (!time || !duur) { preview.classList.remove('show'); return; }
  const hour  = parseInt(time.split(':')[0]);
  const rate  = hour < 19 ? 9 : 11;
  const duurMap = { '1 uur': 1, '1,5 uur': 1.5, '2 uur': 2, '2,5 uur': 2.5, '3 uur': 3 };
  const hours = duurMap[duur] || 1;
  const total = (rate * hours).toFixed(2).replace('.', ',');
  preview.innerHTML = `💶 Geschatte kosten: <strong>€${total}</strong> (${duur} × €${rate}/uur voor ${time})`;
  preview.classList.add('show');
}

$('resTime').addEventListener('change', () => { updateTafelAvailability(); calculatePrice(); });
$('resDuur').addEventListener('change', calculatePrice);

async function updateTafelAvailability() {
  const date = $('resDate').value;
  const time = $('resTime').value;
  if (!date || !time) return;
  const booked = await ReservationDB.getTafelsByDateAndTime(date, time);
  renderTables(booked);
}

$('resDate').addEventListener('change', updateTafelAvailability);

// ── Email ─────────────────────────────────────────────────────
function initEmail() {
  const cfg = EMAIL_CONFIG;
  if (cfg.publicKey && cfg.publicKey !== 'YOUR_PUBLIC_KEY' && typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: cfg.publicKey });
  }
}

function fmtDateNL(str) {
  if (!str) return '';
  const days   = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
  const months = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
  const d = new Date(str + 'T12:00:00');
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

async function sendEmails(entry) {
  const cfg = EMAIL_CONFIG;
  if (!cfg.publicKey || cfg.publicKey === 'YOUR_PUBLIC_KEY' || typeof emailjs === 'undefined') return;
  const cancelUrl = `${cfg.siteUrl}/cancel.html?id=${entry.id}&token=${entry.cancelToken}`;
  const params = {
    to_name:    `${entry.firstName} ${entry.lastName}`,
    to_email:   entry.email,
    date:       fmtDateNL(entry.date),
    time:       entry.time,
    duur:       entry.duur,
    tafel:      entry.tafel ? `Tafel ${entry.tafel}` : 'Geen voorkeur',
    spelers:    entry.spelers,
    phone:      entry.phone   || '—',
    remarks:    entry.remarks || '—',
    cancel_url: cancelUrl
  };
  try {
    await emailjs.send(cfg.serviceId, cfg.templateCustomer, params);
    await emailjs.send(cfg.serviceId, cfg.templateManager, { ...params, to_email: cfg.managerEmail });
  } catch (err) {
    console.warn('Email kon niet worden verzonden:', err);
  }
}

// ── Form submit ───────────────────────────────────────────────
$('resForm').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = document.querySelector('.form-submit');
  btn.disabled    = true;
  btn.textContent = 'Even geduld...';

  const selectedTable = document.querySelector('.table-btn.selected');
  const entry = {
    firstName: $('fNaam').value,
    lastName:  $('lNaam').value,
    email:     $('email').value,
    phone:     $('phone').value,
    date:      $('resDate').value,
    time:      $('resTime').value,
    duur:      $('resDuur').value,
    spelers:   $('resSpelers').value,
    tafel:     selectedTable ? parseInt(selectedTable.textContent) : null,
    remarks:   $('remarks').value
  };

  const saved = await ReservationDB.save(entry);
  await sendEmails(saved);

  btn.disabled    = false;
  btn.textContent = 'Bevestig reservering →';
  $('resForm').style.display = 'none';
  $('successMsg').classList.add('show');
  updateTafelAvailability();
});

// ── Reset form ────────────────────────────────────────────────
function resetForm() {
  $('resForm').reset();
  $('resForm').style.display = 'block';
  $('successMsg').classList.remove('show');
  $('pricePreview').classList.remove('show');
  renderTables();
}

// ── Min date ──────────────────────────────────────────────────
function setMinDate() {
  const today = new Date().toISOString().split('T')[0];
  $('resDate').min   = today;
  $('resDate').value = today;
}

// ── Gallery ───────────────────────────────────────────────────
const GALLERY_PHOTOS = Array.from({length: 17}, (_, i) => `images/photo-${String(i+1).padStart(2,'0')}.jpeg`);
let _lbIndex = 0;

function openLightbox(idx) {
  _lbIndex = idx;
  $('lbImg').src     = GALLERY_PHOTOS[_lbIndex];
  $('lbCounter').textContent = `${_lbIndex + 1} / ${GALLERY_PHOTOS.length}`;
  $('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  $('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function lbMove(dir) {
  _lbIndex = (_lbIndex + dir + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
  $('lbImg').src     = GALLERY_PHOTOS[_lbIndex];
  $('lbCounter').textContent = `${_lbIndex + 1} / ${GALLERY_PHOTOS.length}`;
}

function renderGallery() {
  const grid = $('galleryGrid');
  if (!grid) return;
  grid.innerHTML = '';
  GALLERY_PHOTOS.forEach((src, idx) => {
    const item = el('div', 'gallery-item');
    const img  = document.createElement('img');
    img.src   = src;
    img.alt   = `Freezone Pool Café foto ${idx + 1}`;
    img.loading = 'lazy';
    item.appendChild(img);
    item.addEventListener('click', () => openLightbox(idx));
    grid.appendChild(item);
  });

  // Lightbox controls
  $('lbClose').onclick = closeLightbox;
  $('lbPrev').onclick  = () => lbMove(-1);
  $('lbNext').onclick  = () => lbMove(1);
  $('lightbox').addEventListener('click', e => { if (e.target === $('lightbox')) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!$('lightbox').classList.contains('open')) return;
    if (e.key === 'ArrowLeft')  lbMove(-1);
    if (e.key === 'ArrowRight') lbMove(1);
    if (e.key === 'Escape')     closeLightbox();
  }, { passive: true });
}

// ── Init ──────────────────────────────────────────────────────
async function init() {
  initEmail();
  setMinDate();
  applyTranslations();
  renderStats();
  renderHours();
  renderContact();
  renderActivities();
  renderTarieven();
  renderBeers();
  renderResInfo();
  renderTimeSlots();
  renderTables();
  renderGallery();
  await renderFootball(0);
}

init();
