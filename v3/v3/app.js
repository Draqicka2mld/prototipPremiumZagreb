/* Odredište Zagreb – v2  (app.js)
   Podaci o mjestima su nepromijenjeni iz prve verzije. / Place data unchanged from v1. */
'use strict';
{
/* Put do mape sa slikama. v2 je u podmapi, pa su slike jednu razinu iznad ("../slike/").
   Ako ovu verziju premjestite u glavnu mapu, promijenite u ''. */
const SLIKE_PREFIKS = '../';

/* =========================================================
   MJESTA / PLACES
   - ruta: true  = postaja na ruti (crveno, numerirano)
   - ruta: false = ostala mjesta (plavo)
   - slika: put do fotografije u mapi "slike" (npr. "slike/Katarinin trg.jpg")
   - lat/lng: koordinate (provjerite na openstreetmap.org)
   ========================================================= */
const MJESTA = [
  { id:'katarinin-trg', ruta:true, lat:45.81465, lng:15.97440, slika:'slike/Katarinin trg.jpg',
    hr:{ ime:'Katarinin trg', adresa:'Gornji grad, uz crkvu sv. Katarine',
      prica:'Trg na Gornjem gradu uz baroknu crkvu sv. Katarine. Do 1928. zvao se Trg svete Katarine, a te je godine dobio ime Trg Katarine Zrinske.',
      zanimljivost:'Promjena imena bila je dio šireg obilježavanja hrvatskih povijesnih osoba u imenima zagrebačkih ulica i trgova.' },
    en:{ ime:'St Catherine\'s Square', adresa:'Upper Town, next to St Catherine\'s Church',
      prica:'A square in the Upper Town beside the Baroque Church of St Catherine. Until 1928 it was called St Catherine\'s Square; that year it was renamed Katarina Zrinski Square.',
      zanimljivost:'The renaming was part of a wider effort to honour Croatian historical figures in Zagreb\'s street names.' } },

  { id:'markov-trg', ruta:true, lat:45.81610, lng:15.97300, slika:'slike/Markov trg.jpg',
    hr:{ ime:'Markov trg – kuća Petra i Katarine', adresa:'Markov trg, zapadna strana (današnji Banski dvori)',
      prica:'Godine 1661. Petar Zrinski i Katarina Frankopan kupili su kuću na južnom dijelu zapadne strane Markova trga. Zemljište se protezalo do današnje Matoševe ulice.',
      zanimljivost:'Na mjestu njihove kuće danas su Banski dvori – sjedište Vlade Republike Hrvatske.' },
    en:{ ime:'St Mark\'s Square – Petar and Katarina\'s house', adresa:'St Mark\'s Square, west side (today Banski dvori)',
      prica:'In 1661 Petar Zrinski and Katarina Frankopan bought a house on the southern part of the west side of St Mark\'s Square. The plot reached as far as today\'s Matoševa Street.',
      zanimljivost:'Banski dvori, the seat of the Croatian Government, stands where their house once was.' } },

  { id:'muzej-grada', ruta:true, lat:45.81700, lng:15.97800, slika:'slike/Muzej grada Zagreba.jpg',
    hr:{ ime:'Muzej grada Zagreba', adresa:'Opatička ulica 20',
      prica:'Muzej se nalazi u nekadašnjem samostanu klarisa. Ondje je živjela Judita Petronila Zrinska, kći Petra i Katarine – u samostan je stupila najkasnije 1668., a oko 1684. postala je njegova poglavarica.',
      zanimljivost:'Sačuvano je pismo od 12. lipnja 1668. kojim Petar i Katarina dopuštaju kćeri da stupi u samostan, kao i ulomak njezine nadgrobne ploče.' },
    en:{ ime:'Zagreb City Museum', adresa:'Opatička ulica 20',
      prica:'The museum occupies the former Poor Clares convent. Judita Petronila Zrinski, daughter of Petar and Katarina, lived here – she entered by 1668 at the latest and became abbess around 1684.',
      zanimljivost:'A letter of 12 June 1668 in which Petar and Katarina allow their daughter to enter the convent survives, as does a fragment of her tombstone.' } },

  { id:'katedrala', ruta:true, lat:45.81440, lng:15.97980, slika:'slike/Zagrebacka katedrala.jpg',
    hr:{ ime:'Zagrebačka katedrala', adresa:'Kaptol 31',
      prica:'U katedrali počivaju Petar Zrinski i Fran Krsto Frankopan, Katarinin suprug i brat. Njihovi posmrtni ostaci preneseni su iz Bečkoga Novog Mjesta 1919. godine.',
      zanimljivost:'Godine 1971., na 300. obljetnicu njihova pogubljenja, postavljene su njihove biste i spomen-ploča.' },
    en:{ ime:'Zagreb Cathedral', adresa:'Kaptol 31',
      prica:'Petar Zrinski and Fran Krsto Frankopan – Katarina\'s husband and brother – are buried here. Their remains were brought from Wiener Neustadt in 1919.',
      zanimljivost:'In 1971, on the 300th anniversary of their execution, busts and a memorial plaque were installed.' } },

  { id:'zrinjevac', ruta:true, lat:45.81050, lng:15.97800, slika:'slike/Zrinjevac.jpg',
    hr:{ ime:'Zrinjevac', adresa:'Trg Nikole Šubića Zrinskog, Donji grad',
      prica:'Trg nosi ime Nikole Šubića Zrinskog (1508. – 1566.), hrvatskog bana poznatog po obrani Sigeta. Ime je dobio 1866., a park je otvoren 1873.',
      zanimljivost:'U parku su bista Nikole Šubića Zrinskog i poprsje Frana Krste Frankopana, Katarinina brata.' },
    en:{ ime:'Zrinjevac', adresa:'Nikola Šubić Zrinski Square, Lower Town',
      prica:'Named after Nikola Šubić Zrinski (1508–1566), the Croatian ban famous for defending Szigetvár. The square got its name in 1866 and the park opened in 1873.',
      zanimljivost:'The park holds a bust of Nikola Šubić Zrinski and one of Fran Krsto Frankopan, Katarina\'s brother.' } },

  /* --- Ostala mjesta / Other places --- */
  { id:'palaca-zrinski', ruta:false, lat:45.81630, lng:15.97520, slika:'slike/Palaca Zrinski.jpg',
    hr:{ ime:'Palača Zrinski', adresa:'Gornji grad (Trg Franje Markovića 3)',
      prica:'Palača povezana s obitelji Zrinski – bila je palača Nikole Zrinskog, a ne kuća Petra i Katarine.',
      zanimljivost:'Ne miješati s kućom na Markovu trgu: to su dva različita objekta.' },
    en:{ ime:'Zrinski Palace', adresa:'Upper Town (Trg Franje Markovića 3)',
      prica:'A palace linked to the Zrinski family – it belonged to Nikola Zrinski, not to Petar and Katarina.',
      zanimljivost:'Not to be confused with the house on St Mark\'s Square: they are two different buildings.' } },

  { id:'gimnazija', ruta:false, lat:45.79550, lng:15.94450, upit:'Selska cesta 119, Zagreb', slika:'slike/Gimnazija Katarina Zrinski.jpg',
    hr:{ ime:'Gimnazija Katarina Zrinski', adresa:'Selska cesta 119',
      prica:'Privatna gimnazija i ekonomska škola nazvana po Katarini Zrinski, djeluje od 1997. Na istoj adresi je i Pučko otvoreno učilište Petar Zrinski.',
      zanimljivost:'Suvremena ustanova nazvana po njoj – nije povijesna građevina iz njezina života.' },
    en:{ ime:'Katarina Zrinski Grammar School', adresa:'Selska cesta 119',
      prica:'A private grammar and business school named after Katarina Zrinski, open since 1997. The Petar Zrinski adult education centre is at the same address.',
      zanimljivost:'A modern institution named after her – not a building from her lifetime.' } },

  { id:'os-petra-zrinskog', ruta:false, lat:45.81050, lng:15.96550, upit:'Krajiška ulica 9, Zagreb', slika:'slike/OS Petra Zrinskog.jpg',
    hr:{ ime:'OŠ Petra Zrinskog', adresa:'Krajiška ulica 9',
      prica:'Osnovna škola koja nosi ime Petra Zrinskog, Katarinina supruga.',
      zanimljivost:'Još jedna zagrebačka posveta obitelji Zrinski.' },
    en:{ ime:'Petar Zrinski Primary School', adresa:'Krajiška ulica 9',
      prica:'A primary school named after Petar Zrinski, Katarina\'s husband.',
      zanimljivost:'Another Zagreb tribute to the Zrinski family.' } },

  { id:'rudnik-zrinski', ruta:false, lat:45.90900, lng:15.95300, upit:'Rudnik Zrinski', slika:'slike/Rudnik Zrinski.jpg',
    hr:{ ime:'Rudnik Zrinski', adresa:'Medvednica',
      prica:'Povijesni rudnik srebra na Medvednici iznad Zagreba. Ime se povezuje s obitelji Zrinski, koja je imala rudarske interese na tom području.',
      zanimljivost:'Mjesto povezano s gospodarskom poviješću Zrinskih, a ne samo s imenom.' },
    en:{ ime:'Zrinski Mine', adresa:'Medvednica mountain',
      prica:'A historic silver mine on Medvednica above Zagreb. Its name is linked to the Zrinski family, who had mining interests in the area.',
      zanimljivost:'A place tied to the Zrinski family\'s economic history, not just their name.' } }
];


const TEKST = {
  hr:{ title:'Odredište Zagreb', intro:'Tragovima Katarine Zrinski – mjesta u Zagrebu povezana s Katarinom i obitelji Zrinski. Dodirnite točku za priču.',
       legRoute:'Glavna mjesta', legOther:'Ostala mjesta', list:'Popis mjesta', route:'Glavna mjesta', other:'Ostala mjesta', mainTag:'Glavno mjesto',
       did:'Jeste li znali?', nophoto:'Fotografija uskoro', otherTag:'Mjesto obitelji Zrinski',
       search:'Traži mjesto ili adresu', none:'Nema mjesta koja odgovaraju pretrazi.', close:'Zatvori', filters:'Vrste mjesta', mapLabel:'Karta Zagreba',
       legal:'Pravne informacije', lPrivacy:'Privatnost', lGps:'GPS', lTerms:'Uvjeti korištenja', lCopy:'Autorska prava i izvori', lContact:'Kontakt',
       mapStyle:'Izgled karte', stMin:'Minimalistička – svijetla', stDark:'Minimalistička – tamna', stStd:'Standardna (OSM)', stSat:'Satelitska',
       locate:'Moja lokacija', follow:'Prati me', following:'Pratim te', gpsOff:'Isključi GPS', acc:'točnost ±', searching:'Tražim tvoju lokaciju…',
       cluster:n => `${n} mjesta – dodirnite za približavanje`,
       errDenied:'Pristup lokaciji je odbijen. Dopusti lokaciju za ovu stranicu u postavkama preglednika pa pokušaj ponovno.',
       errUnavail:'Lokacija trenutačno nije dostupna. Provjeri je li GPS / lokacija uključena.', errTimeout:'Još čekam GPS signal…',
       errSupport:'Ovaj preglednik ne podržava određivanje lokacije.', errSecure:'Lokacija radi samo na sigurnoj (https) adresi, npr. na GitHub Pages.' },
  en:{ title:'Destination Zagreb', intro:'In the footsteps of Katarina Zrinski – places in Zagreb linked to Katarina and the Zrinski family. Tap a point for its story.',
       legRoute:'Main places', legOther:'Other places', list:'List of places', route:'Main places', other:'Other places', mainTag:'Main place',
       did:'Did you know?', nophoto:'Photo coming soon', otherTag:'Zrinski family place',
       search:'Search a place or address', none:'No places match your search.', close:'Close', filters:'Place types', mapLabel:'Map of Zagreb',
       legal:'Legal information', lPrivacy:'Privacy', lGps:'GPS', lTerms:'Terms of use', lCopy:'Copyright & sources', lContact:'Contact',
       mapStyle:'Map style', stMin:'Minimalist – light', stDark:'Minimalist – dark', stStd:'Standard (OSM)', stSat:'Satellite',
       locate:'My location', follow:'Follow me', following:'Following', gpsOff:'Stop GPS', acc:'accuracy ±', searching:'Finding your location…',
       cluster:n => `${n} places – tap to zoom in`,
       errDenied:'Location access was denied. Allow location for this site in your browser settings and try again.',
       errUnavail:'Your location is not available right now. Check that GPS / location services are on.', errTimeout:'Still waiting for a GPS signal…',
       errSupport:'This browser does not support location.', errSecure:'Location only works on a secure (https) address, e.g. GitHub Pages.' }
};

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = { get(k){ try { return localStorage.getItem(k); } catch(e) { return null; } },
                set(k, v){ try { localStorage.setItem(k, v); } catch(e) {} } };
const isPhone = () => matchMedia('(max-width:700px)').matches;
let lang = store.get('oz-lang') === 'en' ? 'en' : 'hr';
const ruta = MJESTA.filter(m => m.ruta);
const cats = { main:true, other:true };
let openId = null;

/* ---------- Karta / Map ---------- */
const map = L.map('map', { zoomControl:false, minZoom:3, maxZoom:19 }).setView([45.8150, 15.9819], 12);   /* maxZoom je potreban za grupiranje markera */
/* Granice: Grad Zagreb i Zagrebačka županija (pravokutnik, približno) */
map.setMaxBounds([[45.35, 15.15], [46.15, 16.35]]); map.options.maxBoundsViscosity = 1.0;
L.control.zoom({ position:'topright' }).addTo(map);
/* karta se prilagođava kad se otvori/zatvori popis ili promijeni veličina prozora */
new ResizeObserver(() => map.invalidateSize()).observe($('.map-wrap'));

/* ---------- Izgled karte / Map styles ----------
   Minimalistička: OpenFreeMap "Positron" (bez ključa, podaci OpenStreetMap); tamna = iste pločice, invertirane boje.
   Bez WebGL-a ili ako OpenFreeMap ne odgovori: Esri Light Gray Canvas.
   Standardna: OpenStreetMap. Satelitska: Esri World Imagery. */
const OSM_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const OFM_STYLE = 'https://tiles.openfreemap.org/styles/positron';
function hasWebGL(){ try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch(e) { return false; } }
function fallbackLayer(){
  const base = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
  const o = { maxNativeZoom:16, maxZoom:19, className:'fallback-tiles' };
  return L.layerGroup([
    L.tileLayer(base + 'World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', { ...o, attribution:'Tiles &copy; <a href="https://www.esri.com">Esri</a> — Esri, HERE, Garmin, &copy; OpenStreetMap contributors, and the GIS user community' }),
    L.tileLayer(base + 'World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', o)
  ]);
}
function minimalLayer(){
  if (!hasWebGL() || !L.maplibreGL || !window.maplibregl) return fallbackLayer();
  const layer = L.maplibreGL({ style:OFM_STYLE, attributionControl:{ customAttribution:
    '<a href="https://openfreemap.org">OpenFreeMap</a> &copy; <a href="https://www.openmaptiles.org/">OpenMapTiles</a> Data from ' + OSM_ATTR } });
  layer.once('add', () => {
    const gl = layer.getMaplibreMap(); if (!gl) return;
    let loaded = false;
    const giveUp = () => { if (!loaded && baseLayer === layer) { const fb = fallbackLayer(); fb.addTo(map); map.removeLayer(layer); baseLayer = fb; } };
    gl.once('load', () => { loaded = true; });
    gl.on('error', () => { if (!gl.isStyleLoaded()) giveUp(); });
    setTimeout(giveUp, 10000);
  });
  return layer;
}
const STYLES = {
  min:  { key:'stMin',  sw:'#f2f2f0', cls:'',     layer: minimalLayer },
  dark: { key:'stDark', sw:'#2b2b2b', cls:'dark', layer: minimalLayer },
  std:  { key:'stStd',  sw:'#e8dfc9', cls:'',
          layer:() => L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:19, attribution: OSM_ATTR }) },
  sat:  { key:'stSat',  sw:'#4d5a3c', cls:'sat',
          layer:() => L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom:19,
            attribution:'Tiles &copy; <a href="https://www.esri.com">Esri</a> — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community' }) }
};
let styleId = STYLES[store.get('oz-style')] ? store.get('oz-style') : 'min', baseLayer = null;
function setStyle(id){
  if (!STYLES[id]) id = 'min';
  const next = STYLES[id].layer();
  next.addTo(map);                        /* položaj, zum i otvorena kartica ostaju isti */
  if (baseLayer) map.removeLayer(baseLayer);
  baseLayer = next; styleId = id;
  const c = map.getContainer(); c.classList.remove('dark','sat'); if (STYLES[id].cls) c.classList.add(STYLES[id].cls);
  store.set('oz-style', id);
  renderStyles();
}
function renderStyles(){
  const t = TEKST[lang];
  $('#styles').innerHTML = `<h3>${esc(t.mapStyle)}</h3>` + Object.entries(STYLES).map(([id, s]) =>
    `<button type="button" data-s="${id}" role="menuitemradio" aria-checked="${id === styleId}"><i class="sw" style="background:${s.sw}"></i>${esc(t[s.key])}</button>`).join('');
}
$('#styles').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { setStyle(b.dataset.s); $('#styles').classList.remove('open'); } });

