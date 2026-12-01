import type { Metadata } from "next";
import Image from "next/image";
import { Award, Baby, Backpack, Briefcase } from "lucide-react";
import { InstitutionalPage } from "@/components/institutional-page";
import { CourseGrid } from "@/components/course-grid";
import { coursesIn } from "@/lib/courses";
import { logos } from "@/lib/logos";
import { originalPage } from "@/lib/navigation";
import "@/components/training-pages.css";
import "./languages.css";

export const metadata: Metadata = {
  title: "Lingue e Scuola di Inglese | GiCo – Centro Edoardo Apicella",
  description: "British Institutes Authorized Test Centre (Registration Number 625) e scuola di inglese per bambini, ragazzi e adulti, con corsi di preparazione agli esami Cambridge.",
};

const paths = [
  { icon: Baby, title: "Bambini", text: "Percorsi per avvicinarsi all’inglese in modo graduale, con attività adatte all’età." },
  { icon: Backpack, title: "Ragazzi", text: "Percorsi di consolidamento della lingua, a supporto del percorso scolastico." },
  { icon: Briefcase, title: "Adulti", text: "Percorsi per lo studio, il lavoro e la crescita professionale." },
  { icon: Award, title: "Preparazione alle certificazioni", text: "Corsi di preparazione agli esami per il conseguimento delle certificazioni Cambridge." },
];

export default function LanguagesPage() {
  return <InstitutionalPage
    title="Lingue e Scuola di Inglese"
    overline="Centro Studi, Orientamento e Formazione Professionale “Edoardo Apicella”"
    intro="Corsi, certificazioni e percorsi di apprendimento della lingua inglese per bambini, ragazzi e adulti."
    path="/area-attivita/certificazioni-linguistiche"
    parent={{ label: "Centro di Formazione", href: "/centro-di-formazione" }}
    sections={[{ id: "british", label: "British Institutes" }, { id: "scuola", label: "Scuola di inglese" }, { id: "certificazioni", label: "Certificazioni" }]}
  >
    <section id="british" className="section" aria-labelledby="british-title">
      <div className="wrap british-block" data-reveal>
        <div className="british-logo"><Image src={logos.british.src} alt={logos.british.alt} width={320} height={160} sizes="320px" /></div>
        <div>
          <p className="kicker">Certificazioni linguistiche</p>
          <h2 id="british-title">British Institutes</h2>
          <p className="british-code">Authorized Test Centre – Registration Number: 625</p>
          <p className="lead">Presso il nostro Centro è possibile seguire corsi e sostenere gli esami per le certificazioni di lingua inglese British Institutes.</p>
        </div>
      </div>
    </section>
    <section id="scuola" className="section section-warm" aria-labelledby="scuola-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="scuola-title">La scuola di inglese</h2>
          <p className="lead">Percorsi di apprendimento distinti per età e obiettivi, e corsi di preparazione agli esami Cambridge.</p>
        </div>
        <ul className="offer-grid language-paths">
          {paths.map(({ icon: Icon, ...item }, index) => (
            <li key={item.title} data-reveal data-reveal-delay={index * 60}>
              <div className="card is-accent">
                <span className="offer-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="language-cta" data-reveal><a className="arrow-link" href={`${originalPage("/richiedi-informazioni/")}?corso=scuola-inglese`}><span>Richiedi informazioni</span></a></p>
      </div>
    </section>
    <section id="certificazioni" className="section section-alt" aria-labelledby="certificazioni-title">
      <div className="wrap">
        <div className="section-head" data-reveal><h2 id="certificazioni-title">Certificazioni</h2></div>
        <CourseGrid courses={coursesIn("lingue")} />
      </div>
    </section>
  </InstitutionalPage>;
}
