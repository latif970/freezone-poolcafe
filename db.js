// ============================================================
//  FREEZONE DATABASE — db.js
//  Edit content (hours, beers, prices) in the sections below.
//  Edit credentials in EMAIL_CONFIG and SUPABASE_CONFIG.
// ============================================================

// ── SUPABASE CONFIG ──────────────────────────────────────────
// 1. Go to https://supabase.com → create FREE account + project
// 2. Go to SQL Editor and run the SQL in setup.sql
// 3. Go to Project Settings → API and copy your keys below
const SUPABASE_CONFIG = {
  url:     'YOUR_SUPABASE_URL',      // e.g. https://xxxx.supabase.co
  anonKey: 'YOUR_SUPABASE_ANON_KEY'  // long key starting with eyJ...
};

// ── FOOTBALL CONFIG ──────────────────────────────────────────
// 1. Go to https://www.football-data.org → register FREE account
// 2. Copy your API token and paste below
// 3. Leave as 'YOUR_API_KEY' to use manual schedule only
const FOOTBALL_CONFIG = {
  apiKey: 'YOUR_API_KEY',
  // Which competitions to show (free tier supports all of these)
  competitions: ['DED','PL','CL','EL','BL1','SA','PD','FL1'],
  // competitions: DED=Eredivisie, PL=Premier League, CL=Champions League,
  //               EL=Europa League, BL1=Bundesliga, SA=Serie A,
  //               PD=La Liga, FL1=Ligue 1
};

// ── EMAIL CONFIG ─────────────────────────────────────────────
// 1. Go to https://emailjs.com → create FREE account
// 2. Add an Email Service (Gmail / Outlook)
// 3. Create TWO templates (see README or comments below)
// 4. Fill in your keys
const EMAIL_CONFIG = {
  publicKey:        'YOUR_PUBLIC_KEY',
  serviceId:        'YOUR_SERVICE_ID',
  templateCustomer: 'YOUR_CUSTOMER_TEMPLATE_ID',
  templateManager:  'YOUR_MANAGER_TEMPLATE_ID',
  managerEmail:     'info@poolcafeleeuwarden.nl',
  siteUrl:          'https://yourwebsite.nl'
};
// Template variables: {{to_name}} {{to_email}} {{date}} {{time}}
// {{duur}} {{tafel}} {{spelers}} {{phone}} {{remarks}} {{cancel_url}}