/* Gumbi na karti: izgled karte + moja lokacija (gore desno), GPS traka (gore lijevo) */
const ICON_LAYERS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>';
const ICON_LOC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>';
let styleBtn, locBtn, gpsBar;
const MapButtons = L.Control.extend({
  options:{ position:'topright' },
  onAdd(){
    const box = L.DomUtil.create('div', 'leaflet-bar');
    const mk = (html, fn) => { const a = L.DomUtil.create('a', 'ctl', box); a.href = '#'; a.setAttribute('role','button'); a.innerHTML = html;
      L.DomEvent.disableClickPropagation(a);
      L.DomEvent.on(a, 'click', e => { L.DomEvent.preventDefault(e); fn(); }); return a; };
    styleBtn = mk(ICON_LAYERS, () => $('#styles').classList.toggle('open'));
    locBtn = mk(ICON_LOC, () => gps.watching ? gps.follow(true) : gps.start());
    return box;
  }
});
new MapButtons().addTo(map);
const GpsBar = L.Control.extend({
  options:{ position:'topleft' },
  onAdd(){
    gpsBar = L.DomUtil.create('div', 'gpsbar');
    gpsBar.innerHTML = '<button type="button" id="followBtn"></button><button type="button" id="gpsOff"></button><span class="acc" id="gpsAcc"></span>';
    L.DomEvent.disableClickPropagation(gpsBar);
    return gpsBar;
  }
});
new GpsBar().addTo(map);
setStyle(styleId);
map.on('click', () => $('#styles').classList.remove('open'));

