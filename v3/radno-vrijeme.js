/* =====================================================================
   RADNO VRIJEME  —  uređuje se SAMO ova datoteka, bez diranja app.js.
   Dok je vrijednost null, aplikacija prikazuje „Radno vrijeme nije potvrđeno”.

   Primjer jednog mjesta (vrijednosti su izmišljene, samo pokazuju oblik):

   'primjer-mjesta': {
     potvrdeno: true,                          // true tek kad je podatak provjeren
     tjedan: { pon:'08:00-16:00', uto:'08:00-16:00', sri:'09:00-17:00',
               cet:'09:00-17:00', pet:'08:00-16:00', sub:'', ned:'' },   // '' = zatvoreno
                                               // dva razdoblja: '08:00-12:00, 13:00-16:00'
     sezone: [ { od:'04-01', do:'12-31',       // MM-DD; tjedan koji vrijedi u tom razdoblju
                 tjedan:{ sub:'10:00-16:00', ned:'10:00-16:00' } } ],
     posebno: { '2026-12-25':'', '2026-12-24':'10:00-13:00' },  // blagdani i iznimke
     najava: true,                             // posjet moguć uz prethodnu najavu
     zadnjiUlaz: '15:30',
     napomena: { hr:'Obilazak samo uz vodiča.', en:'Guided visits only.' },
     telefon: '+385 1 000 0000',
     web: 'https://…',
     izvor: 'https://…',
     provjereno: '2026-12-04'
   }
   Status (Otvoreno / Zatvoreno / Otvara u … / Uskoro se zatvara) računa se
   automatski po hrvatskom vremenu.
   ===================================================================== */
window.RADNO_VRIJEME = {
  'katarinin-trg':     null,
  'markov-trg':        null,
  'muzej-grada':       null,
  'katedrala': {
    potvrdeno: true,
    tjedan: { pon:'08:00-19:00', uto:'08:00-19:00', sri:'08:00-19:00', cet:'08:00-19:00', pet:'08:00-19:00', sub:'08:00-19:00', ned:'08:00-19:00' },
    napomena: { hr:'Ulaz besplatan.', en:'Free admission.' },
    cijena: { hr:'Ulaz besplatan', en:'Free admission' }
  },
  'zrinjevac':         null,
  'palaca-zrinski':    null,
  'gimnazija':         null,
  'os-petra-zrinskog': null,
  'rudnik-zrinski':    null
};
