// ─────────────────────────────────────────────────────────────
// TUTTI i contenuti del sito stanno qui.
// Per cambiare testi, servizi, contatti o link: modifica solo questo file.
// Testi presi dalla presentazione Kyma Lab. I valori tra [QUADRE] sono da completare.
// ─────────────────────────────────────────────────────────────

export const site = {
  nome: 'Manuela Bonaceto',
  ruolo: 'Coach CrossFit · Personal Trainer',
  brand: 'Kyma Lab',
  descrizione:
    'Manuela Bonaceto, coach CrossFit, atleta e mamma. Allenamento di forza, interval training, focus donna e allenamento in gravidanza a Kyma Lab.',

  hero: {
    kicker: 'Kyma Lab · Iniziamo insieme',
    titolo: 'Pronta a costruire\nla tua forza?',
    sottotitolo: 'Percorsi su misura per donne che vogliono sentirsi forti, toniche e serene. Dentro e fuori.',
    cta: 'Scrivimi su Instagram',
  },

  mantra: {
    titolo: 'Il mio mantra quotidiano',
    numero: '100%',
    testo: 'Un corpo in salute è il primo passo per una mente in pace con se stessi.',
  },

  chiSono: {
    titolo: 'Coach, atleta e mamma',
    intro: 'L’allenamento e la maternità mi insegnano ogni giorno disciplina e presenza reale.',
    punti: [
      { etichetta: 'Atleta sul campo', testo: 'Lavoro duro e tecnica costante.' },
      { etichetta: 'Coach CrossFit', testo: 'Energia, movimento funzionale e squadra.' },
      { etichetta: 'Mamma concreta', testo: 'Empatia, ascolto e gestione del tempo.' },
    ],
  },

  mamma: {
    titolo: 'Essere mamma al mio fianco',
    lead: 'So cosa significa incastrare impegni, famiglia e voglia di rinascere.',
    testo: 'Allenarsi non è sottrarre tempo: è restituirsi forza, lucidità e presenza.',
  },

  // Le foto si scelgono con il nome file in src/assets/ (senza estensione)
  pilastri: {
    kicker: 'Percorsi su misura a Kyma Lab',
    titolo: 'Tre pilastri per il tuo cambiamento',
    lista: [
      {
        nome: 'Allenamento di Forza',
        titolo: 'Allenamento di forza senza timori',
        breve: 'Corpo sinuoso senza paura dei pesi.',
        sottotitolo: 'Scolpisci e rafforza',
        testo: 'I pesi non appesantiscono: costruiscono forma armonica e sicurezza reale.',
        punti: [],
        chiusa: 'Sentiti forte e tonica ogni giorno.',
        foto: 'forza',
      },
      {
        nome: 'Interval Training',
        titolo: 'Interval training ad alta energia',
        breve: 'Resistenza dinamica e spinta metabolica.',
        sottotitolo: 'Supera i tuoi limiti',
        testo: '',
        punti: [
          { etichetta: 'Ritmo dinamico', testo: 'Sessioni intense e mai ripetitive.' },
          { etichetta: 'Resistenza reale', testo: 'Fiato e tenuta mentale.' },
          { etichetta: 'Spinta metabolica', testo: 'Attivazione efficace e duratura.' },
        ],
        chiusa: '',
        foto: 'interval',
      },
      {
        nome: 'Focus Donna',
        titolo: 'Focus donna: ascolto e rispetto',
        breve: 'Programmi mirati alle esigenze femminili.',
        sottotitolo: '',
        testo: '',
        punti: [
          { etichetta: 'Fasi e cicli', testo: 'Carichi modulati sulle tue energie.' },
          { etichetta: 'Benessere posturale', testo: 'Stabilità, core e controllo motorio.' },
          { etichetta: 'Fiducia duratura', testo: 'Autostima costruita passo dopo passo.' },
        ],
        chiusa: '',
        foto: 'coach',
      },
    ],
  },

  gravidanza: {
    titolo: 'Allenamento in gravidanza',
    testo: 'Movimento dolce e sicuro in ogni trimestre per accompagnare il corpo che cambia.',
    punti: [
      { etichetta: 'Mobilità e respiro', testo: 'Spazio, fluidità e sollievo.' },
      { etichetta: 'Forza adattata', testo: 'Carichi sicuri e postura protetta.' },
      { etichetta: 'Preparazione serena', testo: 'Vitalità fino al parto e post.' },
    ],
    foto: 'gravidanza',
  },

  prospettiva: {
    titolo: 'Cambio di prospettiva',
    prima: {
      titolo: 'Prima del percorso',
      punti: [
        { etichetta: 'Timore dei pesi', testo: 'Esitazione verso i carichi.' },
        { etichetta: 'Routine discontinua', testo: 'Poca costanza nel tempo.' },
        { etichetta: 'Stanchezza mentale', testo: 'Pochi spazi per sé.' },
      ],
    },
    dopo: {
      titolo: 'Con il nostro lavoro',
      punti: [
        { etichetta: 'Forza consapevole', testo: 'Padronanza e tonicità.' },
        { etichetta: 'Energia vitale', testo: 'Resistenza e metabolismo attivo.' },
        { etichetta: 'Mente serena', testo: 'Fiducia e equilibrio quotidiano.' },
      ],
    },
  },

  percorso: {
    titolo: 'Il nostro percorso in 4 tappe',
    tappe: [
      { fase: 'Ascolto', titolo: 'Conoscenza', testo: 'Obiettivi, storia e ritmi di vita.' },
      { fase: 'Tecnica', titolo: 'Fondamenta', testo: 'Movimento pulito e controllo del corpo.' },
      { fase: 'Progressione', titolo: 'Forza e ritmo', testo: 'Sfide graduali e spinta continua.' },
      { fase: 'Consapevolezza', titolo: 'Libertà', testo: 'Fiducia in sé dentro e fuori.' },
    ],
  },

  // Vuoto = sezione nascosta. Formato: { nome: 'Giulia', testo: '...' }
  testimonianze: [] as { nome: string; testo: string }[],

  contatti: {
    titolo: 'Pronta a costruire la tua forza?',
    testo: 'Scrivimi in direct su Instagram, o passa da Kyma Lab, per informazioni e consulenze.',
    instagram: 'manubonny_90', // IG personale di Manuela, username senza @
    instagramBrand: 'kyma_lab', // IG di Kyma Lab — vuoto = pulsante nascosto
    whatsapp: '', // es. '393331234567' — vuoto = pulsante nascosto
    whatsappMessaggio: 'Ciao Manuela! Vorrei informazioni sui tuoi percorsi.',
    email: '', // vuoto = pulsante nascosto
  },

  legale: {
    piva: '', // vuoto = non mostrata
  },
};

export const link = {
  instagram: `https://www.instagram.com/${site.contatti.instagram}/`,
  instagramBrand: site.contatti.instagramBrand
    ? `https://www.instagram.com/${site.contatti.instagramBrand}/`
    : '',
  whatsapp: site.contatti.whatsapp
    ? `https://wa.me/${site.contatti.whatsapp}?text=${encodeURIComponent(site.contatti.whatsappMessaggio)}`
    : '',
  email: site.contatti.email ? `mailto:${site.contatti.email}` : '',
};
