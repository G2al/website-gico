// Texts supplied by GiCo (December 2026) for the «Formazione finanziata» page.
export type FundedProject = {
  id: string;
  title: string;
  period?: string;
  paragraphs: readonly string[];
  lists?: readonly { title: string; items: readonly string[] }[];
  facts?: readonly { label: string; value: string }[];
  references?: string;
  partners?: string;
  link?: { label: string; href: string };
};

export const currentProjects: readonly FundedProject[] = [
  {
    id: "par-gol",
    title: "PAR GOL – Garanzia di Occupabilità dei Lavoratori",
    period: "2023-2026",
    paragraphs: [
      "Dal 2023 al 2026 GiCo ha gestito, in qualità di soggetto realizzatore, percorsi formativi finanziati nell’ambito del Piano Attuativo Regionale (PAR) GOL della Regione Campania, finalizzati all’aggiornamento e alla riqualificazione delle competenze professionali, nonché all’inserimento e al reinserimento nel mercato del lavoro.",
    ],
    lists: [
      { title: "Percorsi brevi – Aggiornamento e attestazione delle competenze (Upskilling)", items: ["Competenze digitali di base", "Inglese per la gestione amministrativa"] },
      { title: "Percorsi di lunga durata – Riqualificazione e conseguimento di qualifiche professionali (Reskilling)", items: ["Operatore socio-assistenziale (OSA)", "Operatore dell’infanzia (OPI)", "Segretario coordinatore amministrativo", "Assistente all’autonomia e alla comunicazione delle persone con disabilità (ASACOM)", "Operatore amministrativo contabile", "Operatore segretariale", "Addetto alla cura e pulizia di spazi ed ambienti", "Operatore alle casse"] },
    ],
    facts: [{ label: "ID istanza GiCo", value: "442" }, { label: "Periodo di attuazione", value: "2023-2026" }],
    references: "PNRR – Missione 5, Componente 1, Riforma 1.1 – Politiche attive del lavoro e formazione, finanziato dall’Unione europea – NextGenerationEU. Decreto interministeriale del 5 novembre 2021; Deliberazione della Giunta Regionale della Campania n. 281 del 7 giugno 2022; Decreto Dirigenziale n. 412 del 5 agosto 2022 e successive modifiche e integrazioni; Decreto Dirigenziale n. 1523 del 28 novembre 2023.",
    link: { label: "Cataloghi e convenzioni PAR GOL", href: "/par-gol" },
  },
  {
    id: "autoimpiego",
    title: "Progetto Autoimpiego",
    period: "2026",
    paragraphs: [
      "Nel 2026 GiCo è stata ammessa quale Soggetto Esecutore del Progetto per l’Autoimpiego, promosso dal Ministero del Lavoro e delle Politiche Sociali e attuato dall’Ente Nazionale per il Microcredito (ENM), nell’ambito del PNRR.",
      "Il progetto prevede percorsi gratuiti di formazione e accompagnamento all’autoimprenditorialità della durata complessiva di 100 ore, rivolti ai giovani under 35 interessati ad avviare un’attività imprenditoriale, autonoma o libero-professionale.",
      "I percorsi sono finalizzati allo sviluppo delle competenze imprenditoriali, alla definizione del business plan e all’accompagnamento verso le misure di incentivazione Resto al Sud 2.0 e Autoimpiego Centro-Nord, gestite da Invitalia.",
    ],
    references: "PNRR – Missione 5, Componente 1, Riforma 1.1; D.L. n. 60/2024, convertito dalla Legge n. 95/2024; Decreto interministeriale dell’11 luglio 2025.",
  },
  {
    id: "crescere-green",
    title: "Crescere Green",
    period: "2026",
    paragraphs: [
      "Nel 2026 GiCo ha realizzato percorsi formativi nell’ambito del Progetto pilota «Crescere Green», promosso dal Ministero del Lavoro e delle Politiche Sociali e finanziato dall’Unione europea – NextGenerationEU, attraverso le risorse del PNRR.",
      "Il progetto ha previsto percorsi gratuiti di aggiornamento professionale della durata massima di 40 ore per modulo, rivolti a disoccupati, studenti, tirocinanti e altre categorie di destinatari individuate dall’avviso.",
      "Le attività formative hanno avuto come obiettivo lo sviluppo delle competenze green, con particolare attenzione alla sostenibilità ambientale, alla transizione ecologica, all’efficienza energetica e all’utilizzo responsabile delle risorse, con rilascio dell’attestazione di messa in trasparenza delle competenze acquisite.",
    ],
    references: "PNRR – Missione 7, REPowerEU, Investimento 10; Decreto Direttoriale n. 3 del 1° aprile 2025; Decreto Direttoriale n. 49 del 1° agosto 2025.",
  },
];

