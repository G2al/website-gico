import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/institutional-page";
import { CourseGrid } from "@/components/course-grid";
import { coursesIn } from "@/lib/courses";
import { logos } from "@/lib/logos";
import { PartnerCards, type Partner } from "@/components/partner-cards";
import "@/components/training-pages.css";

export const metadata: Metadata = {
  title: "Certificazioni Informatiche | GiCo – Centro Edoardo Apicella",
  description: "Certificazioni informatiche presso il Centro Edoardo Apicella: Ei-Center CERTIPASS, PEKIT Center, EQIA Point e convenzione ISORS. DigComp 2.2 e DigCompEdu. EIPASS, PEKIT, LIM, Tablet e Coding.",
};

const entities: Partner[] = [
  { name: "EIPASS – CERTIPASS", badge: "Dal 2015", text: "GiCo è Ei-Center per i corsi CERTIPASS e le certificazioni EIPASS.", logo: logos.eipass },
  { name: "PEKIT – Fondazione Sviluppo Europa", badge: "Dal 2021", text: "GiCo è PEKIT Center per le certificazioni informatiche PEKIT.", logo: logos.pekit },
  { name: "EQIA (già IDPASS), gestore INTERTEK", badge: "Dal 2026", text: "GiCo è EQIA Point.", logo: logos.eqia },
  { name: "ISORS", badge: "Dal 2026", text: "Convenzione per le certificazioni informatiche.", logo: logos.isors, extraLogos: [logos.isorsCert] },
];

const digital = [
  { title: "DigComp 2.2 (CIAD)", text: "Certificazione delle competenze digitali secondo il quadro europeo DigComp 2.2, valorizzabile nel curriculum vitae." },
  { title: "DigCompEdu", text: "Certificazione basata sul quadro europeo delle competenze digitali dei docenti, pensata per il personale della scuola." },
];

export default function ComputerCertificationsPage() {
  return <InstitutionalPage
    title="Certificazioni Informatiche"
    overline="Centro Studi, Orientamento e Formazione Professionale “Edoardo Apicella”"
    intro="Certificazioni delle competenze digitali riconosciute in ambito scolastico, universitario, concorsuale e lavorativo."
    path="/area-attivita/certificazioni-informatiche"
    parent={{ label: "Centro di Formazione", href: "/centro-di-formazione" }}
    sections={[{ id: "enti", label: "Enti e rapporti attivi" }, { id: "digcomp", label: "DigComp e DigCompEdu" }, { id: "certificazioni", label: "Le certificazioni" }]}
  >
    <section id="enti" className="section" aria-labelledby="enti-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="enti-title">Enti e rapporti attivi</h2>
          <p className="lead">I rapporti con gli enti certificatori che consentono di sostenere gli esami presso il Centro.</p>
        </div>
        <PartnerCards partners={entities} />
      </div>
    </section>
    <section id="digcomp" className="section section-warm" aria-labelledby="digcomp-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="digcomp-title">DigComp 2.2 (CIAD) e DigCompEdu</h2>
          <p className="lead">Certificazioni basate sui quadri europei delle competenze digitali, utili per il personale docente, il personale ATA e il curriculum in generale.</p>
        </div>
        <ul className="offer-grid is-two">{digital.map(item => <li key={item.title} data-reveal><div className="card is-accent"><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ul>
        <div className="info-box accreditation-box is-spaced" data-reveal><p><strong>Spendibilità:</strong> il riconoscimento e l’eventuale punteggio dipendono dai singoli bandi e concorsi (personale docente, ATA e altri). Verifica sempre il bando di riferimento o chiedici informazioni.</p></div>
      </div>
    </section>
    <section id="certificazioni" className="section section-alt" aria-labelledby="certificazioni-title">
      <div className="wrap">
        <div className="section-head" data-reveal><h2 id="certificazioni-title">Le certificazioni</h2></div>
        <CourseGrid courses={coursesIn("informatica")} />
      </div>
    </section>
  </InstitutionalPage>;
}
