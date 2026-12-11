/* =====================================================================
   KVIZ  —  pitanja se uređuju SAMO ovdje. Kviz je zaseban (gumb „Kviz”),
   nije vezan uz otvaranje lokacije. Ključ je id mjesta, samo za oznaku teme.
   ok:true označava točan odgovor; multi:true dopušta više točnih odgovora.
   tezina: 'lako' | 'srednje' | 'tesko'
   SVA PITANJA ISPOD SU PROBNA i bit će zamijenjena stvarnima iz Word dokumenta.
   ===================================================================== */
window.KVIZ = {
  'katarinin-trg': [
    { tezina:'lako',
      q:{ hr:'Probno pitanje 1: koja je oznaka točnog odgovora?', en:'Sample question 1: which answer is marked correct?' },
      o:[ { t:{hr:'Odgovor A', en:'Answer A'}, ok:true }, { t:{hr:'Odgovor B', en:'Answer B'} }, { t:{hr:'Odgovor C', en:'Answer C'} } ],
      exp:{ hr:'Ovo je probno objašnjenje. Stvarni tekst dolazi iz dokumenta.', en:'This is a sample explanation. Real text will come from the document.' } },
    { tezina:'srednje', multi:true,
      q:{ hr:'Probno pitanje 2 (više odgovora): odaberi sve točne.', en:'Sample question 2 (multiple answers): choose all correct.' },
      o:[ { t:{hr:'Odgovor A', en:'Answer A'}, ok:true }, { t:{hr:'Odgovor B', en:'Answer B'}, ok:true }, { t:{hr:'Odgovor C', en:'Answer C'} } ],
      exp:{ hr:'Probno objašnjenje za više točnih odgovora.', en:'Sample explanation for several correct answers.' } }
  ]
};