/* ---------- Markeri s grupiranjem / Markers with clustering ---------- */
const cluster = L.markerClusterGroup({
  maxClusterRadius:44, showCoverageOnHover:false, spiderfyOnMaxZoom:true, zoomToBoundsOnClick:true,
  spiderLegPolylineOptions:{ weight:1.5, color:'#655e56', opacity:.6 },
  iconCreateFunction(c){
    const kids = c.getAllChildMarkers(), n = kids.length;
    const red = kids.some(k => k.options.mjesto.ruta);
    return L.divIcon({ className:'', iconSize:[0,0], html:`<div class="cl ${red ? 'red' : 'blue'}" role="button" aria-label="${esc(TEKST[lang].cluster(n))}">${n}</div>` });
  }
});
map.addLayer(cluster);
const markers = {};
MJESTA.forEach(m => {
  const icon = L.divIcon({ className:'', html:`<div class="${m.ruta ? 'pin' : 'pin2'}"></div>`, iconSize:[0,0], iconAnchor:[0,0] });
  markers[m.id] = L.marker([m.lat, m.lng], { icon, title:m[lang].ime, alt:m[lang].ime, keyboard:true, zIndexOffset: m.ruta ? 500 : 0, mjesto:m })
    .on('click', () => openCard(m.id));
});
const catOf = m => m.ruta ? 'main' : 'other';
function renderMarkers(){
  cluster.clearLayers();
  cluster.addLayers(MJESTA.filter(m => cats[catOf(m)]).map(m => markers[m.id]));
}
renderMarkers();

