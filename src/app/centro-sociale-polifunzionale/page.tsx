import type { Metadata } from "next";
import Image from "next/image";
import { InstitutionalPage, InstitutionalStory } from "@/components/institutional-page";
import { ArrowLink } from "@/components/arrow-link";
import { VideoClips } from "@/components/video-clips";
import { socialCentre, socialPrinciples, socialValues } from "@/lib/institutional-content";
import { AreaContacts } from "@/components/area-contacts";
import { originalPage } from "@/lib/navigation";
import "./social-centre.css";

export const metadata: Metadata = {
  title: "Le Perle Preziose – Centro Sociale Polifunzionale per Disabili | GiCo",
  description: "Il Centro Sociale Polifunzionale per Disabili Le Perle Preziose: accoglienza, assistenza, socializzazione e partecipazione delle persone con disabilità a Trentola Ducenta, dal 2013.",
};

export default function SocialCentrePage() {
  return <InstitutionalPage
    title="Le Perle Preziose"
    overline="Centro Sociale Polifunzionale per Disabili"
    intro={socialCentre.presentation[0]}
    path="/centro-sociale-polifunzionale"
    parent={null}
    sections={[{ id: "il-centro", label: "Il Centro" }, { id: "spazi", label: "Gli spazi" }, { id: "attivita", label: "Laboratori e attività" }, { id: "valori", label: "Identità e valori" }, { id: "punti-di-forza", label: "Punti di forza" }, { id: "obiettivi", label: "Obiettivi" }, { id: "autorizzazioni", label: "Autorizzazioni" }, { id: "contatti", label: "Contatti" }]}
  >
    <InstitutionalStory id="il-centro" title="La persona al centro" paragraphs={socialCentre.presentation.slice(1)} image={{ src: "/images/pagina-il-centro-sociale.webp", alt: "Giardino e ingresso del Centro Sociale Polifunzionale Le Perle Preziose" }} />
    <InstitutionalStory id="spazi" title="Gli spazi" paragraphs={socialCentre.spaces} image={{ src: "/images/centro-sociale-spazi.webp", alt: "Gli spazi interni del Centro Sociale Le Perle Preziose" }} reverse alt />

    <section id="attivita" className="section" aria-labelledby="attivita-title">
      <div className="wrap">
        <div className="section-head is-split" data-reveal>
          <div>
            <h2 id="attivita-title">Laboratori e attività</h2>
            <p className="lead">Creatività, apprendimento, movimento e occasioni di incontro, nel rispetto delle possibilità e dei tempi di ciascuno.</p>
          </div>
          <ArrowLink href={originalPage("/servizi-centro-sociale/")} secondary>Tutte le attività</ArrowLink>
        </div>
        <div className="centre-activities">
          <ul className="centre-areas">
            {socialCentre.activityAreas.map((area, index) => (
              <li key={area.id} data-reveal data-reveal-delay={index * 50}>
                <a className="centre-area" href={`${originalPage("/servizi-centro-sociale/")}#${area.id}`}>
                  <span className="centre-area-photo"><Image src={area.image} alt="" fill sizes="96px" /></span>
                  <span><strong>{area.title}</strong><span>{area.summary}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <div data-reveal data-reveal-delay="80">
            <h3 className="centre-videos-title">Attività giornaliere</h3>
            <VideoClips />
            <p className="centre-gallery-link"><a className="text-link" href={originalPage("/gallery/")}>Apri la gallery fotografica</a></p>
          </div>
        </div>
      </div>
    </section>

    <section id="valori" className="section section-alt" aria-labelledby="valori-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="valori-title">Identità e valori</h2>
          <p className="lead">{socialPrinciples.inclusion.text}</p>
        </div>
        <div className="info-box principle-lead" data-reveal>
          <h3>{socialPrinciples.inclusion.title}</h3>
          <p>{socialPrinciples.inclusion.summary}</p>
        </div>
        <ul className="principles">{socialValues.map((item, index) => <li key={item.title} data-reveal data-reveal-delay={index % 3 * 60}><h3>{item.title}</h3><p>{item.description}</p></li>)}</ul>
      </div>
    </section>

    <section id="punti-di-forza" className="section" aria-labelledby="forza-title">
      <div className="wrap strengths">
        <div data-reveal>
          <h2 id="forza-title">Punti di forza</h2>
          <h3 className="strengths-title">{socialPrinciples.personalisation.title}</h3>
          <p className="lead">{socialPrinciples.personalisation.text}</p>
        </div>
        <blockquote className="centre-quote" data-reveal data-reveal-delay="60">
          <p>{socialPrinciples.quote}</p>
        </blockquote>
      </div>
    </section>

    <section id="obiettivi" className="section section-warm" aria-labelledby="obiettivi-title">
      <div className="wrap">
        <div className="section-head" data-reveal><h2 id="obiettivi-title">Obiettivi</h2></div>
        <ul className="objectives">{socialPrinciples.objectives.map((goal, index) => <li key={goal} data-reveal data-reveal-delay={index * 60}><span aria-hidden="true">{index + 1}</span>{goal}</li>)}</ul>
      </div>
    </section>

    <section id="autorizzazioni" className="section" aria-labelledby="autorizzazioni-title">
      <div className="wrap centre-authorizations" data-reveal>
        <div>
          <h2 id="autorizzazioni-title">Autorizzazioni e riferimenti istituzionali</h2>
          <p className="lead">Il Centro opera nella rete dei servizi territoriali.</p>
        </div>
        <div className="info-box">
          <h3>Centro Sociale Polifunzionale per Disabili “Le Perle Preziose”</h3>
          <ul>{socialCentre.authorizations.map(item => <li key={item}>{item}</li>)}</ul>
          <p className="centre-authorizations-more"><a className="text-link" href={originalPage("/autorizzazioni-e-certificazioni/")}>Tutte le autorizzazioni e certificazioni</a></p>
        </div>
      </div>
    </section>

    <section id="contatti" className="section section-alt" aria-labelledby="contatti-perle-title">
      <div className="wrap">
        <div className="section-head" data-reveal><h2 id="contatti-perle-title">Contatti del Centro Sociale</h2></div>
        <div data-reveal><AreaContacts only="assistenza" /></div>
      </div>
    </section>
  </InstitutionalPage>;
}
