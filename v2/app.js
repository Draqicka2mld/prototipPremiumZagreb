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

/* ---------- Kartica / Place card ---------- */
function openCard(id){
  const m = MJESTA.find(x => x.id === id); if (!m) return;
  openId = id;
  if (gps.following) gps.follow(false);   /* otvorena kartica: karta ne bježi za GPS-om */
  const t = TEKST[lang], d = m[lang];
  $('#card').innerHTML = `
    <div class="pic${m.ruta ? '' : ' o'}">
      <img src="${encodeURI(SLIKE_PREFIKS + m.slika)}" alt="${esc(d.ime)}" onerror="this.remove()">
      <div class="ph">${esc(d.ime)}<small>${esc(t.nophoto)}</small></div>
      <button type="button" class="x" aria-label="${esc(t.close)}">✕</button>
    </div>
    <div class="body">
      <span class="tag${m.ruta ? '' : ' o'}">${esc(m.ruta ? t.mainTag : t.otherTag)}</span>
      <h2 id="cardTitle">${esc(d.ime)}</h2>
      <p class="addr">${esc(d.adresa)}</p>
      <p class="story">${esc(d.prica)}</p>
      <div class="fact"><b>${esc(t.did)}</b> ${esc(d.zanimljivost)}</div>
    </div>`;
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
}