/* Točke se smanjuju kad se karta približi */
function sizeByZoom(){ const z = map.getZoom(), el = $('#map'); el.classList.toggle('zm', z >= 14 && z < 16); el.classList.toggle('zs', z >= 16); }
map.on('zoomend', sizeByZoom); sizeByZoom();


/* ---------- Navigacija i radno vrijeme / Navigation and opening hours ---------- */
/* Radno vrijeme se unosi ovdje. Dok nije potvrđeno, prikazuje se „nije potvrđeno“.
   Format: { status:'confirmed'|'unconfirmed', days:{ 'pon-pet':'08:00–16:00', ... }, note:{hr,en}, source, checked:'YYYY-MM-DD' } */
const HOURS = {};   /* npr. HOURS['rudnik-zrinski'] = {...} kad stigne podatak */
const NAV = {
  hr: { nav:'Pokreni navigaciju', walk:'Pješice', car:'Automobilom', openG:'Google Maps', openA:'Apple Maps',
        dist:'Udaljenost od vas', hours:'Radno vrijeme', unconf:'Radno vrijeme nije potvrđeno',
        unconfNote:'Podatak još nije provjeren ili nije javno objavljen.', source:'Izvor', checked:'Provjereno' },
  en: { nav:'Start navigation', walk:'Walking', car:'Driving', openG:'Google Maps', openA:'Apple Maps',
        dist:'Distance from you', hours:'Opening hours', unconf:'Opening hours not confirmed',
        unconfNote:'This information has not been checked yet or is not published.', source:'Source', checked:'Checked' }
};
function haversine(a, b){
  const R = 6371000, r = x => x * Math.PI / 180;
  const dLat = r(b[0] - a[0]), dLng = r(b[1] - a[1]);
  const h = Math.sin(dLat/2)**2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(dLng/2)**2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function fmtDist(m){ return m < 1000 ? Math.round(m) + ' m' : (m / 1000).toFixed(m < 10000 ? 1 : 0) + ' km'; }
function navBlock(m){
  const n = NAV[lang], o = gps.ll;
  const dest = m.lat + ',' + m.lng;
  const gmode = mode => `https://www.google.com/maps/dir/?api=1&destination=${dest}&travelmode=${mode}` + (o ? `&origin=${o[0]},${o[1]}` : '');
  const amode = mode => `https://maps.apple.com/?daddr=${dest}&dirflg=${mode === 'walking' ? 'w' : 'd'}`;
  const dist = o ? `<p class="dist">${esc(n.dist)}: <b>${fmtDist(haversine(o, [m.lat, m.lng]))}</b></p>` : '';
  return `
    <div class="nav">
      <div class="modes" role="group" aria-label="${esc(n.nav)}">
        <button type="button" class="mode on" data-mode="walking">${esc(n.walk)}</button>
        <button type="button" class="mode" data-mode="driving">${esc(n.car)}</button>
      </div>
      <div class="links">
        <a class="btn go" data-g="walking" href="${gmode('walking')}" target="_blank" rel="noopener">${esc(n.nav)} · ${esc(n.openG)}</a>
        <a class="btn go alt" data-a="walking" data-gx="${esc(gmode('walking'))}" href="${amode('walking')}" target="_blank" rel="noopener">${esc(n.openA)}</a>
      </div>
      ${dist}
    </div>`;
}
function hoursBlock(m){
  const n = NAV[lang], h = HOURS[m.id];
  if (!h || h.status !== 'confirmed') {
    return `<div class="hours unconf"><b>${esc(n.hours)}:</b> ${esc(n.unconf)}<small>${esc(n.unconfNote)}</small></div>`;
  }
  const rows = Object.entries(h.days).map(([d, t]) => `<li><span>${esc(d)}</span><span>${esc(t)}</span></li>`).join('');
  const note = h.note && h.note[lang] ? `<p class="hnote">${esc(h.note[lang])}</p>` : '';
  const src = h.source ? `<small>${esc(n.source)}: <a href="${esc(h.source)}" target="_blank" rel="noopener">${esc(h.source)}</a>${h.checked ? ' · ' + esc(n.checked) + ': ' + esc(h.checked) : ''}</small>` : '';
  return `<div class="hours"><b>${esc(n.hours)}</b><ul>${rows}</ul>${note}${src}</div>`;
}


/* ---------- Uvodna animacija / Intro ---------- */
(function intro(){
  const el = $('#intro');
  const hide = () => { el.classList.add('out'); setTimeout(() => el.classList.add('hide'), 460); };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (sessionStorage.getItem('oz-intro-seen') || reduce) return el.classList.add('hide');
  sessionStorage.setItem('oz-intro-seen', '1');
  const timer = setTimeout(hide, 1800);
  $('#introSkip').addEventListener('click', () => { clearTimeout(timer); hide(); });
})();

/* ---------- Klizni panel: povlačenje za ručicu / Sheet: drag the handle ---------- */
(function sheet(){
  const card = $('#card'), order = ['s', 'm', 'l'];
  let y0 = null, dy = 0;
  card.addEventListener('pointerdown', e => {
    if (!e.target.closest('.sheet-grab') || !isPhone()) return;
    y0 = e.clientY; dy = 0; e.target.setPointerCapture(e.pointerId);
  });
  card.addEventListener('pointermove', e => { if (y0 !== null) dy = e.clientY - y0; });
  const end = () => {
    if (y0 === null) return; y0 = null;
    const cur = order.indexOf(card.dataset.state || 'm');
    if (dy > 120 && cur === 0) return closeCard();          /* povlačenje dolje iz malog prikaza zatvara panel */
    if (dy > 60) card.dataset.state = order[Math.max(0, cur - 1)];
    else if (dy < -60) card.dataset.state = order[Math.min(2, cur + 1)];
  };
  card.addEventListener('pointerup', end);
  card.addEventListener('pointercancel', end);
})();

/* ---------- Galerija / Gallery ---------- */
const GALLERY = {};   /* { 'id': ['slike/galerija/neka.jpg', ...] }  — ovdje se dodaju fotografije */
const G = { hr: { more:'Galerija', empty:'Galerija fotografija uskoro.', close:'Zatvori', prev:'‹ Prethodna', next:'Sljedeća ›', zoom:'Povećaj' },
            en: { more:'Gallery', empty:'Gallery photos coming soon.', close:'Close', prev:'‹ Previous', next:'Next ›', zoom:'Zoom' } };
function galleryBlock(m){
  const g = GALLERY[m.id] || [], n = G[lang];
  if (!g.length) return `<div class="gallery more"><b>${esc(n.more)}</b><p class="empty">${esc(n.empty)}</p></div>`;
  const thumbs = g.map((src, i) => `<button type="button" data-gi="${i}" aria-label="${esc(n.more)} ${i + 1}"><img src="${encodeURI(src)}" alt="" loading="lazy"></button>`).join('');
  return `<div class="gallery more" data-id="${m.id}"><b>${esc(n.more)}</b><div class="strip">${thumbs}</div></div>`;
}
const viewer = document.createElement('div');
viewer.className = 'viewer'; viewer.hidden = true;
viewer.innerHTML = `<div class="bar"><button type="button" data-v="prev"></button><span></span><button type="button" data-v="close"></button></div>
  <div class="stage"><img alt=""></div><div class="cap"></div>
  <div class="bar"><button type="button" data-v="zoom"></button><button type="button" data-v="next"></button></div>`;
document.body.appendChild(viewer);
let vList = [], vI = 0, vX = null;
function showV(){
  const n = G[lang];
  viewer.querySelector('img').src = encodeURI(vList[vI]); viewer.querySelector('img').classList.remove('zoom');
  viewer.querySelector('[data-v=prev]').textContent = n.prev;
  viewer.querySelector('[data-v=next]').textContent = n.next;
  viewer.querySelector('[data-v=zoom]').textContent = n.zoom;
  viewer.querySelector('[data-v=close]').textContent = n.close;
  viewer.querySelector('.bar span').textContent = (vI + 1) + ' / ' + vList.length;
}
function openViewer(list, i){ vList = list; vI = i; viewer.hidden = false; showV(); }
function stepV(d){ vI = (vI + d + vList.length) % vList.length; showV(); }
viewer.addEventListener('click', e => {
  const b = e.target.closest('[data-v]'); if (!b) return;
  const a = b.dataset.v;
  if (a === 'close') viewer.hidden = true;
  if (a === 'prev') stepV(-1);
  if (a === 'next') stepV(1);
  if (a === 'zoom') viewer.querySelector('img').classList.toggle('zoom');
});
viewer.addEventListener('touchstart', e => { vX = e.touches[0].clientX; }, { passive:true });
viewer.addEventListener('touchend', e => {
  if (vX === null || vList.length < 2) return;
  const dx = e.changedTouches[0].clientX - vX; vX = null;
  if (Math.abs(dx) > 50) stepV(dx < 0 ? 1 : -1);
});
$('#card').addEventListener('click', e => {
  const b = e.target.closest('[data-gi]'); if (!b) return;
  const id = b.closest('.gallery').dataset.id;
  openViewer(GALLERY[id], +b.dataset.gi);
});

/* ---------- Kviz / Quiz ---------- */
/* Pitanja se dodaju ovdje. ok:true označava točan odgovor, exp je objašnjenje.
   Ovo su PROBNA pitanja za prikaz funkcije; zamijenit će se stvarnima iz Worda. */
const QUIZ = {
  'katarinin-trg': [
    { q:{hr:'Probno pitanje 1: koja je oznaka točnog odgovora?', en:'Sample question 1: which answer is marked correct?'},
      o:[{t:{hr:'Odgovor A', en:'Answer A'}, ok:true}, {t:{hr:'Odgovor B', en:'Answer B'}}, {t:{hr:'Odgovor C', en:'Answer C'}}],
      exp:{hr:'Ovo je probno objašnjenje. Stvarni tekst dolazi iz dokumenta.', en:'This is a sample explanation. Real text will come from the document.'} },
    { q:{hr:'Probno pitanje 2 (više odgovora): odaberi sve točne.', en:'Sample question 2 (multiple answers): choose all correct.'},
      multi:true,
      o:[{t:{hr:'Odgovor A', en:'Answer A'}, ok:true}, {t:{hr:'Odgovor B', en:'Answer B'}, ok:true}, {t:{hr:'Odgovor C', en:'Answer C'}}],
      exp:{hr:'Probno objašnjenje za više točnih odgovora.', en:'Sample explanation for several correct answers.'} }
  ]
};
const QZ = {
  hr: { title:'Kviz', soon:'Kviz za ovo mjesto uskoro.', check:'Provjeri', again:'Ponovno riješi', score:'Rezultat', of:'od', demo:'PROBNO' },
  en: { title:'Quiz', soon:'Quiz for this place coming soon.', check:'Check', again:'Try again', score:'Score', of:'of', demo:'SAMPLE' }
};
let quizState = {};
function quizBlock(m){
  const n = QZ[lang], qs = QUIZ[m.id];
  if (!qs || !qs.length) return `<div class="quiz more"><h4>${esc(n.title)}</h4><p class="fb">${esc(n.soon)}</p></div>`;
  quizState[m.id] = { i:0, score:0, done:false };
  return `<div class="quiz more" data-quiz="${m.id}"><h4>${esc(n.title)}</h4><span class="probno">${esc(n.demo)}</span><div class="qbody"></div></div>`;
}
function renderQuiz(id){
  const box = document.querySelector(`[data-quiz="${id}"] .qbody`); if (!box) return;
  const qs = QUIZ[id], st = quizState[id], n = QZ[lang];
  if (st.i >= qs.length) {
    box.innerHTML = `<p class="res">${esc(n.score)}: <b>${st.score} ${esc(n.of)} ${qs.length}</b></p><button type="button" class="main" data-qa="again">${esc(n.again)}</button>`;
    return;
  }
  const q = qs[st.i];
  box.innerHTML = `<p class="q">${esc(q.q[lang])}</p>` +
    q.o.map((o, k) => `<label><input type="${q.multi ? 'checkbox' : 'radio'}" name="qz" value="${k}"> ${esc(o.t[lang])}</label>`).join('') +
    `<p class="fb" aria-live="polite"></p><button type="button" class="main" data-qa="check">${esc(n.check)}</button>`;
}
$('#card').addEventListener('click', e => {
  const b = e.target.closest('[data-qa]'); if (!b) return;
  const id = b.closest('[data-quiz]').dataset.quiz, st = quizState[id], qs = QUIZ[id];
  if (b.dataset.qa === 'again') { st.i = 0; st.score = 0; return renderQuiz(id); }
  if (b.dataset.qa === 'next') { st.i++; return renderQuiz(id); }
  const box = b.closest('.qbody'), q = qs[st.i];
  const picked = [...box.querySelectorAll('input:checked')].map(x => +x.value);
  if (!picked.length) return;
  const good = q.o.every((o, k) => !!o.ok === picked.includes(k));
  if (good) st.score++;
  box.querySelectorAll('label').forEach((l, k) => { const c = q.o[k].ok ? 'ok' : (picked.includes(k) ? 'bad' : ''); if (c) l.classList.add(c); });
  box.querySelector('.fb').textContent = (good ? '✓ ' : '✗ ') + q.exp[lang];
  b.textContent = st.i + 1 < qs.length ? (lang === 'en' ? 'Next' : 'Sljedeće') : (lang === 'en' ? 'Result' : 'Rezultat');
  b.dataset.qa = 'next';
});


/* Kratki red radnog vremena ispod naziva / Short hours line under the title */
function hourLine(m){
  const n = NAV[lang], h = HOURS[m.id];
  if (!h || h.status !== 'confirmed') return `<p class="hourline">${esc(n.unconf)}</p>`;
  const first = Object.entries(h.days)[0];
  return `<p class="hourline">${esc(n.hours)}: ${esc(first ? first[0] + ' ' + first[1] : '')}</p>`;
}

/* Kviz kao zaseban ekran: pitanja iz svih mjesta / Quiz as its own screen: questions from all places */
const QS = { hr:{ title:'Kviz', check:'Provjeri', next:'Sljedeće', result:'Rezultat', again:'Ponovno riješi', score:'Rezultat', of:'od', demo:'PROBNO', none:'Kviz još nema pitanja.' },
             en:{ title:'Quiz', check:'Check', next:'Next', result:'Result', again:'Try again', score:'Score', of:'of', demo:'SAMPLE', none:'The quiz has no questions yet.' } };
let qsAll = [], qsI = 0, qsScore = 0;
function qsBuild(){
  qsAll = [];
  MJESTA.forEach(m => (QUIZ[m.id] || []).forEach(q => qsAll.push({ place: m[lang].ime, q })));
}
function qsRender(){
  const n = QS[lang], box = $('#qsBody');
  $('#qsTitle').textContent = n.title;
  $('#quizBtnTxt').textContent = n.title;
  if (!qsAll.length) { box.innerHTML = `<p>${esc(n.none)}</p>`; return; }
  if (qsI >= qsAll.length) {
    box.innerHTML = `<p class="res">${esc(n.score)}: <b>${qsScore} ${esc(n.of)} ${qsAll.length}</b></p><button type="button" class="main" data-qs="again">${esc(n.again)}</button>`;
    return;
  }
  const it = qsAll[qsI], q = it.q;
  box.innerHTML = `<span class="probno">${esc(n.demo)}</span><p class="meta">${esc(it.place)} · ${qsI + 1}/${qsAll.length}</p>
    <p class="q">${esc(q.q[lang])}</p>` +
    q.o.map((o, k) => `<label><input type="${q.multi ? 'checkbox' : 'radio'}" name="qs" value="${k}"> ${esc(o.t[lang])}</label>`).join('') +
    `<p class="fb" aria-live="polite"></p><button type="button" class="main" data-qs="check">${esc(n.check)}</button>`;
}
function qsOpen(){ qsBuild(); qsI = 0; qsScore = 0; $('#quizScr').hidden = false; qsRender(); }
$('#quizBtn').addEventListener('click', qsOpen);
$('#qsClose').addEventListener('click', () => { $('#quizScr').hidden = true; });
$('#qsBody').addEventListener('click', e => {
  const b = e.target.closest('[data-qs]'); if (!b) return;
  const n = QS[lang];
  if (b.dataset.qs === 'again') { qsI = 0; qsScore = 0; return qsRender(); }
  if (b.dataset.qs === 'next') { qsI++; return qsRender(); }
  const q = qsAll[qsI].q, box = $('#qsBody');
  const picked = [...box.querySelectorAll('input:checked')].map(x => +x.value);
  if (!picked.length) return;
  const good = q.o.every((o, k) => !!o.ok === picked.includes(k));
  if (good) qsScore++;
  box.querySelectorAll('label').forEach((l, k) => { const c = q.o[k].ok ? 'ok' : (picked.includes(k) ? 'bad' : ''); if (c) l.classList.add(c); });
  box.querySelector('.fb').textContent = (good ? '✓ ' : '✗ ') + q.exp[lang];
  b.textContent = qsI + 1 < qsAll.length ? n.next : n.result;
  b.dataset.qs = qsI + 1 < qsAll.length ? 'next' : 'done';
  if (b.dataset.qs === 'done') b.dataset.qs = 'again', b.textContent = n.again;
});

/* ---------- Kartica / Place card ---------- */
function openCard(id){
  const m = MJESTA.find(x => x.id === id); if (!m) return;
  openId = id;
  if (gps.following) gps.follow(false);   /* otvorena kartica: karta ne bježi za GPS-om */
  const t = TEKST[lang], d = m[lang];
  $('#card').innerHTML = `
    <div class="sheet-grab" aria-hidden="true"></div>
    <div class="pic${m.ruta ? '' : ' o'}">
      <img src="${encodeURI(SLIKE_PREFIKS + m.slika)}" alt="${esc(d.ime)}" onerror="this.remove()">
      <div class="ph">${esc(d.ime)}<small>${esc(t.nophoto)}</small></div>
      <button type="button" class="x" aria-label="${esc(t.close)}">✕</button>
    </div>
    <div class="body">
      <span class="tag${m.ruta ? '' : ' o'}">${esc(m.ruta ? t.mainTag : t.otherTag)}</span>
      <h2 id="cardTitle">${esc(d.ime)}</h2>
      ${hourLine(m)}
      <p class="addr">${esc(d.adresa)}</p>
      <p class="story">${esc(d.prica)}</p>
      <div class="fact more"><b>${esc(t.did)}</b> ${esc(d.zanimljivost)}</div>
      <div class="more">${navBlock(m)}</div>
      <div class="more">${hoursBlock(m)}</div>
      ${galleryBlock(m)}
    </div>`;
  $('#card').dataset.state = isPhone() ? 'm' : '';
  $('#card').classList.add('open'); $('#shade').classList.add('open');
  if (isPhone()) setPanel(false);
  map.flyTo([m.lat, m.lng], Math.max(map.getZoom(), m.ruta ? 17 : 15), { duration:.7 });
  setTimeout(() => $('#card .x')?.focus({ preventScroll:true }), 50);
}
function closeCard(){
  if (!openId) return;
  $('#card').classList.remove('open'); $('#shade').classList.remove('open');
  const back = document.querySelector(`.li[data-id="${openId}"]`); openId = null;
  if (back && $('#panel').classList.contains('open')) back.focus({ preventScroll:true });
}
$('#card').addEventListener('click', e => { if (e.target.closest('.x')) closeCard(); });
$('#card').addEventListener('click', e => {
  const b = e.target.closest('.mode'); if (!b) return;
  const mode = b.dataset.mode;
  b.parentElement.querySelectorAll('.mode').forEach(x => x.classList.toggle('on', x === b));
  const go = $('#card .go:not(.alt)'), ap = $('#card .go.alt');
  if (go) { go.dataset.g = mode; go.href = go.href.replace(/travelmode=\w+/, 'travelmode=' + mode); }
  if (ap) ap.href = ap.href.replace(/dirflg=\w/, 'dirflg=' + (mode === 'walking' ? 'w' : 'd'));
});
$('#shade').addEventListener('click', closeCard);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCard(); $('#styles').classList.remove('open'); } });