export const archiveProjects: readonly FundedProject[] = [
  {
    id: "garanzia-giovani",
    title: "Catalogo formativo Garanzia Giovani",
    period: "2016 e 2018",
    paragraphs: [
      "GiCo ha realizzato percorsi formativi finanziati dalla Regione Campania nell’ambito del Programma Garanzia Giovani, iniziativa europea finalizzata a favorire l’acquisizione di competenze professionali e l’inserimento lavorativo dei giovani non impegnati in attività lavorative, di studio o di formazione (NEET).",
      "Nelle annualità 2016 e 2018 GiCo ha realizzato complessivamente dieci percorsi formativi, ciascuno della durata di 200 ore, di cui sei di informatica e quattro di lingua inglese. Successivamente, ha erogato anche percorsi finalizzati al conseguimento della qualifica professionale di Operatore dell’Infanzia (OPI).",
    ],
    references: "PON Iniziativa Occupazione Giovani (IOG) 2014-2020; PAR Garanzia Giovani Regione Campania – Misura 2A «Formazione mirata all’inserimento lavorativo»; Decreto Dirigenziale n. 125 del 5 maggio 2015; Decreto Dirigenziale n. 1289 del 9 dicembre 2019.",
  },
  {
    id: "voucher-pfa",
    title: "Voucher P.F.A. – Percorsi Formativi Accessibili",
    paragraphs: [
      "GiCo ha realizzato percorsi formativi finalizzati al conseguimento della qualifica professionale di Operatore Socio-Sanitario (OSS) nell’ambito della misura Voucher P.F.A. – Percorsi Formativi Accessibili, promossa dalla Regione Campania e finanziata attraverso il Fondo Sociale Europeo.",
      "L’iniziativa ha favorito l’accesso alla formazione professionale delle persone con disabilità, attraverso modalità didattiche e organizzative personalizzate, promuovendone l’autonomia, l’inclusione sociale e l’inserimento lavorativo.",
      "La misura ha previsto l’erogazione di voucher individuali fino a 3.500 euro a copertura totale o parziale delle spese di iscrizione.",
    ],
    references: "POR Campania FSE 2014-2020 – Asse II, Obiettivo Specifico 7, Azione 9.2.1; D.G.R. n. 830 del 4 dicembre 2018; D.G.R. n. 80 del 22 febbraio 2022; Decreto Dirigenziale n. 254 del 15 luglio 2019; Decreto Dirigenziale n. 90 del 24 marzo 2022.",
  },
  {
    id: "ex-cub",
    title: "Formazione e riqualificazione professionale dei lavoratori ex CUB",
    period: "2016-2017",
    paragraphs: [
      "GiCo ha realizzato percorsi formativi finanziati dalla Regione Campania nell’ambito del programma di riqualificazione e ricollocazione professionale dei lavoratori dei Consorzi di Bacino (CUB), operanti nel settore del ciclo integrato dei rifiuti e dei servizi di pubblica utilità.",
      "Da settembre 2016 a gennaio 2017 GiCo ha erogato un corso per Operatore per il trattamento e il recupero dei rifiuti, rivolto a 20 lavoratori. Da marzo a maggio 2017 ha realizzato un ulteriore percorso integrativo di 200 ore, finalizzato al conseguimento della qualifica di Operatore specializzato per il trattamento e recupero dei rifiuti.",
      "Le attività hanno riguardato la normativa ambientale, le tecniche di trattamento e recupero dei rifiuti, la raccolta differenziata e i processi di compostaggio.",
    ],
    references: "Legge Regionale n. 14 del 26 maggio 2016; D.G.R. n. 354 del 6 luglio 2016; Decreto Dirigenziale n. 242 dell’11 luglio 2016.",
  },
  {
    id: "ricollocami",
    title: "Programma Ricollocami – Garanzia Over",
    period: "2018-2019",
    paragraphs: [
      "GiCo ha realizzato percorsi formativi finanziati dalla Regione Campania nell’ambito del Programma Ricollocami – Garanzia Over, finalizzati all’aggiornamento delle competenze e alla riqualificazione professionale dei lavoratori fuoriusciti dal mercato del lavoro e beneficiari di ammortizzatori sociali in deroga.",
    ],
    lists: [{ title: "Percorsi realizzati nel biennio 2018-2019", items: ["Informatica finalizzata al conseguimento della certificazione ECDL", "Operatore meccanico", "Tecnico esperto di processi meccanici"] }],
    references: "POR Campania 2014-2020 – Programma Ricollocami/Garanzia Over.",
  },
  {
    id: "media-world",
    title: "Progetto «Media World nell’Agro Aversano»",
    period: "2008-2010",
    paragraphs: [
      "GiCo ha operato quale ente capofila del progetto «Media World nell’Agro Aversano», cofinanziato dalla Fondazione per il Sud (oggi Fondazione CON IL SUD), finalizzato al contrasto della dispersione scolastica, alla promozione della legalità e allo sviluppo delle competenze digitali e comunicative dei giovani.",
      "Il progetto ha coinvolto circa 70 studenti della scuola secondaria superiore, attraverso attività formative, laboratori informatici e giornalistici, culminati nella realizzazione di un periodico cartaceo e digitale.",
    ],
    partners: "I.T.C.S. «Alfonso Gallo» di Aversa, Piccola Casa della Divina Provvidenza – Cottolengo di Trentola Ducenta e Proodos di Napoli.",
    facts: [{ label: "Periodo di realizzazione", value: "4 agosto 2008 – 4 agosto 2010" }],
  },
];

