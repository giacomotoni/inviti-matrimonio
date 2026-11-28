/*
 * ─────────────────────────────────────────────────────────────
 *  CONTENUTI DEL MATRIMONIO — modifica solo questo file.
 *  Rimuovi (o metti a null) i blocchi opzionali che non servono.
 *  Le righe con TODO sono ancora segnaposto.
 * ─────────────────────────────────────────────────────────────
 */
window.WEDDING = {
  couple: { first: "Giacomo", second: "Francesca" },

  // Data e ora della cerimonia, con il fuso orario del luogo.
  date: "2027-07-31T11:00:00+02:00",
  // Fine della festa (usata per "Aggiungi al calendario"). TODO: confermare
  end: "2027-07-31T23:00:00+02:00",
  timeZone: "Europe/Rome",
  place: "Treviso",

  welcome:
    "Abbiamo deciso di dirci sì, e non potremmo immaginare questo giorno senza di voi. Qui trovate tutto quello che serve sapere: orari, luoghi, regali e qualche consiglio pratico.",

  // ── Programma della giornata ─────────────────────────────────
  // icon: rings | glass | dinner | cake | music | camera
  // TODO: gli orari dopo la cerimonia sono stime, da sistemare con la villa.
  timeline: [
    {
      time: "11:00",
      icon: "rings",
      title: "Cerimonia",
      place: "Duomo di Treviso",
      text: "Vi chiediamo di arrivare una ventina di minuti prima.",
    },
    {
      time: "12:30",
      icon: "camera",
      title: "Foto e trasferimento",
      place: "Villa Corner della Regina",
      text: "Ci spostiamo in villa a Cavasagra di Vedelago: circa 30 minuti in auto.",
    },
    { time: "13:00", icon: "glass", title: "Aperitivo in giardino", place: "Villa Corner della Regina" },
    { time: "14:30", icon: "dinner", title: "Pranzo", place: "Villa Corner della Regina" },
    { time: "18:00", icon: "cake", title: "Taglio della torta" },
    { time: "18:30", icon: "music", title: "Si balla!", text: "Fino a quando le gambe reggono." },
  ],

  // ── Luoghi ───────────────────────────────────────────────────
  venues: [
    {
      label: "Cerimonia religiosa",
      name: "Duomo di Treviso",
      address: "Piazza del Duomo, 31100 Treviso TV",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Duomo+di+Treviso",
    },
    {
      label: "Ricevimento",
      name: "Villa Corner della Regina",
      address: "Via Corriva 10, 31050 Cavasagra di Vedelago TV",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Villa+Corner+della+Regina+Cavasagra",
    },
  ],

  // ── Regali ───────────────────────────────────────────────────
  gifts: {
    intro: "La vostra presenza è il regalo più bello. Se desiderate farci un dono, potete farlo con un bonifico.",
    // TODO: inserire i dati bancari reali.
    bank: {
      holder: "Giacomo e Francesca",
      iban: "IT00 X000 0000 0000 0000 0000 000",
      bic: "XXXXITXXXXX",
      bankName: "Banca Esempio",
      reason: "Regalo di nozze Giacomo e Francesca",
    },
    // Opzionale: link a una lista nozze online. null per nasconderlo.
    registry: null,
    // registry: { label: "Lista nozze online", url: "https://..." },
  },

  // ── Conferma presenza ────────────────────────────────────────
  rsvp: {
    deadline: "2027-06-15", // TODO: confermare
    // Opzionale: link a Google Form / Tally / Typeform. null per nascondere il pulsante.
    formUrl: null,
    // TODO: numeri di telefono reali.
    contacts: [
      { name: "Giacomo", phone: "+39 333 000 0000" },
      { name: "Francesca", phone: "+39 333 000 0001" },
    ],
  },

  // ── Buono a sapersi ──────────────────────────────────────────
  // TODO: rivedere le risposte.
  faq: [
    {
      q: "C'è un dress code?",
      a: "Elegante ma comodo: a fine luglio farà caldo e parte della festa sarà in giardino. Consigliamo tacchi larghi!",
    },
    {
      q: "Dove posso parcheggiare?",
      a: "Il centro di Treviso ha zone a traffico limitato: vi consigliamo i parcheggi appena fuori dalle mura. Anche la villa dispone di parcheggio.",
    },
    {
      q: "Dove posso dormire?",
      a: "Scriveteci e vi consigliamo qualche struttura vicino alla villa o a Treviso.",
    },
    {
      q: "Allergie o intolleranze?",
      a: "Fatecelo sapere quando confermate la presenza.",
    },
  ],

  closing: "Non vediamo l'ora di festeggiare con voi.",
};