/* ---------- Popis, pretraga i filtri / List, search and filters ---------- */
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
function renderList(){
  const t = TEKST[lang], q = norm($('#q').value.trim());
  const hit = m => !q || [m.hr.ime, m.en.ime, m.hr.adresa, m.en.adresa].some(s => norm(s).includes(q));
  const row = (m, cls) => `<button type="button" class="li" data-id="${m.id}"><i class="dot ${cls}"></i><span>${esc(m[lang].ime)}<small>${esc(m[lang].adresa)}</small></span></button>`;
  const main = cats.main ? MJESTA.filter(m => m.ruta && hit(m)) : [];
  const other = cats.other ? MJESTA.filter(m => !m.ruta && hit(m)) : [];
  $('#list').innerHTML =
    (main.length ? `<h3>${esc(t.route)}</h3>` + main.map(m => row(m, 'red')).join('') : '') +
    (other.length ? `<h3>${esc(t.other)}</h3>` + other.map(m => row(m, 'blue')).join('') : '') +
    (!main.length && !other.length ? `<p class="empty">${esc(t.none)}</p>` : '');
  document.querySelectorAll('.chip').forEach(c => {
    c.setAttribute('aria-pressed', String(cats[c.dataset.cat]));
    c.querySelector('.cnt').textContent = MJESTA.filter(m => catOf(m) === c.dataset.cat).length;
  });
}
$('#list').addEventListener('click', e => { const b = e.target.closest('.li'); if (b) openCard(b.dataset.id); });
$('#q').addEventListener('input', renderList);
document.querySelector('.filters').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  cats[c.dataset.cat] = !cats[c.dataset.cat];
  renderList(); renderMarkers();
});
function setPanel(open, quiet){
  $('#panel').classList.toggle('open', open);
  $('#listBtn').setAttribute('aria-expanded', String(open));
  if (open && !quiet && !isPhone()) $('#q').focus({ preventScroll:true });
}
$('#listBtn').addEventListener('click', () => setPanel(!$('#panel').classList.contains('open')));
$('#panelClose').addEventListener('click', () => { setPanel(false); $('#listBtn').focus(); });
if (!isPhone()) setPanel(true, true);     /* na računalu je popis odmah otvoren */