// ── TRANSLATIONS ─────────────────────────────────────────────
const TRANSLATIONS = {
  nl: {
    'nav.activities': 'Activiteiten', 'nav.photos': "Foto's", 'nav.sport': 'Sport', 'nav.pricing': 'Tarieven',
    'nav.beers': 'Bieren', 'nav.info': 'Info', 'nav.reserve': 'Reserveer',
    'res.reserve': 'Reserveren',
    'hero.bier': 'Bier.', 'hero.today': 'Vandaag open',
    'hero.desc': "Leeuwarden's finest pool café. Zeven professionele tafels, meer dan 75 speciaalbieren en een darthoek voor echte liefhebbers.",
    'hero.btn1': 'Reserveer een tafel', 'hero.btn2': 'Ontdek meer',
    'act.tag': 'Wat we bieden', 'act.title': 'Alles voor een<br>goede avond',
    'price.tag': 'Pooltarieven', 'price.title': 'Eerlijke<br>prijzen',
    'price.desc': 'Geen verrassingen. Duidelijke tarieven per uur voor een pooltafel.',
    'beer.tag': 'Biermenu', 'beer.title': '75+ bieren<br>wereldwijd',
    'beer.desc': 'Van Nederlandse klassiekers tot Amerikaanse craft brouwerijen.',
    'info.tag': 'Info & Contact', 'info.title': 'Kom langs',
    'res.tag': 'Online reserveren', 'res.title': 'Reserveer<br>je tafel',
    'res.intro': 'Geen gedoe aan de deur. Reserveer je pooltafel online en kom zorgeloos genieten.',
    'res.h3a': 'Tarieven', 'res.h3b': 'Reserveringsinfo',
    'form.title': 'Reserveringsformulier',
    'form.fname': 'Voornaam', 'form.fname.ph': 'Jan',
    'form.lname': 'Achternaam', 'form.lname.ph': 'de Vries',
    'form.email': 'E-mail', 'form.phone': 'Telefoon',
    'form.date': 'Datum', 'form.time': 'Aankomsttijd', 'form.time.ph': 'Kies tijd...',
    'form.dur': 'Speelduur', 'form.dur.ph': 'Kies duur...',
    'form.players': 'Aantal spelers', 'form.players.ph': 'Kies...',
    'form.table': 'Kies een tafel (optioneel)',
    'form.hint': 'Rood = al gereserveerd op dit tijdstip',
    'form.remarks': 'Opmerkingen',
    'form.remarks.ph': 'Bijv. student (voor korting), of speciale wensen...',
    'form.submit': 'Bevestig reservering →',
    'success.title': '✓ Reservering ontvangen!',
    'success.msg': 'We sturen een bevestiging naar je e-mailadres. Tot snel bij Freezone!',
    'success.btn': 'Nieuwe reservering',
    'bookings.title': '📋 Bestaande reserveringen (vandaag)',
    'footer.desc': "Leeuwarden's gezelligste pool café. Kom voor een potje pool, een goed biertje, of gewoon een leuke avond uit.",
    'footer.nav': 'Navigatie', 'footer.contact': 'Contact',
    'footer.copy': '© 2026 Poolcafé Freezone Leeuwarden',
    'sport.tag': 'Live op de schermen', 'sport.title': 'Vandaag<br>live',
    'sport.desc': 'Kijk mee op onze grote schermen met een koud biertje erbij.',
    'sport.today': 'Vandaag', 'sport.tomorrow': 'Morgen', 'sport.week': 'Deze week',
    'sport.no_matches': 'Geen wedstrijden gepland voor deze dag.',
    'sport.live': 'LIVE', 'sport.finished': 'Afgelopen', 'sport.soon': 'Zo beginnen',
    'contact.address': 'Adres', 'contact.phone': 'Telefoon',
    'contact.website': 'Website', 'contact.social': 'Social',
    'hours.closed': 'Gesloten', 'hours.today': '(vandaag)',
    'price.unit': 'uur', 'price.loading': 'Laden...',
    'map.route': 'Route plannen →',
    'gallery.tag': 'Sfeer & locatie', 'gallery.title': 'Beleef<br>Freezone',
    'gallery.desc': 'Een kijkje achter de deur. Zeven pooltafels, darthoek en het beste biermenu van Leeuwarden.',
  },
  en: {
    'nav.activities': 'Activities', 'nav.photos': 'Photos', 'nav.sport': 'Sport', 'nav.pricing': 'Pricing',
    'nav.beers': 'Beers', 'nav.info': 'Info', 'nav.reserve': 'Reserve',
    'res.reserve': 'Reserve',
    'hero.bier': 'Beer.', 'hero.today': 'Open today',
    'hero.desc': "Leeuwarden's finest pool café. Seven professional tables, over 75 craft beers and a darts corner for real enthusiasts.",
    'hero.btn1': 'Reserve a table', 'hero.btn2': 'Discover more',
    'act.tag': 'What we offer', 'act.title': 'Everything for a<br>great evening',
    'price.tag': 'Pool rates', 'price.title': 'Fair<br>prices',
    'price.desc': 'No surprises. Clear hourly rates for a pool table.',
    'beer.tag': 'Beer menu', 'beer.title': '75+ beers<br>worldwide',
    'beer.desc': 'From Dutch classics to American craft breweries.',
    'info.tag': 'Info & Contact', 'info.title': 'Visit us',
    'res.tag': 'Book online', 'res.title': 'Reserve<br>your table',
    'res.intro': 'No hassle at the door. Book your pool table online and enjoy a worry-free evening.',
    'res.h3a': 'Rates', 'res.h3b': 'Booking info',
    'form.title': 'Reservation form',
    'form.fname': 'First name', 'form.fname.ph': 'John',
    'form.lname': 'Last name', 'form.lname.ph': 'Smith',
    'form.email': 'E-mail', 'form.phone': 'Phone',
    'form.date': 'Date', 'form.time': 'Arrival time', 'form.time.ph': 'Choose time...',
    'form.dur': 'Play duration', 'form.dur.ph': 'Choose duration...',
    'form.players': 'Number of players', 'form.players.ph': 'Choose...',
    'form.table': 'Choose a table (optional)',
    'form.hint': 'Red = already reserved at this time',
    'form.remarks': 'Remarks',
    'form.remarks.ph': 'E.g. student (for discount), or special requests...',
    'form.submit': 'Confirm reservation →',
    'success.title': '✓ Reservation received!',
    'success.msg': "We'll send a confirmation to your email address. See you soon at Freezone!",
    'success.btn': 'New reservation',
    'bookings.title': '📋 Existing reservations (today)',
    'footer.desc': "Leeuwarden's cosiest pool café. Come for a game of pool, a great beer, or just a fun night out.",
    'footer.nav': 'Navigation', 'footer.contact': 'Contact',
    'footer.copy': '© 2026 Pool Café Freezone Leeuwarden',
    'sport.tag': 'Live on the screens', 'sport.title': 'Today<br>live',
    'sport.desc': 'Watch along on our big screens with a cold beer.',
    'sport.today': 'Today', 'sport.tomorrow': 'Tomorrow', 'sport.week': 'This week',
    'sport.no_matches': 'No matches scheduled for this day.',
    'sport.live': 'LIVE', 'sport.finished': 'Finished', 'sport.soon': 'Starting soon',
    'contact.address': 'Address', 'contact.phone': 'Phone',
    'contact.website': 'Website', 'contact.social': 'Social',
    'hours.closed': 'Closed', 'hours.today': '(today)',
    'price.unit': 'hr', 'price.loading': 'Loading...',
    'map.route': 'Get directions →',
    'gallery.tag': 'Atmosphere & location', 'gallery.title': 'Experience<br>Freezone',
    'gallery.desc': 'A look behind the door. Seven pool tables, darts corner and the best beer menu in Leeuwarden.',
  }
};

