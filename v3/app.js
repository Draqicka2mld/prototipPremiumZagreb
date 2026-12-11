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
      prica:'Petar IV. Zrinski i Fran Krsto Frankopan dijele vrlo sličnu i povezanu sudbinu. Petar IV. Zrinski, hrvatski ban, vojskovođa, pjesnik i muž Katarine Zrinski (rođen 1621. u Vrbovcu), te Fran Krsto Frankopan, hrvatski plemić, vojskovođa, pjesnik i mlađi brat Ane Katarine Zrinski (rođen 1643. najvjerojatnije u Bosiljevu), bili su ključne povijesne ličnosti čiji su se životi isprepleli u borbi i tragičnom završetku. Obojica su najpoznatija kao glavni sudionici Zrinsko-Frankopanske urote protiv habsburškog apsolutizma i bečkog dvora. Zbog sudjelovanja u uroti poginuli su na jednak način: smaknuti su 1671. godine u Bečkom Novom Mestu, gdje su prvotno i pokopani, sve do 1919. godine kada su posmrtni ostaci obojice preneseni u Zagreb. Danas se spomen na Petra, Frana i Katarinu čuva u Zagrebačkoj katedrali Uznesenja Blažene Djevice Marije i svetih Stjepana i Ladislava. To je najveća hrvatska sakralna građevina i prepoznatljivi neogotički simbol Kaptola, koju je 1094. godine osnovao kralj Ladislav. Dok je u prošlosti bila utvrđeno središte crkvene moći i utočište u opasnim vremenima, katedrala je danas otvoreni simbol vjere, povijesti i dugotrajne obnove u srcu grada. Upravo su u njoj pokopani Petar IV. Zrinski i Fran Krsto Frankopan, a u svetištu katedrale nalazi se i skromna kamena memorijalna ploča s urezanim natpisom postavljena u čast Ani Katarini Zrinski kao podsjetnik na njezinu mučeničku smrt u zatočeništvu u Grazu. Katedralu možete posjetiti svaki dan od 8:00 do 19:00 sati, a ulaz je besplatan.',
      zanimljivost:'Godine 1971., na 300. obljetnicu njihova pogubljenja, postavljene su njihove biste i spomen-ploča.' },
    en:{ ime:'Zagreb Cathedral', adresa:'Kaptol 31',
      prica:'Petar IV Zrinski and Fran Krsto Frankopan shared a very similar and closely intertwined fate. Petar IV Zrinski, a Croatian ban (viceroy), military commander, poet, and husband of Katarina Zrinski (born in 1621 in Vrbovec), and Fran Krsto Frankopan, a Croatian nobleman, military commander, poet, and younger brother of Ana Katarina Zrinski (born in 1643, most likely in Bosiljevo), were key historical figures whose lives became intertwined through their struggle and tragic end. Both are best known as the leading participants in the Zrinski–Frankopan Conspiracy against Habsburg absolutism and the imperial court in Vienna. Due to their involvement in the conspiracy, they met the same fate: both were executed in 1671 in Wiener Neustadt, where they were initially buried. Their remains stayed there until 1919, when they were transferred to Zagreb. Today, the memory of Petar, Fran, and Katarina is preserved in the Zagreb Cathedral of the Assumption of the Blessed Virgin Mary and Saints Stephen and Ladislaus. It is the largest religious building in Croatia and a distinctive Neo-Gothic symbol of Kaptol, founded by King Ladislaus in 1094. While in the past it served as a fortified centre of ecclesiastical power and a refuge during times of danger, today the cathedral stands as an enduring symbol of faith, history, and continuous restoration in the heart of the city. Petar IV Zrinski and Fran Krsto Frankopan are buried inside the cathedral, while a modest stone memorial plaque bearing an engraved inscription is located in the cathedral’s sanctuary in honour of Ana Katarina Zrinski, commemorating her tragic death in captivity in Graz. The cathedral is open to visitors every day from 8:00 a.m. to 7:00 p.m., and admission is free.',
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


/* ---------- Pomoćne funkcije / Helpers ---------- */
function haversine(a, b){
  const R = 6371000, r = x => x * Math.PI / 180;
  const dLat = r(b[0] - a[0]), dLng = r(b[1] - a[1]);
  const h = Math.sin(dLat/2)**2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(dLng/2)**2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function fmtDist(m){ return m < 1000 ? Math.round(m / 10) * 10 + ' m' : (m / 1000).toFixed(m < 10000 ? 1 : 0).replace('.', lang === 'hr' ? ',' : '.') + ' km'; }
function fmtDur(s){ const m = Math.max(1, Math.round(s / 60)); if (m < 60) return m + ' min'; const h = Math.floor(m / 60), r = m % 60; return h + ' h' + (r ? ' ' + r + ' min' : ''); }
function clockIn(s){ return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'hr-HR', { timeZone:'Europe/Zagreb', hour:'2-digit', minute:'2-digit' }).format(new Date(Date.now() + s * 1000)); }
const place = id => MJESTA.find(x => x.id === id);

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

/* ---------- Kviz: zaseban ekran, pitanja iz kviz.js / Quiz: own screen, questions from kviz.js ---------- */
const QUIZ = window.KVIZ || {};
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

/* =====================================================================
   Kartica mjesta, radno vrijeme, upute i navigacija (u stilu Google Mapsa)
   Place sheet, opening hours, directions and navigation (Google Maps style)
   ===================================================================== */
const ICO = {
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  walk:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="13.5" cy="4" r="2"/><path d="M9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/></svg>',
  car:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 6c-.2-.6-.8-1-1.4-1h-11c-.7 0-1.2.4-1.4 1L3 12v8c0 .6.4 1 1 1h1c.6 0 1-.4 1-1v-1h12v1c0 .6.4 1 1 1h1c.6 0 1-.4 1-1v-8l-2.1-6zM6.5 16c-.8 0-1.5-.7-1.5-1.5S5.7 13 6.5 13s1.5.7 1.5 1.5S7.3 16 6.5 16zm11 0c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>',
  dir:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.7 11.3l-9-9a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4zM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5L14 14.5z"/></svg>',
  go:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4.5 20.3l.7.7L12 18l6.8 3 .7-.7z"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v13M7 8l5-5 5 5M5 13v7h14v-7"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 5l-7 7 7 7"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
  mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4zM23 9l-6 6M17 9l6 6"/></svg>'
};
const TURN = { 'left':'↰', 'right':'↱', 'slight left':'↖', 'slight right':'↗', 'sharp left':'↰', 'sharp right':'↱', 'straight':'↑', 'uturn':'↶' };

const CT = {
  hr:{ dir:'Upute', start:'Kreni', share:'Podijeli', copied:'Poveznica je kopirana.', about:'O mjestu', away:'zračne linije od vas',
       back:'Natrag', to:'Do', walk:'Pješice', car:'Automobilom', wait:'Tražim vašu lokaciju…', calc:'Računam rutu…',
       need:'Za upute je potrebna vaša lokacija. Dopustite pristup lokaciji u pregledniku i pokušajte ponovno.',
       fail:'Ruta trenutačno nije dostupna. Provjerite internetsku vezu i pokušajte ponovno.', retry:'Pokušaj ponovno',
       eta:'Dolazak u', steps:'Upute korak po korak', end:'Završi', arrived:'Stigli ste na odredište.', then:'zatim',
       note:'Rutu izračunava OSRM (FOSSGIS) iz podataka OpenStreetMapa. Pratite prometne znakove i stanje na cesti.' },
  en:{ dir:'Directions', start:'Start', share:'Share', copied:'Link copied.', about:'About', away:'in a straight line from you',
       back:'Back', to:'To', walk:'Walking', car:'Driving', wait:'Finding your location…', calc:'Calculating the route…',
       need:'Directions need your location. Allow location access in your browser and try again.',
       fail:'The route is not available right now. Check your connection and try again.', retry:'Try again',
       eta:'Arrive at', steps:'Step-by-step directions', end:'End', arrived:'You have arrived.', then:'then',
       note:'The route is calculated by OSRM (FOSSGIS) from OpenStreetMap data. Follow road signs and actual conditions.' }
};

/* ---------- Radno vrijeme (iz radno-vrijeme.js) / Opening hours ---------- */
const HOURS = window.RADNO_VRIJEME || {};
const DAYK = ['ned', 'pon', 'uto', 'sri', 'cet', 'pet', 'sub'];
const HT = {
  hr:{ open:'Otvoreno', closed:'Zatvoreno', soon:'Uskoro se zatvara', closes:'Zatvara u', opens:'Otvara u',
       appt:'Posjet uz prethodnu najavu', unc:'Radno vrijeme nije potvrđeno', uncNote:'Podatak još nije provjeren ili nije javno objavljen.',
       last:'Posljednji ulaz', source:'Izvor', checked:'provjereno', closedDay:'Zatvoreno', tomorrow:'sutra',
       days:['nedjelja','ponedjeljak','utorak','srijeda','četvrtak','petak','subota'], short:['ned','pon','uto','sri','čet','pet','sub'] },
  en:{ open:'Open', closed:'Closed', soon:'Closes soon', closes:'Closes', opens:'Opens',
       appt:'Visits by prior arrangement', unc:'Opening hours not confirmed', uncNote:'This information has not been checked yet or is not published.',
       last:'Last entry', source:'Source', checked:'checked', closedDay:'Closed', tomorrow:'tomorrow',
       days:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], short:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'] }
};
function zgNow(){
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone:'Europe/Zagreb', year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', hourCycle:'h23', weekday:'short' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { date:`${p.year}-${p.month}-${p.day}`, dow:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), min:(+p.hour % 24) * 60 + +p.minute };
}
function shiftDate(date, n){ const [y, m, d] = date.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); }
function parseR(str){
  const mm = x => { const [h, mi] = String(x).split(':').map(Number); return h * 60 + (mi || 0); };
  return String(str || '').split(',').map(s => s.trim()).filter(Boolean)
    .map(s => s.split(/[-–]/).map(x => x.trim())).map(([a, b]) => [mm(a), mm(b)]).filter(r => !isNaN(r[0]) && !isNaN(r[1]));
}
function weekFor(h, date){
  const md = date.slice(5);
  const z = (h.sezone || []).find(z => z.od <= z.do ? (md >= z.od && md <= z.do) : (md >= z.od || md <= z.do));
  return Object.assign({}, h.tjedan || {}, (z && z.tjedan) || {});
}
function rangesOn(h, date, dow){ return h.posebno && date in h.posebno ? parseR(h.posebno[date]) : parseR(weekFor(h, date)[DAYK[dow]]); }
const hm = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
function hoursStatus(h){
  const n = HT[lang];
  if (!h || !h.potvrdeno) return { cls:'unc', html:esc(n.unc) };
  const now = zgNow(), cur = rangesOn(h, now.date, now.dow).find(([a, b]) => now.min >= a && now.min < b);
  if (cur) return cur[1] - now.min <= 60
    ? { cls:'soon', html:`<b>${esc(n.soon)}</b> · ${hm(cur[1])}` }
    : { cls:'open', html:`<b>${esc(n.open)}</b> · ${esc(n.closes)} ${hm(cur[1])}` };
  for (let i = 0; i < 8; i++) {
    const date = shiftDate(now.date, i), dow = (now.dow + i) % 7;
    const r = rangesOn(h, date, dow).find(([a]) => i > 0 || a > now.min);
    if (r) return { cls:'closed', html:`<b>${esc(n.closed)}</b> · ${esc(n.opens)} ${i === 0 ? '' : esc(i === 1 ? n.tomorrow : n.short[dow]) + ' '}${hm(r[0])}` };
  }
  return h.najava ? { cls:'appt', html:esc(n.appt) } : { cls:'closed', html:`<b>${esc(n.closed)}</b>` };
}
function hoursDetail(h){
  const n = HT[lang], now = zgNow();
  let rows = '';
  for (let i = 0; i < 7; i++) {
    const date = shiftDate(now.date, i), dow = (now.dow + i) % 7, r = rangesOn(h, date, dow);
    rows += `<li${i === 0 ? ' class="today"' : ''}><span>${esc(n.days[dow])}</span><span>${r.length ? r.map(x => hm(x[0]) + '–' + hm(x[1])).join('<br>') : esc(n.closedDay)}</span></li>`;
  }
  const extra = [
    h.zadnjiUlaz ? `<p>${esc(n.last)}: <b>${esc(h.zadnjiUlaz)}</b></p>` : '',
    h.najava ? `<p>${esc(n.appt)}</p>` : '',
    h.napomena && h.napomena[lang] ? `<p>${esc(h.napomena[lang])}</p>` : '',
    h.izvor ? `<p class="src">${esc(n.source)}: <a href="${esc(h.izvor)}" target="_blank" rel="noopener">${esc(h.izvor.replace(/^https?:\/\//, '').split('/')[0])}</a>${h.provjereno ? ' · ' + esc(n.checked) + ' ' + esc(h.provjereno) : ''}</p>` : ''
  ].join('');
  return `<ul class="week">${rows}</ul>${extra}`;
}