/* ---------- GPS: moja lokacija uživo / live location ---------- */
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 5000); }
const gps = {
  id:null, watching:false, following:false, marker:null, circle:null, first:true,
  start(){
    const t = TEKST[lang];
    if (!('geolocation' in navigator)) return toast(t.errSupport);
    if (window.isSecureContext === false) return toast(t.errSecure);
    this.watching = true; this.first = true; this.following = true;
    locBtn.classList.add('busy'); toast(t.searching); this.ui();
    this.id = navigator.geolocation.watchPosition(p => this.onPos(p), e => this.onErr(e),
      { enableHighAccuracy:true, maximumAge:5000, timeout:20000 });
  },
  onPos(p){
    const ll = [p.coords.latitude, p.coords.longitude], acc = Math.round(p.coords.accuracy || 0);
    locBtn.classList.remove('busy');
    this.ll = ll;
    if (!this.marker) {
      this.circle = L.circle(ll, { radius:acc, color:'#1a73e8', weight:1, opacity:.6, fillColor:'#1a73e8', fillOpacity:.12, interactive:false }).addTo(map);
      this.marker = L.marker(ll, { icon:L.divIcon({ className:'', html:'<div class="me"></div>', iconSize:[0,0] }), interactive:false, keyboard:false, zIndexOffset:-1000 }).addTo(map);
    } else { this.marker.setLatLng(ll); this.circle.setLatLng(ll).setRadius(acc); }
    $('#gpsAcc').textContent = TEKST[lang].acc + acc + ' m';
    if (this.first) {
      this.first = false; $('#toast').classList.remove('show');
      const go = () => map.setView(ll, Math.max(map.getZoom(), 16));
      map._animatingZoom ? map.once('zoomend', go) : go();   /* Leaflet ignorira skok dok traje animacija zumiranja */
    } else if (this.following) map.panTo(ll, { animate:true });
  },
  onErr(e){
    const t = TEKST[lang];
    if (e.code === 3) { if (!this.marker) toast(t.errTimeout); return; }   /* čekanje se nastavlja */
    toast(e.code === 1 ? t.errDenied : t.errUnavail);
    if (e.code === 1 || !this.marker) this.stop();
  },
  follow(on){ this.following = on; if (on && this.marker) map.panTo(this.marker.getLatLng()); this.ui(); },
  stop(){
    if (this.id !== null) navigator.geolocation.clearWatch(this.id);
    this.id = null; this.watching = false; this.following = false;
    if (this.marker) { map.removeLayer(this.marker); map.removeLayer(this.circle); }
    this.marker = this.circle = null;
    locBtn.classList.remove('busy'); this.ui();
  },
  ui(){
    const t = TEKST[lang];
    locBtn.classList.toggle('on', this.watching); locBtn.title = t.locate; locBtn.setAttribute('aria-label', t.locate);
    styleBtn.title = t.mapStyle; styleBtn.setAttribute('aria-label', t.mapStyle);
    gpsBar.classList.toggle('open', this.watching);
    $('#followBtn').textContent = this.following ? t.following : t.follow;
    $('#followBtn').classList.toggle('on', this.following);
    $('#followBtn').setAttribute('aria-pressed', String(this.following));
    $('#gpsOff').textContent = t.gpsOff;
  }
};
$('#followBtn').addEventListener('click', () => gps.follow(!gps.following));
$('#gpsOff').addEventListener('click', () => gps.stop());
map.on('dragstart', () => { if (gps.following) gps.follow(false); });   /* ručno pomicanje karte prekida praćenje */
window.addEventListener('pagehide', () => gps.stop());

