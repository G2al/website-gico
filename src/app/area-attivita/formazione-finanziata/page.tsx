import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { InstitutionalPage } from "@/components/institutional-page";
import { archiveProjects, currentProjects, otherExperiences, type FundedProject } from "@/lib/funded-training";
import { logos } from "@/lib/logos";
import { originalPage } from "@/lib/navigation";
import "@/components/training-pages.css";
import "./funded.css";

export const metadata: Metadata = {
  title: "Formazione finanziata | GiCo – Centro Edoardo Apicella",
  description: "I percorsi formativi gratuiti finanziati realizzati da GiCo: PAR GOL, Progetto Autoimpiego, Crescere Green e l’archivio dei programmi regionali, nazionali ed europei.",
};

const fundingLogos = [logos.ministero, logos.regione, logos.fse, logos.nextGenerationEu, logos.gol];

function Project({ project }: { project: FundedProject }) {
  return (
    <article className="funded-project" id={project.id} aria-labelledby={`${project.id}-title`} data-reveal>
      <header>
        {project.period && <p className="funded-period"><CalendarDays size={16} aria-hidden="true" />{project.period}</p>}
        <h3 id={`${project.id}-title`}>{project.title}</h3>
      </header>
      {project.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {project.lists?.map(list => (
        <div className="funded-list" key={list.title}>
          <h4>{list.title}</h4>
          <ul>{list.items.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      ))}
      {project.partners && <p><strong>Partner di progetto:</strong> {project.partners}</p>}
      {project.facts && <dl className="funded-facts">{project.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
      {project.references && (
        <details className="funded-references">
          <summary>Riferimenti normativi e amministrativi</summary>
          <p>{project.references}</p>
        </details>
      )}
      {project.link && <a className="text-link" href={project.link.href}>{project.link.label}</a>}
    </article>
  );
}

export default function FundedTrainingPage() {
  return <InstitutionalPage
    title="Formazione finanziata"
    overline="Centro Studi, Orientamento e Formazione Professionale “Edoardo Apicella”"
    intro="Percorsi formativi gratuiti finanziati da programmi europei, nazionali e regionali, distinti dai corsi autofinanziati a cui ci si iscrive in autonomia."
    path="/area-attivita/formazione-finanziata"
    parent={{ label: "Centro di Formazione", href: "/centro-di-formazione" }}
    sections={[{ id: "progetti", label: "Progetti recenti" }, { id: "archivio", label: "Archivio" }, { id: "esperienze", label: "Altre esperienze" }]}
  >
    <section className="funding-logos-band" aria-label="Enti finanziatori e programmi">
      <ul className="wrap funding-logos">
        {fundingLogos.map(logo => <li key={logo.src}><Image src={logo.src} alt={logo.alt} width={180} height={90} sizes="180px" /></li>)}
      </ul>
    </section>

    <section id="progetti" className="section" aria-labelledby="progetti-title">
      <div className="wrap">
        <div className="section-head is-split" data-reveal>
          <div>
            <h2 id="progetti-title">Progetti recenti</h2>
            <p className="lead">Programmi finanziati attraverso il PNRR e la Regione Campania.</p>
          </div>
          <a className="arrow-link arrow-link-secondary" href={originalPage("/area-attivita/corsi-di-formazione-professionale/")}><span>Formazione autofinanziata</span></a>
        </div>
        <div className="funded-projects">{currentProjects.map(project => <Project project={project} key={project.id} />)}</div>
      </div>
    </section>

    <section id="archivio" className="section section-alt" aria-labelledby="archivio-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="archivio-title">Archivio</h2>
          <p className="lead">I percorsi finanziati realizzati negli anni precedenti.</p>
        </div>
        <div className="funded-projects is-archive">{archiveProjects.map(project => <Project project={project} key={project.id} />)}</div>
      </div>
    </section>

    <section id="esperienze" className="section" aria-labelledby="esperienze-title">
      <div className="wrap">
        <div className="section-head" data-reveal><h2 id="esperienze-title">Altre esperienze formative e istituzionali</h2></div>
        <ul className="offer-grid">
          {otherExperiences.map(item => (
            <li key={item.title} data-reveal>
              <div className="card is-accent">
                <h3>{item.title}</h3>
                {item.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </InstitutionalPage>;
}
