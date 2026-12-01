import { MessageCircle, Phone } from "lucide-react";
import { contactAreas, gicoContact } from "@/lib/gico-contact";
import "./area-contacts.css";
import { originalPage } from "@/lib/navigation";
import { ArrowLink } from "./arrow-link";
import "./contact-bar.css";

export function ContactBar() {
  return (
    <section className="section-dark contact-bar" aria-labelledby="contact-bar-title">
      <div className="wrap contact-bar-inner">
        <div>
          <h2 id="contact-bar-title">Hai bisogno di informazioni?</h2>
          <p>Scrivici indicando il servizio o il corso che ti interessa: ti ricontatteremo.</p>
        </div>
        <div className="actions">
          <ArrowLink href={originalPage("/richiedi-informazioni/")}>Richiedi informazioni</ArrowLink>
          <a className="arrow-link arrow-link-secondary" href={gicoContact.phoneHref}><Phone size={18} aria-hidden="true" /><span>{gicoContact.phone}</span></a>
          {contactAreas.map(area => <a key={area.short} className="arrow-link whatsapp-button" href={area.whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /><span>WhatsApp {area.short}</span><span className="visually-hidden"> (si apre in una nuova scheda)</span></a>)}
        </div>
      </div>
    </section>
  );
}