/* ---------- List: stanja i povlačenje / Sheet: states and dragging ---------- */
const sheetEl = $('#card');
let snap = { peek:300, half:450, full:600 }, sheetState = 'peek';
function sheetH(){ return sheetEl.offsetHeight; }
function measureSheet(){
  const H = sheetH(), top = sheetEl.querySelector('.sh-top')?.offsetHeight || 150;
  const extra = sheetEl.dataset.view === 'place' ? 120 : 8;
  snap = { peek:Math.min(H, top + extra), half:Math.min(H, Math.max(top + extra + 40, Math.round(innerHeight * .55))), full:H };
}
function setSheet(state, animate = true){
  sheetState = state; sheetEl.dataset.state = state;
  sheetEl.classList.toggle('dragging', !animate);
  if (isPhone()) sheetEl.style.transform = `translateY(${sheetH() - snap[state]}px)`;
  if (state !== 'full') sheetEl.querySelector('.sh-scroll')?.scrollTo(0, 0);
}
function showSheet(view, state){
  sheetEl.dataset.view = view;
  const first = !sheetEl.classList.contains('open');
  sheetEl.classList.add('open');
  if (!isPhone()) { sheetEl.style.transform = ''; measureSheet(); return; }
  if (first) { sheetEl.classList.add('dragging'); sheetEl.style.transform = 'translateY(110%)'; }
  requestAnimationFrame(() => requestAnimationFrame(() => { measureSheet(); setSheet(state); }));
}
function focusPlace(m, z){
  measureSheet();
  const off = isPhone() ? [0, snap.peek / 2] : [-206, 0];
  const pt = map.project([m.lat, m.lng], z).add(off);
  map.flyTo(map.unproject(pt, z), z, { duration:.6, easeLinearity:.3 });
}

