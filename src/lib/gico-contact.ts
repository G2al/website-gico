// Contacts updated by GiCo (December 2026): separate Assistenza and Formazione areas.
const fullAddress = "Terza traversa Via Ambra, 8-10, 81038 Trentola Ducenta (CE)";

export const gicoContact = {
  name: "GiCo Società Cooperativa Sociale - Impresa Sociale",
  about: "La GiCo Società Cooperativa Sociale – Impresa Sociale è un’entità guidata dallo spirito di San Giuseppe Benedetto Cottolengo, il cui insegnamento ispira ogni nostra azione.",
  street: "Terza traversa Via Ambra, 8-10",
  city: "Trentola Ducenta (CE)",
  postalCode: "81038",
  fullAddress,
  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`,
  phone: "081 812 9450",
  phoneHref: "tel:+390818129450",
  email: "gico@gicocoop.it",
  pec: "gicoscarl@legalmail.it",
  trainingEmail: "formazione@gicocoop.it",
  areas: {
    assistenza: {
      label: "Centro Sociale – Area Assistenza",
      short: "Assistenza",
      phone: "081 812 9450",
      phoneHref: "tel:+390818129450",
      mobile: "+39 392 955 8315",
      mobileHref: "tel:+393929558315",
      whatsappHref: "https://wa.me/393929558315",
      email: "centrosociale@gicocoop.it",
      pec: "assistenza.gicocoop@legalmail.it",
    },
    formazione: {
      label: "Centro di Formazione – Area Formazione",
      short: "Formazione",
      phone: "081 812 9450",
      phoneHref: "tel:+390818129450",
      mobile: "+39 392 955 8866",
      mobileHref: "tel:+393929558866",
      whatsappHref: "https://wa.me/393929558866",
      email: "formazione@gicocoop.it",
      pec: "gicoscarl@legalmail.it",
    },
  },
  socialProfiles: [
    { platform: "Instagram", area: "Assistenza", href: "https://www.instagram.com/gicoassistenza/" },
    { platform: "Facebook", area: "Assistenza", href: "https://www.facebook.com/profile.php?id=100057523266078" },
    { platform: "Instagram", area: "Formazione", href: "https://www.instagram.com/gicoformazione/" },
    { platform: "Facebook", area: "Formazione", href: "https://www.facebook.com/gicoformazione" },
  ],
} as const;

export const contactAreas = [gicoContact.areas.assistenza, gicoContact.areas.formazione] as const;
