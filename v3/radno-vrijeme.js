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
   Dodatno: javno: true = javno mjesto (bez radnog vremena), zatvoreno: true = trajno zatvoreno,
   cijena: { hr:'…', en:'…' } = prikazuje se red s cijenom ispod radnog vremena.
   Status (Otvoreno / Zatvoreno / Otvara u … / Uskoro se zatvara) računa se
   automatski po hrvatskom vremenu.
   ===================================================================== */
window.RADNO_VRIJEME = {
  'katarinin-trg': {
    potvrdeno: true, javno: true,
    cijena: { hr:'Besplatno', en:'Free' }
  },
  'markov-trg': {
    potvrdeno: true, javno: true,
    cijena: { hr:'Besplatno', en:'Free' }
  },
  'muzej-grada': {
    potvrdeno: true,
    tjedan: { pon:'', uto:'10:00-18:00', sri:'10:00-18:00', cet:'10:00-18:00', pet:'10:00-18:00', sub:'10:00-18:00', ned:'10:00-14:00' },
    cijena: { hr:'Odrasli 8 €, obiteljska 13 €, učenici, studenti i umirovljenici 5 €, izložba 4 €',
              en:'Adults €8, family €13, students and pensioners €5, exhibition €4' },
    napomena: { hr:'Grupe preko 10 odraslih: 6 € po osobi. Grupe učenika, studenata i umirovljenika: 4 € po osobi.',
                en:'Groups of more than 10 adults: €6 per person. Groups of students and pensioners: €4 per person.' }
  },
  'katedrala': {
    potvrdeno: true,
    tjedan: { pon:'08:00-19:00', uto:'08:00-19:00', sri:'08:00-19:00', cet:'08:00-19:00', pet:'08:00-19:00', sub:'08:00-19:00', ned:'08:00-19:00' },
    napomena: { hr:'Ulaz besplatan.', en:'Free admission.' },
    cijena: { hr:'Ulaz besplatan', en:'Free admission' }
  },
  'zrinjevac': {
    potvrdeno: true, javno: true,
    cijena: { hr:'Besplatno', en:'Free' }
  },
  'palaca-zrinski': {
    potvrdeno: true, zatvoreno: true,
    cijena: { hr:'Trajno zatvoreno', en:'Permanently closed' }
  },
  'gimnazija': {
    potvrdeno: true,
    tjedan: { pon:'08:00-16:00', uto:'08:00-16:00', sri:'08:00-16:00', cet:'08:00-16:00', pet:'08:00-16:00', sub:'', ned:'' },
    web: 'https://www.katarinazrinski.hr',
    izvor: 'https://www.katarinazrinski.hr',
    cijena: { hr:'Nije primjenjivo', en:'Not applicable' }
  },
  'os-petra-zrinskog': {
    potvrdeno: false,
    cijena: { hr:'Nije primjenjivo', en:'Not applicable' }
  },
  'rudnik-zrinski': {
    potvrdeno: true,
    tjedan: { pon:'', uto:'', sri:'', cet:'', pet:'', sub:'10:00-16:00', ned:'10:00-16:00' },
    sezone: [ { od:'01-01', do:'03-31', tjedan:{ sub:'', ned:'' } } ],
    posebno: { '2026-04-05':'', '2026-04-06':'', '2026-11-01':'', '2026-12-25':'', '2026-12-26':'', '2027-01-01':'' },
    najava: true,
    zadnjiUlaz: '15:30',
    napomena: { hr:'Subotom i nedjeljom od travnja do prosinca, obilasci svakih pola sata uz vodiča. Zatvoreno na blagdane. Grupe od najmanje 20 osoba mogu dogovoriti posjet od ponedjeljka do petka.',
                en:'Saturdays and Sundays from April to December, guided tours every half hour. Closed on public holidays. Groups of at least 20 people can arrange a visit from Monday to Friday.' },
    telefon: '+385 1 4586317',
    cijena: { hr:'Odrasli 5 €, djeca 7–18 g. 3 €, studenti, umirovljenici i planinari 4 €, obiteljska 10 €',
              en:'Adults €5, children 7–18 €3, students, pensioners and hikers €4, family €10' },
    izvor: 'https://www.pp-medvednica.hr/o-nama/cjenik/'
  },
  'kafic-zrinski': {
    potvrdeno: true,
    tjedan: { pon:'07:00-24:00', uto:'07:00-24:00', sri:'07:00-24:00', cet:'07:00-24:00', pet:'07:00-24:00', sub:'07:00-24:00', ned:'' },
    napomena: { hr:'Drugi broj: 098 5088 41', en:'Second number: 098 5088 41' },
    telefon: '+385 1 4830 386',
    cijena: { hr:'Ulaz besplatan (cijene su u kafiću)', en:'Free entry (prices are inside the café)' }
  },
};