/* ---------- Kartica mjesta / Place card ---------- */
function openCard(id){
  const m = place(id); if (!m) return;
  if (rt && rt.id !== id) clearRoute();
  openId = id;
  if (gps.following && !(rt && rt.nav)) gps.follow(false);
  const t = TEKST[lang], d = m[lang], c = CT[lang], h = HOURS[m.id], st = hoursStatus(h);
  const dist = gps.ll ? `<span class="sep">·</span>${fmtDist(haversine(gps.ll, [m.lat, m.lng]))}` : '';
  const confirmed = !!(h && h.potvrdeno);
  sheetEl.innerHTML = `
    <div class="sh-top">
      <div class="grab" aria-hidden="true"></div>
      <div class="sh-head">
        <div class="ttl">
          <h2 id="cardTitle">${esc(d.ime)}</h2>
          <p class="sub"><i class="dot${m.ruta ? '' : ' o'}"></i>${esc(m.ruta ? t.mainTag : t.otherTag)}${dist}</p>
          <p class="hrs ${st.cls}">${st.html}</p>
        </div>
        <button type="button" class="ib" data-share aria-label="${esc(c.share)}">${ICO.share}</button>
        <button type="button" class="ib x" aria-label="${esc(t.close)}">✕</button>
      </div>
      <div class="actions">
        <button type="button" class="act primary" data-act="dir">${ICO.dir}${esc(c.dir)}</button>
        <button type="button" class="act" data-act="start">${ICO.go}${esc(c.start)}</button>
        <button type="button" class="act" data-share>${ICO.share}${esc(c.share)}</button>
      </div>
    </div>
    <div class="sh-scroll">
      <div class="photo${m.ruta ? '' : ' o'}">
        <div class="ph">${esc(t.nophoto)}</div>
        <img src="${encodeURI(SLIKE_PREFIKS + m.slika)}" alt="${esc(d.ime)}" onerror="this.remove()">
      </div>
      <div class="rows">
        <div class="row">${ICO.pin}<div>${esc(d.adresa)}</div></div>
        <div class="row hrow${confirmed ? ' tog' : ''}" ${confirmed ? 'role="button" tabindex="0" aria-expanded="false"' : ''}>${ICO.clock}
          <div class="grow"><span class="hrs ${st.cls}">${st.html}</span>${confirmed ? '' : `<small>${esc(HT[lang].uncNote)}</small>`}
            ${confirmed ? `<div class="hdet" hidden>${hoursDetail(h)}</div>` : ''}</div>
          ${confirmed ? `<span class="chev">${ICO.chev}</span>` : ''}
        </div>
        ${confirmed && h.telefon ? `<a class="row" href="tel:${esc(h.telefon.replace(/\s/g, ''))}">${ICO.phone}<div>${esc(h.telefon)}</div></a>` : ''}
        ${confirmed && h.web ? `<a class="row" href="${esc(h.web)}" target="_blank" rel="noopener">${ICO.web}<div>${esc(h.web.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</div></a>` : ''}
      </div>
      <section class="sec"><h3>${esc(c.about)}</h3><p class="story">${esc(d.prica)}</p></section>
      <section class="sec fact"><b>${esc(t.did)}</b>${esc(d.zanimljivost)}</section>
      <section class="sec">${galleryBlock(m)}</section>
    </div>`;
  if (isPhone()) setPanel(false);
  showSheet('place', 'peek');
  focusPlace(m, Math.max(map.getZoom(), m.ruta ? 17 : 15));
}
function closeCard(){
  if (!openId) return;
  clearRoute();
  sheetEl.classList.remove('open', 'dragging');
  sheetEl.style.transform = isPhone() ? 'translateY(110%)' : '';
  const back = document.querySelector(`.li[data-id="${openId}"]`); openId = null;
  if (back && $('#panel').classList.contains('open')) back.focus({ preventScroll:true });
}

/* ---------- Upute unutar stranice / In-page directions ---------- */
/* Rute: javni OSRM poslužitelji FOSSGIS-a (bez ključa i bez troška). Šalje se samo vaš položaj i odredište. */
const ROUTER = { walk:'https://routing.openstreetmap.de/routed-foot/route/v1/driving/',
                 car:'https://routing.openstreetmap.de/routed-car/route/v1/driving/' };
const routeLayer = L.layerGroup().addTo(map);
let rt = null;   /* { id, mode, res:{walk,car}, state, nav, step, line, from } */
async function fetchRoute(mode, from, to){
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 15000);
  try {
    const r = await fetch(`${ROUTER[mode]}${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson&steps=true`, { signal:ctl.signal });
    if (!r.ok) throw new Error('http ' + r.status);
    const j = await r.json();
    if (j.code !== 'Ok' || !j.routes || !j.routes.length) throw new Error('no route');
    return j.routes[0];
  } finally { clearTimeout(tm); }
}
function waitFix(){
  return new Promise((res, rej) => {
    if (gps.ll && gps.watching) return res(gps.ll);
    if (!gps.watching) { gps.start(); gps.first = false; gps.following = false; gps.ui(); }
    const t0 = Date.now(), iv = setInterval(() => {
      if (gps.ll) { clearInterval(iv); $('#toast').classList.remove('show'); res(gps.ll); }
      else if (!gps.watching || Date.now() - t0 > 25000) { clearInterval(iv); rej(); }
    }, 250);
  });
}
async function startDirections(id, thenNav){
  const m = place(id), keepMode = rt && rt.id === id ? rt.mode : 'walk';
  routeLayer.clearLayers();
  rt = { id, mode:keepMode, res:{}, state:'wait', nav:false, step:1 };
  renderRoute(); showSheet('route', 'peek');
  let from;
  try { from = await waitFix(); } catch (e) { if (rt && rt.id === id) { rt.state = 'need'; renderRoute(); } return; }
  if (!rt || rt.id !== id) return;
  rt.from = from; rt.state = 'calc'; renderRoute();
  const to = [m.lat, m.lng];
  const [w, c] = await Promise.allSettled([fetchRoute('walk', from, to), fetchRoute('car', from, to)]);
  if (!rt || rt.id !== id) return;
  rt.res = { walk:w.status === 'fulfilled' ? w.value : null, car:c.status === 'fulfilled' ? c.value : null };
  if (!rt.res[rt.mode]) rt.mode = rt.res.walk ? 'walk' : 'car';
  rt.state = rt.res[rt.mode] ? 'ok' : 'fail';
  renderRoute(); drawRoute(true);
  if (thenNav && rt.state === 'ok') beginNav();
}
function drawRoute(fit){
  routeLayer.clearLayers();
  const r = rt && rt.res && rt.res[rt.mode]; if (!r) return;
  const ll = r.geometry.coordinates.map(([x, y]) => [y, x]); rt.line = ll;
  const walk = rt.mode === 'walk';
  L.polyline(ll, { color:'#0b3d91', weight:walk ? 0 : 9, opacity:.9, interactive:false }).addTo(routeLayer);
  L.polyline(ll, { color:walk ? '#1a73e8' : '#4f9cff', weight:walk ? 6 : 6, dashArray:walk ? '0.1 10' : null, lineCap:'round', interactive:false }).addTo(routeLayer);
  const m = place(rt.id);
  L.circleMarker([m.lat, m.lng], { radius:7, color:'#fff', weight:3, fillColor:'#b3262f', fillOpacity:1, interactive:false }).addTo(routeLayer);
  if (fit) {
    measureSheet();
    const pad = isPhone() ? { paddingTopLeft:[40, 40], paddingBottomRight:[40, snap.peek + 30] } : { paddingTopLeft:[440, 50], paddingBottomRight:[60, 50] };
    map.fitBounds(L.latLngBounds(ll), Object.assign(pad, { maxZoom:17 }));
  }
}
function stepText(s){
  /* ime ulice prikazuje se zasebno (stepName), jer se nazivi ne mogu pouzdano sklanjati */
  const t = s.maneuver.type, mod = s.maneuver.modifier || '', ex = s.maneuver.exit || 1;
  if (lang === 'hr') {
    const D = { left:'lijevo', right:'desno', 'slight left':'blago lijevo', 'slight right':'blago desno', 'sharp left':'oštro lijevo', 'sharp right':'oštro desno', straight:'ravno' };
    if (t === 'depart') return 'Krenite';
    if (t === 'arrive') return 'Stigli ste na odredište';
    if (t === 'roundabout' || t === 'rotary') return `Na kružnom toku izađite na ${ex}. izlaz`;
    if (t === 'exit roundabout' || t === 'exit rotary') return 'Izađite s kružnog toka';
    if (mod === 'uturn') return 'Okrenite se';
    if (mod === 'straight' || t === 'new name' || (t === 'continue' && !D[mod])) return 'Nastavite ravno';
    if (t === 'fork') return 'Na račvanju držite se ' + (D[mod] || 'ravno');
    return D[mod] ? 'Skrenite ' + D[mod] : 'Nastavite';
  }
  const D = { left:'left', right:'right', 'slight left':'slightly left', 'slight right':'slightly right', 'sharp left':'sharp left', 'sharp right':'sharp right', straight:'straight' };
  if (t === 'depart') return 'Head off';
  if (t === 'arrive') return 'You have arrived';
  if (t === 'roundabout' || t === 'rotary') return `At the roundabout, take exit ${ex}`;
  if (t === 'exit roundabout' || t === 'exit rotary') return 'Exit the roundabout';
  if (mod === 'uturn') return 'Make a U-turn';
  if (mod === 'straight' || t === 'new name' || (t === 'continue' && !D[mod])) return 'Continue straight';
  if (t === 'fork') return 'At the fork, keep ' + (D[mod] || 'straight');
  return D[mod] ? 'Turn ' + D[mod] : 'Continue';
}
const stepName = s => s.maneuver.type === 'arrive' ? '' : (s.name || '');
const stepSay = s => stepText(s) + (stepName(s) ? ', ' + stepName(s) : '');
const stepLi = s => `<li><i>${stepIco(s)}</i><div>${esc(stepText(s))}<small>${[esc(stepName(s)), s.distance > 0 ? fmtDist(s.distance) : ''].filter(Boolean).join(' · ')}</small></div></li>`;
const stepIco = s => s.maneuver.type === 'arrive' ? '⚑' : (s.maneuver.type === 'roundabout' || s.maneuver.type === 'rotary') ? '↻' : (TURN[s.maneuver.modifier] || '↑');
function renderRoute(){
  if (!rt) return;
  const m = place(rt.id), c = CT[lang], r = rt.res[rt.mode];
  if (rt.nav && r) return renderNav();
  const tab = k => {
    const x = rt.res[k];
    return `<button type="button" class="tab${rt.mode === k ? ' on' : ''}" data-mode="${k}" aria-pressed="${rt.mode === k}" ${x ? '' : (rt.state === 'ok' ? 'disabled' : '')}>${ICO[k]}<span>${x ? fmtDur(x.duration) : '—'}</span></button>`;
  };
  let summary = '', steps = '';
  if (rt.state === 'wait' || rt.state === 'calc') summary = `<p class="rt-msg"><span class="spin"></span>${esc(rt.state === 'wait' ? c.wait : c.calc)}</p>`;
  else if (rt.state === 'need' || rt.state === 'fail') summary = `<p class="rt-msg err">${esc(rt.state === 'need' ? c.need : c.fail)}</p><div class="actions"><button type="button" class="act" data-act="retry">${esc(c.retry)}</button></div>`;
  else if (r) {
    summary = `<div class="rt-sum"><div><b class="${rt.mode}">${fmtDur(r.duration)}</b> <span>(${fmtDist(r.distance)})</span>
        <small>${esc(c.eta)} ${clockIn(r.duration)}</small></div>
        <button type="button" class="act primary big" data-act="nav">${ICO.go}${esc(c.start)}</button></div>`;
    steps = `<section class="sec"><h3>${esc(c.steps)}</h3><ol class="steps">${r.legs[0].steps.map(stepLi).join('')}</ol>
      <p class="rt-note">${esc(c.note)}</p></section>`;
  }
  sheetEl.innerHTML = `
    <div class="sh-top">
      <div class="grab" aria-hidden="true"></div>
      <div class="sh-head">
        <button type="button" class="ib" data-act="back" aria-label="${esc(c.back)}">${ICO.back}</button>
        <div class="ttl"><p class="sub">${esc(c.to)}</p><h2 id="cardTitle">${esc(m[lang].ime)}</h2></div>
        <button type="button" class="ib x" aria-label="${esc(TEKST[lang].close)}">✕</button>
      </div>
      <div class="tabs" role="group">${tab('walk')}${tab('car')}</div>
      ${summary}
    </div>
    <div class="sh-scroll">${steps}</div>`;
  if (sheetEl.classList.contains('open') && isPhone()) requestAnimationFrame(() => { measureSheet(); setSheet(sheetState === 'full' ? 'full' : sheetState, true); });
}

/* ---------- Navigacija uživo / Live navigation ---------- */
function beginNav(){
  if (!rt || !rt.res[rt.mode]) return;
  rt.nav = true; rt.step = 1; rt.lastReroute = Date.now(); rt.spoken = -1;
  gps.follow(true);
  if (gps.ll) map.setView(gps.ll, 17, { animate:true });
  renderNav(); showSheet('nav', 'peek');
}
function endNav(){ if (!rt) return; rt.nav = false; gps.follow(false); renderRoute(); drawRoute(true); }
function renderNav(){
  const c = CT[lang], r = rt.res[rt.mode], st = r.legs[0].steps, i = Math.min(rt.step, st.length - 1), s = st[i];
  const here = gps.ll || rt.from;
  const toNext = haversine(here, [s.maneuver.location[1], s.maneuver.location[0]]);
  let left = toNext; for (let k = i; k < st.length; k++) left += st[k].distance;
  const dur = r.distance ? r.duration * Math.min(1, left / r.distance) : 0;
  const nxt = st[i + 1];
  const arrived = rt.arrived;
  sheetEl.innerHTML = `
    <div class="sh-top nav">
      <div class="grab" aria-hidden="true"></div>
      <div class="nav-step${arrived ? ' done' : ''}">
        <i>${arrived ? '⚑' : stepIco(s)}</i>
        <div><b>${arrived ? esc(c.arrived) : esc(stepText(s))}</b>${arrived ? '' : `<small>${fmtDist(toNext)}${stepName(s) ? ' · ' + esc(stepName(s)) : ''}${nxt ? ` · ${esc(c.then)} ${stepIco(nxt)}` : ''}</small>`}</div>
      </div>
      <div class="nav-bar">
        <div><b class="${rt.mode}">${fmtDur(dur)}</b><small>${fmtDist(left)} · ${esc(c.eta)} ${clockIn(dur)}</small></div>
        <button type="button" class="ib" data-act="mute" aria-label="Zvuk">${katSound ? ICO.sound : ICO.mute}</button>
        <button type="button" class="act end" data-act="end">${esc(c.end)}</button>
      </div>
    </div>
    <div class="sh-scroll"><section class="sec"><ol class="steps">${st.slice(i).map(stepLi).join('')}</ol></section></div>`;
  if (isPhone()) requestAnimationFrame(() => { measureSheet(); setSheet(sheetState, false); });
  if (rt.spoken !== i && !arrived) { rt.spoken = i; speak(stepSay(s)); }
}
function navOnFix(ll){
  if (!rt || !rt.nav || !rt.res[rt.mode]) return;
  const st = rt.res[rt.mode].legs[0].steps, m = place(rt.id);
  if (!rt.arrived && haversine(ll, [m.lat, m.lng]) < 25) { rt.arrived = true; speak(CT[lang].arrived); return renderNav(); }
  while (rt.step < st.length - 1 && haversine(ll, [st[rt.step].maneuver.location[1], st[rt.step].maneuver.location[0]]) < 20) rt.step++;
  /* skretanje s rute: nova ruta najviše svakih 20 s */
  let near = Infinity; for (const p of rt.line) { const d = haversine(ll, p); if (d < near) near = d; if (near < 30) break; }
  if (near > 60 && Date.now() - rt.lastReroute > 20000) {
    rt.lastReroute = Date.now();
    fetchRoute(rt.mode, ll, [m.lat, m.lng]).then(r => { if (!rt || !rt.nav) return; rt.res[rt.mode] = r; rt.step = 1; drawRoute(false); renderNav(); }).catch(() => {});
  }
  renderNav();
}
function clearRoute(){
  if (!rt) return;
  if (rt.nav) gps.follow(false);
  rt = null; routeLayer.clearLayers();
}

/* ---------- Klikovi u listu / Sheet clicks ---------- */
sheetEl.addEventListener('click', async e => {
  if (e.target.closest('.x')) return closeCard();
  const a = e.target.closest('[data-act]'), md = e.target.closest('[data-mode]'), hr = e.target.closest('.hrow.tog');
  if (md && rt && rt.res[md.dataset.mode]) { rt.mode = md.dataset.mode; renderRoute(); drawRoute(true); return; }
  if (hr) {
    const det = hr.querySelector('.hdet'), open = det.hidden;
    det.hidden = !open; hr.setAttribute('aria-expanded', String(open)); hr.classList.toggle('open', open);
    if (open && isPhone() && sheetState === 'peek') setSheet('half');
    return;
  }
  if (e.target.closest('[data-share]') && openId) {
    const m = place(openId), url = location.href.split('#')[0] + '#' + m.id;
    try {
      if (navigator.share) await navigator.share({ title:m[lang].ime, text:m[lang].adresa, url });
      else { await navigator.clipboard.writeText(m[lang].ime + ' – ' + url); toast(CT[lang].copied); }
    } catch (err) {}
    return;
  }
  if (!a) return;
  const act = a.dataset.act;
  if (act === 'dir') startDirections(openId, false);
  if (act === 'start') startDirections(openId, true);
  if (act === 'retry') startDirections(rt ? rt.id : openId, false);
  if (act === 'nav') beginNav();
  if (act === 'end') endNav();
  if (act === 'mute') { katSound = !katSound; store.set('oz-kat-sound', katSound ? 'on' : 'off'); if (!katSound && 'speechSynthesis' in window) speechSynthesis.cancel(); renderNav(); }
  if (act === 'back') { const id = rt ? rt.id : openId; clearRoute(); openCard(id); }
});
sheetEl.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.hrow.tog')) { e.preventDefault(); e.target.click(); } });
map.on('click', () => { if (!(rt && rt.nav)) closeCard(); });   /* tijekom navigacije dodir karte ne zatvara list */
/* poveznica s #id otvara mjesto (npr. iz „Podijeli”) */
addEventListener('load', () => { const id = location.hash.slice(1); if (place(id)) setTimeout(() => openCard(id), 300); });

function layoutVars(){
  const r = document.documentElement.style;
  r.setProperty('--hdr', (document.querySelector('.top')?.offsetHeight || 66) + 'px');
  r.setProperty('--ftr', (document.querySelector('.bottom')?.offsetHeight || 56) + 'px');
}
layoutVars();
(function attribution(){
  const el = map.attributionControl && map.attributionControl.getContainer(); if (!el) return;
  const mini = () => { if (isPhone()) el.classList.add('mini'); };
  map.once('movestart', mini); setTimeout(mini, 8000);
  el.addEventListener('click', e => { if (el.classList.contains('mini')) { e.preventDefault(); el.classList.remove('mini'); setTimeout(mini, 8000); } });
})();
addEventListener('resize', () => { layoutVars(); if (openId && isPhone()) { measureSheet(); setSheet(sheetState, false); } });

/* Povlačenje lista prstom: prati prst, pa se zaustavi na najbližoj visini (uz brzinu zamaha) */
(function drag(){
  let g = null;
  sheetEl.addEventListener('touchstart', e => {
    if (!isPhone() || !sheetEl.classList.contains('open')) return;
    const top = e.target.closest('.sh-top'), sc = sheetEl.querySelector('.sh-scroll'), inScroll = e.target.closest('.sh-scroll');
    if (!top && !(inScroll && (sheetState !== 'full' || sc.scrollTop <= 0))) { g = null; return; }
    const tch = e.touches[0], now = performance.now();
    g = { x:tch.clientX, y:tch.clientY, base:sheetH() - snap[sheetState], fromScroll:!top, on:false, ty:0, lastY:tch.clientY, lastT:now, v:0 };
  }, { passive:true });
  sheetEl.addEventListener('touchmove', e => {
    if (!g) return;
    const tch = e.touches[0], dx = tch.clientX - g.x, dy = tch.clientY - g.y;
    if (!g.on) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy)) { g = null; return; }
      if (g.fromScroll && sheetState === 'full' && dy < 0) { g = null; return; }
      g.on = true; sheetEl.classList.add('dragging');
    }
    e.preventDefault();
    const now = performance.now();
    g.v = (tch.clientY - g.lastY) / Math.max(1, now - g.lastT); g.lastY = tch.clientY; g.lastT = now;
    let ty = g.base + dy;
    if (ty < 0) ty = -Math.sqrt(-ty) * 2;
    g.ty = Math.min(sheetH(), ty);
    sheetEl.style.transform = `translateY(${g.ty}px)`;
  }, { passive:false });
  const end = () => {
    if (!g || !g.on) { g = null; return; }
    const vis = sheetH() - g.ty, v = g.v, order = ['peek', 'half', 'full'], hs = order.map(k => snap[k]);
    g = null;
    const navOn = rt && rt.nav;
    if (!navOn && (vis < snap.peek * .55 || (v > .9 && vis < snap.peek + 40))) return closeCard();
    let i;
    if (v > .5) { i = 0; hs.forEach((h, k) => { if (h < vis - 10) i = k; }); }
    else if (v < -.5) { i = 2; for (let k = 2; k >= 0; k--) if (hs[k] > vis + 10) i = k; }
    else i = hs.reduce((best, h, k) => Math.abs(h - vis) < Math.abs(hs[best] - vis) ? k : best, 0);
    setSheet(order[i]);
  };
  sheetEl.addEventListener('touchend', end);
  sheetEl.addEventListener('touchcancel', end);
  sheetEl.addEventListener('click', e => { if (isPhone() && sheetState === 'peek' && e.target.closest('.sh-head .ttl')) setSheet('half'); });
})();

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
    navOnFix(ll);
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
  if (rt) renderRoute(); else if (openId) openCard(openId);
  if (typeof qsRender === 'function') { $('#quizBtnTxt').textContent = QS[l].title; if (!$('#quizScr').hidden) { qsBuild(); qsRender(); } }
  if (window.__katReady) katChips();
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
    how:'Dodirnite crvenu ili plavu točku na karti i otvorit će se podaci o mjestu. Gumb „Upute” pokazuje rutu pješice ili automobilom ovdje na karti, a „Kreni” vas vodi korak po korak. Gumb „Popis mjesta” prikazuje sva mjesta, a „Kviz” otvara kviz.',
    places:'Na ovoj karti su devet mjesta. Crvena su glavna mjesta na ruti, a plava ostala mjesta obitelji Zrinski:\n',
    quizIntro:'Otvaram kviz. Pitanja su zasad probna, a stvarna stižu uskoro.',
    quizNone:'Kviz za to mjesto još nije pripremljen.',
    history:'Za ovo povijesno pitanje još nemam provjeren odgovor. Odgovor ću dodati čim bude potvrđen pouzdanim izvorom.',
    unknown:'Nisam siguran kako to razumjeti. Odaberite jednu od ponuđenih tema.',
    ttsOff:'Glas je isključen.', ttsOn:'Glas je uključen.'
  },
  en: {
    greet:'Hello! I am Katarina Zrinski, your guide through Zagreb. Choose a topic or ask me something.',
    chips:{ how:'How to use the map', places:'Introduce the places', quiz:'Start a quiz', history:'Historical question' },
    how:'Tap a red or blue dot on the map to open information about a place. "Directions" shows the walking or driving route here on the map, and "Start" guides you step by step. "List of places" shows all places, and "Quiz" opens the quiz.',
    places:'There are nine places on this map. Red ones are main places on the route, and blue ones are other places linked to the Zrinski family:\n',
    quizIntro:'Opening the quiz. The questions are samples for now, and real ones are coming soon.',
    quizNone:'The quiz for that place is not ready yet.',
    history:'I do not have a verified answer to this historical question yet. I will add one as soon as it is confirmed by a reliable source.',
    unknown:'I am not sure how to understand that. Please choose one of the topics offered.',
    ttsOff:'Sound is off.', ttsOn:'Sound is on.'
  }
};
let katSound = store.get('oz-kat-sound') !== 'off';
/* Katarinin gumb živi u donjem lijevom kutu karte (ne prekriva izvore karte, popis ni podnožje) */
const KatCtl = L.Control.extend({ onAdd(){ const d = L.DomUtil.create('div', 'kat-ctl'); d.appendChild($('#katBtn')); L.DomEvent.disableClickPropagation(d); return d; } });
new KatCtl({ position:'bottomleft' }).addTo(map);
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
    return setTimeout(() => { katEl.panel.hidden = true; katEl.btn.setAttribute('aria-expanded', 'false'); qsOpen(); }, 500);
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
window.__katReady = true;
}