/* ---------- Jezik / Language ---------- */
function setLang(l){
  lang = l; document.documentElement.lang = l;
  store.set('oz-lang', l);
  const t = TEKST[l];
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t[el.dataset.t]);
  document.querySelectorAll('[data-ph]').forEach(el => { el.placeholder = t[el.dataset.ph]; el.setAttribute('aria-label', t[el.dataset.ph]); });
  document.querySelectorAll('[data-aria]').forEach(el => el.setAttribute('aria-label', t[el.dataset.aria]));
  $('#map').setAttribute('aria-label', t.mapLabel);
  document.querySelectorAll('#lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === l)));
  document.title = l === 'hr' ? 'Odredište Zagreb – Tragovima Katarine Zrinski' : 'Destination Zagreb – In the footsteps of Katarina Zrinski';
  MJESTA.forEach(m => { const el = markers[m.id].getElement(); if (el) el.title = m[l].ime; markers[m.id].options.title = m[l].ime; });
  cluster.refreshClusters();
  renderList(); renderStyles(); gps.ui();
  if (openId) openCard(openId);
}
$('#lang').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setLang(b.dataset.l); });
setLang(lang);

/* ---------- Točne koordinate adresa (OpenStreetMap Nominatim), jednom pa zapamćeno ---------- */
(async () => {
  for (const m of MJESTA.filter(x => x.upit)) {
    let pos = null;
    try { pos = JSON.parse(store.get('oz-pos-' + m.id)); } catch(e) {}
    if (!pos) {
      try {
        const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=hr&viewbox=15.75,46.0,16.3,45.65&bounded=1&q=' + encodeURIComponent(m.upit));
        const j = r.ok ? await r.json() : [];
        if (j[0]) { pos = [+j[0].lat, +j[0].lon]; store.set('oz-pos-' + m.id, JSON.stringify(pos)); }
      } catch(e) { /* ostaje približna točka */ }
      await new Promise(res => setTimeout(res, 1100));
    }
    if (Array.isArray(pos)) { m.lat = pos[0]; m.lng = pos[1]; cluster.removeLayer(markers[m.id]); markers[m.id].setLatLng(pos); if (cats[catOf(m)]) cluster.addLayer(markers[m.id]); }
  }
})();