// ── CONTENT DATABASE ─────────────────────────────────────────
const DB = {

  stats: [
    { num: "7",    label: "Pooltafels" },
    { num: "75+",  label: "Bieren" },
    { num: "4.6★", label: "Google rating" },
    { num: "∞",    label: "Gezelligheid" }
  ],

  hours: [
    { day: "Maandag",   dayEn: "Monday",    open: "17:00", close: "00:00", jsDay: 1 },
    { day: "Dinsdag",   dayEn: "Tuesday",   open: "17:00", close: "00:00", jsDay: 2 },
    { day: "Woensdag",  dayEn: "Wednesday", open: "15:00", close: "01:00", jsDay: 3 },
    { day: "Donderdag", dayEn: "Thursday",  open: "15:00", close: "01:00", jsDay: 4 },
    { day: "Vrijdag",   dayEn: "Friday",    open: "15:00", close: "02:00", jsDay: 5 },
    { day: "Zaterdag",  dayEn: "Saturday",  open: "15:00", close: "02:00", jsDay: 6 },
    { day: "Zondag",    dayEn: "Sunday",    open: "15:00", close: "00:00", jsDay: 0 }
  ],

  contact: {
    address:   "Grote Hoogstraat 24, 8911 HB Leeuwarden",
    phone:     "058 215 5316",
    phoneHref: "tel:+31582155316",
    website:   "poolcafeleeuwarden.nl",
    facebook:  "https://www.facebook.com/Freezone-Special-Beer-Bar-and-Pool-Cafe-594363560604423",
    instagram: "https://www.instagram.com/freezonepoolcafe"
  },

  activities: [
    { icon: "🎱", name: "Pool",       nameEn: "Pool",
      desc:   "Zeven professionele pooltafels in perfecte staat. Ideaal voor een potje met vrienden of een serieuze match.",
      descEn: "Seven professional pool tables in perfect condition. Ideal for a game with friends or a serious match." },
    { icon: "🎯", name: "Darts",      nameEn: "Darts",
      desc:   "Een speciale darthoek met professionele borden. Of je nou beginner bent of expert — iedereen is welkom.",
      descEn: "A dedicated darts corner with professional boards. Whether you're a beginner or an expert — everyone is welcome." },
    { icon: "⚽", name: "Sport Live", nameEn: "Live Sport",
      desc:   "Mis geen enkele wedstrijd. Kijk live sport op onze schermen samen met vrienden en een koud biertje.",
      descEn: "Don't miss a single match. Watch live sport on our screens together with friends and a cold beer." }
  ],

  tarieven: [
    {
      time: "Opening – 19:00", timeEn: "Opening – 7 PM", price: 9, unit: "uur",
      desc:   "Goedkoper poolen in de middag en vroege avond. Perfect voor een ontspannen sessie.",
      descEn: "Cheaper pool in the afternoon and early evening. Perfect for a relaxed session.",
      extra:   "🎓 Studenten: 10% korting op vertoon van studentenkaart",
      extraEn: "🎓 Students: 10% discount on presentation of student card",
      featured: false
    },
    {
      time: "Na 19:00", timeEn: "After 7 PM", price: 11, unit: "uur",
      desc:   "Avondtarief wanneer het gezellig druk is. Reserveer vooraf voor de beste tafelkeuze.",
      descEn: "Evening rate when it's pleasantly busy. Reserve in advance for the best table choice.",
      extra:   "💡 Tip: reserveer online voor zekerheid",
      extraEn: "💡 Tip: book online to guarantee your table",
      featured: true, badge: "Avondtarief", badgeEn: "Evening rate"
    }
  ],

  tables: [
    { id: 1 }, { id: 2 }, { id: 3 }, { id: 4 },
    { id: 5 }, { id: 6 }, { id: 7 }
  ],

  beers: [
    { flag:"🇳🇱", name:"Brand Pilsner",     origin:"Nederland",       abv:"5.0%" },
    { flag:"🇳🇱", name:"Brand IPA",          origin:"Nederland",       abv:"7.0%" },
    { flag:"🇳🇱", name:"Brand Saison",       origin:"Nederland",       abv:"6.5%" },
    { flag:"🇳🇱", name:"Brand Zwaar Blond",  origin:"Nederland",       abv:"8.5%" },
    { flag:"🇳🇱", name:"Heineken",           origin:"Nederland",       abv:"5.0%" },
    { flag:"🏴󠁧󠁢󠁳󠁣󠁴󠁿", name:"BrewDog Punk IPA", origin:"Schotland",       abv:"5.6%" },
    { flag:"🇺🇸", name:"Lagunitas IPA",      origin:"Verenigde Staten", abv:"6.2%" },
    { flag:"🇺🇸", name:"Lagunitas Sucks",    origin:"Verenigde Staten", abv:"8.0%" },
    { flag:"🇺🇸", name:"A Little Sumpin'",   origin:"Verenigde Staten", abv:"7.5%" },
    { flag:"🇧🇪", name:"Affligem Blonde",    origin:"België",          abv:"6.8%" },
    { flag:"🇧🇪", name:"Affligem Tripel",    origin:"België",          abv:"9.0%" },
    { flag:"🇲🇽", name:"Corona",            origin:"Mexico",          abv:"4.5%" },
    { flag:"🇮🇹", name:"Peroni",            origin:"Italië",          abv:"5.1%" },
    { flag:"🇫🇷", name:"Desperados",        origin:"Frankrijk",       abv:"5.9%" },
    { flag:"🇳🇿", name:"Montieth Bohemian", origin:"Nieuw-Zeeland",   abv:"5.0%" }
  ],

  resInfoTarieven: [
    { label: "Opening – 19:00",        labelEn: "Opening – 7 PM",          value: "€9 / uur",  valueEn: "€9 / hr" },
    { label: "Na 19:00",               labelEn: "After 7 PM",              value: "€11 / uur", valueEn: "€11 / hr" },
    { label: "Studenten (voor 19:00)", labelEn: "Students (before 7 PM)",  value: "10% korting", valueEn: "10% discount" }
  ],
  resInfoExtra: [
    { label: "Aantal tafels",         labelEn: "Number of tables",   value: "7 professioneel",       valueEn: "7 professional" },
    { label: "Min. reserveringstijd", labelEn: "Min. booking time",  value: "1 uur",                 valueEn: "1 hour" },
    { label: "Annuleren",             labelEn: "Cancellation",       value: "Tot 2 uur van tevoren", valueEn: "Up to 2 hours before" },
    { label: "Groepen (6+)",          labelEn: "Groups (6+)",        value: "Bel ons direct",        valueEn: "Call us directly" }
  ],

  // ── MANUAL FOOTBALL SCHEDULE (fallback if no API key) ───────
  // Add matches here. Date format: YYYY-MM-DD, time: HH:MM
  footballSchedule: [
    { date: '2026-05-28', time: '20:00', home: 'Ajax',        away: 'Feyenoord',      competition: 'Eredivisie',      flag: '🇳🇱' },
    { date: '2026-05-28', time: '18:30', home: 'Liverpool',   away: 'Man City',       competition: 'Premier League',  flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    { date: '2026-05-29', time: '21:00', home: 'Real Madrid', away: 'Barcelona',      competition: 'La Liga',         flag: '🇪🇸' },
    { date: '2026-05-29', time: '20:45', home: 'PSV',         away: 'AZ',             competition: 'Eredivisie',      flag: '🇳🇱' },
    { date: '2026-05-30', time: '21:00', home: 'Bayern',      away: 'Dortmund',       competition: 'Bundesliga',      flag: '🇩🇪' },
  ],

  timeSlots: [
    "15:00","15:30","16:00","16:30","17:00","17:30",
    "18:00","18:30","19:00","19:30","20:00","20:30",
    "21:00","21:30","22:00","22:30","23:00"
  ]
};

// ============================================================
//  RESERVATION DATABASE — Supabase with localStorage fallback
// ============================================================

let _sbClient = null;

function _getClient() {
  if (_sbClient) return _sbClient;
  const cfg = SUPABASE_CONFIG;
  if (cfg.url && cfg.url !== 'YOUR_SUPABASE_URL' && typeof supabase !== 'undefined') {
    _sbClient = supabase.createClient(cfg.url, cfg.anonKey);
  }
  return _sbClient;
}

function _useSupabase() { return !!_getClient(); }

// Map Supabase snake_case row → camelCase object
function _mapRow(r) {
  return {
    id:          r.id,
    firstName:   r.first_name,
    lastName:    r.last_name,
    email:       r.email,
    phone:       r.phone || '',
    date:        r.date,
    time:        r.time,
    duur:        r.duur,
    spelers:     r.spelers,
    tafel:       r.tafel,
    remarks:     r.remarks || '',
    cancelToken: r.cancel_token,
    cancelled:   r.cancelled,
    createdAt:   r.created_at
  };
}

// localStorage fallback helpers
const _LS_KEY = 'freezone_reservations';
function _lsGet()      { try { return JSON.parse(localStorage.getItem(_LS_KEY)) || []; } catch { return []; } }
function _lsSet(data)  { localStorage.setItem(_LS_KEY, JSON.stringify(data)); }

const ReservationDB = {

  async getAll() {
    if (_useSupabase()) {
      const { data, error } = await _getClient()
        .from('reservations').select('*').order('date').order('time');
      if (error) console.error(error);
      return (data || []).map(_mapRow);
    }
    return _lsGet();
  },

  async getByDate(dateStr) {
    if (_useSupabase()) {
      const { data, error } = await _getClient()
        .from('reservations').select('*').eq('date', dateStr).order('time');
      if (error) console.error(error);
      return (data || []).map(_mapRow);
    }
    return _lsGet().filter(r => r.date === dateStr);
  },

  async getTafelsByDateAndTime(dateStr, timeStr) {
    const rows = await this.getByDate(dateStr);
    return rows
      .filter(r => r.time === timeStr && r.tafel && !r.cancelled)
      .map(r => r.tafel);
  },

  async getByToken(token) {
    if (_useSupabase()) {
      const { data, error } = await _getClient()
        .from('reservations').select('*').eq('cancel_token', token).maybeSingle();
      if (error) console.error(error);
      return data ? _mapRow(data) : null;
    }
    return _lsGet().find(r => r.cancelToken === token) || null;
  },

  async save(entry) {
    entry.cancelToken = Math.random().toString(36).substr(2, 12) + Date.now().toString(36);
    entry.cancelled   = false;

    if (_useSupabase()) {
      const { data, error } = await _getClient().from('reservations').insert({
        first_name:   entry.firstName,
        last_name:    entry.lastName,
        email:        entry.email,
        phone:        entry.phone   || null,
        date:         entry.date,
        time:         entry.time,
        duur:         entry.duur,
        spelers:      entry.spelers,
        tafel:        entry.tafel   || null,
        remarks:      entry.remarks || null,
        cancel_token: entry.cancelToken,
        cancelled:    false
      }).select().single();
      if (error) console.error(error);
      return data ? _mapRow(data) : entry;
    }

    entry.id        = Date.now();
    entry.createdAt = new Date().toISOString();
    const all = _lsGet();
    all.push(entry);
    _lsSet(all);
    return entry;
  },

  async cancel(id) {
    if (_useSupabase()) {
      const { error } = await _getClient()
        .from('reservations').update({ cancelled: true }).eq('id', id);
      if (error) console.error(error);
      return;
    }
    _lsSet(_lsGet().map(r => r.id === id ? { ...r, cancelled: true } : r));
  },

  async delete(id) {
    if (_useSupabase()) {
      const { error } = await _getClient()
        .from('reservations').delete().eq('id', id);
      if (error) console.error(error);
      return;
    }
    _lsSet(_lsGet().filter(r => r.id !== id));
  }
};
