// ─────────────────────────────────────────────────────────────
// TUTTI i contenuti del sito stanno qui.
// Per cambiare testi, servizi, contatti o link: modifica solo questo file.
// I valori tra [QUADRE] sono segnaposto da sostituire.
// ─────────────────────────────────────────────────────────────

export const site = {
  nome: 'Manuela Bonaceto',
  ruolo: 'Personal Trainer',
  citta: '[Città]',
  descrizione:
    'Personal training su misura: allenamenti individuali, coaching online e programmi per tornare in forma con metodo.',

  hero: {
    titolo: 'Allenati con metodo.\nSenti la differenza.',
    sottotitolo:
      'Percorsi personalizzati per forza, dimagrimento e benessere. In palestra, all’aperto o online.',
    cta: 'Prenota una consulenza gratuita',
  },

  chiSono: {
    titolo: 'Chi sono',
    testo: [
      '[Breve presentazione: chi è Manuela, da quanto allena, cosa la appassiona.]',
      '[Approccio: come lavora con i clienti, a chi si rivolge.]',
    ],
    certificazioni: ['[Certificazione 1]', '[Certificazione 2]', '[Certificazione 3]'],
  },

  servizi: [
    {
      titolo: 'Personal training 1:1',
      testo: 'Sedute individuali con programma costruito sui tuoi obiettivi e sul tuo punto di partenza.',
      prezzo: '[da € —]',
    },
    {
      titolo: 'Coaching online',
      testo: 'Scheda personalizzata, video-check della tecnica e aggiornamenti settimanali, ovunque tu sia.',
      prezzo: '[da € —/mese]',
    },
    {
      titolo: 'Small group',
      testo: 'Allenamenti in piccoli gruppi: la motivazione del gruppo, l’attenzione del personal.',
      prezzo: '[da € —]',
    },
  ],

  testimonianze: [
    { nome: '[Nome]', testo: '[Recensione di un cliente.]' },
    { nome: '[Nome]', testo: '[Recensione di un cliente.]' },
    { nome: '[Nome]', testo: '[Recensione di un cliente.]' },
  ],

  contatti: {
    instagram: 'manuelabonaceto', // [username IG senza @ — da verificare]
    whatsapp: '39XXXXXXXXXX', // numero con prefisso internazionale, solo cifre
    whatsappMessaggio: 'Ciao Manuela! Vorrei informazioni sul personal training.',
    email: '[email@esempio.invalid]',
    zona: '[Palestra / zona in cui allena]',
  },

  legale: {
    piva: '[P.IVA]',
  },
} as const;

export const link = {
  instagram: `https://instagram.com/${site.contatti.instagram}`,
  whatsapp: `https://wa.me/${site.contatti.whatsapp}?text=${encodeURIComponent(site.contatti.whatsappMessaggio)}`,
  email: `mailto:${site.contatti.email}`,
};