export const otherExperiences = [
  {
    title: "Formazione dei volontari del Servizio Civile Nazionale (2002-2020)",
    paragraphs: [
      "Dal 2002 al 2020 GiCo ha realizzato attività di formazione generale e specifica per circa 1.000 giovani impegnati nei progetti di Servizio Civile Nazionale, assegnati a diverse sedi dalla Presidenza del Consiglio dei Ministri – Ufficio Nazionale per il Servizio Civile.",
      "Nell’ambito di tali attività GiCo ha maturato esperienze di collaborazione con i Comuni di Carinaro, Tora e Piccilli, Anzio, Nettuno, Lusciano e Casapesenna, nonché con l’Associazione ARES Ricerca e Sviluppo di Napoli.",
    ],
  },
  {
    title: "Collaborazioni con istituti scolastici",
    paragraphs: ["GiCo ha collaborato con l’Istituto Tecnico Commerciale Statale «Alfonso Gallo» di Aversa nella realizzazione di progetti educativi e formativi finalizzati al contrasto della dispersione scolastica, alla promozione della cultura della legalità e allo sviluppo delle competenze degli studenti."],
  },
  {
    title: "Formazione socio-sanitaria in collaborazione con enti nazionali",
    paragraphs: ["GiCo ha maturato esperienze di collaborazione e convenzione con l’Associazione Seneca di Bologna e con la Piccola Casa della Divina Provvidenza – Cottolengo, nell’ambito della formazione professionale degli operatori socio-sanitari."],
  },
] as const;