/* ---------- Katarina, virtualna vodičica / Katarina, virtual guide ---------- */
/* Odgovori su unaprijed napisani i ne izmišljaju povijesne činjenice.
   Za povijesna pitanja odgovor je „nije provjereno“ dok ne stignu provjereni podaci. */
const KAT = {
  hr: {
    greet:'Pozdrav! Ja sam Katarina Zrinski, vaša vodičica kroz Zagreb. Odaberite temu ili me pitajte nešto.',
    chips:{ how:'Kako koristiti kartu', places:'Predstavi mjesta', quiz:'Pokreni kviz', history:'Povijesno pitanje' },
    how:'Na karti dodirnite crvenu ili plavu točku za podatke o mjestu. Gumb „Pokreni navigaciju“ otvara rutu u Google Mapsu ili Apple Mapsu. Gumb „Popis mjesta“ prikazuje sva mjesta.',
    places:'Na ovoj karti su devet mjesta. Crvena su glavna mjesta na ruti, a plava ostala mjesta obitelji Zrinski:\n',
    quizIntro:'Otvorit ću prvo mjesto s kvizom, Katarinin trg. Kviz za ovo mjesto je probni, i stvarna pitanja dolaze kasnije.',
    quizNone:'Kviz za to mjesto još nije pripremljen.',
    history:'Za ovo povijesno pitanje još nemam provjeren odgovor. Odgovor ću dodati čim bude potvrđen pouzdanim izvorom.',
    unknown:'Nisam siguran kako to razumjeti. Odaberite jednu od ponuđenih tema.',
    ttsOff:'Glas je isključen.', ttsOn:'Glas je uključen.'
  },
  en: {
    greet:'Hello! I am Katarina Zrinski, your guide through Zagreb. Choose a topic or ask me something.',
    chips:{ how:'How to use the map', places:'Introduce the places', quiz:'Start a quiz', history:'Historical question' },
    how:'On the map, tap a red or blue dot to see information about a place. The "Start navigation" button opens the route in Google Maps or Apple Maps. "List of places" shows all places.',
    places:'There are nine places on this map. Red ones are main places on the route, and blue ones are other places linked to the Zrinski family:\n',
    quizIntro:'I will open the first place with a quiz, Katarinin trg. The quiz for this place is a sample, and real questions come later.',
    quizNone:'The quiz for that place is not ready yet.',
    history:'I do not have a verified answer to this historical question yet. I will add one as soon as it is confirmed by a reliable source.',
    unknown:'I am not sure how to understand that. Please choose one of the topics offered.',
    ttsOff:'Sound is off.', ttsOn:'Sound is on.'
  }
};
let katSound = store.get('oz-kat-sound') !== 'off';
const katEl = { btn:$('#katBtn'), panel:$('#kat'), log:$('#katLog'), chips:$('#katChips'), sound:$('#katSound') };
function speak(text){
  if (!katSound || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\n/g, ' '));
  u.lang = lang === 'en' ? 'en-US' : 'hr-HR';
  speechSynthesis.speak(u);
}
function katSay(text, who){
  const p = document.createElement('div');
  p.className = who === 'me' ? 'me' : 'her';
  p.textContent = text;
  katEl.log.appendChild(p); katEl.log.scrollTop = katEl.log.scrollHeight;
  if (who !== 'me') speak(text);
}
function katChips(){
  const c = KAT[lang].chips;
  katEl.chips.innerHTML = Object.entries(c).map(([k, v]) => `<button type="button" data-kt="${k}">${esc(v)}</button>`).join('');
  katEl.sound.textContent = katSound ? '🔊' : '🔇';
  katEl.sound.setAttribute('aria-pressed', String(katSound));
}
function katAsk(k){
  const T = KAT[lang];
  katSay(T.chips[k], 'me');
  if (k === 'how') return katSay(T.how);
  if (k === 'places') {
    const list = MJESTA.map(m => `• ${m[lang].ime}`).join('\n');
    return katSay(T.places + list);
  }
  if (k === 'quiz') {
    katSay(T.quizIntro);
    const first = MJESTA.find(m => QUIZ[m.id]);
    return first ? setTimeout(() => openCard(first.id), 400) : katSay(T.quizNone);
  }
  if (k === 'history') return katSay(T.history);
  katSay(T.unknown);
}
katEl.btn.addEventListener('click', () => {
  const open = katEl.panel.hidden;
  katEl.panel.hidden = !open;
  katEl.btn.setAttribute('aria-expanded', String(open));
  if (open && !katEl.log.childElementCount) { katChips(); katSay(KAT[lang].greet); }
});
$('#katClose').addEventListener('click', () => { katEl.panel.hidden = true; katEl.btn.setAttribute('aria-expanded', 'false'); speechSynthesis && speechSynthesis.cancel(); });
katEl.chips.addEventListener('click', e => { const b = e.target.closest('[data-kt]'); if (b) katAsk(b.dataset.kt); });
katEl.sound.addEventListener('click', () => {
  katSound = !katSound; store.set('oz-kat-sound', katSound ? 'on' : 'off');
  if (!katSound && 'speechSynthesis' in window) speechSynthesis.cancel();
  katChips();
  katSay(KAT[lang][katSound ? 'ttsOn' : 'ttsOff'], 'her');
});
}
