import { GraduationCap, HeartHandshake, Mail, MessageCircle, Phone, ShieldCheck, Smartphone } from "lucide-react";
import { gicoContact } from "@/lib/gico-contact";
import "./area-contacts.css";

const areas = [
  { key: "assistenza", theme: "theme-perle", icon: HeartHandshake, ...gicoContact.areas.assistenza },
  { key: "formazione", theme: "theme-apicella", icon: GraduationCap, ...gicoContact.areas.formazione },
] as const;

// Contact cards split by area (Assistenza / Formazione), each with its own WhatsApp button.
export function AreaContacts({ only }: { only?: "assistenza" | "formazione" }) {
  const list = only ? areas.filter(area => area.key === only) : areas;
  return (
    <div className={`area-contacts${list.length === 1 ? " is-single" : ""}`}>
      {list.map(({ icon: Icon, ...area }) => (
        <article className={`area-contact ${area.theme}`} key={area.key} aria-labelledby={`area-${area.key}`}>
          <header><span className="area-contact-icon" aria-hidden="true"><Icon size={24} /></span><h3 id={`area-${area.key}`}>{area.label}</h3></header>
          <ul>
            <li><Phone size={18} aria-hidden="true" /><span><small>Telefono fisso</small><a href={area.phoneHref}>{area.phone}</a></span></li>
            <li><Smartphone size={18} aria-hidden="true" /><span><small>Cellulare</small><a href={area.mobileHref}>{area.mobile}</a></span></li>
            <li><Mail size={18} aria-hidden="true" /><span><small>E-mail</small><a href={`mailto:${area.email}`}>{area.email}</a></span></li>
            <li><ShieldCheck size={18} aria-hidden="true" /><span><small>PEC</small><a href={`mailto:${area.pec}`}>{area.pec}</a></span></li>
          </ul>
          <a className="arrow-link whatsapp-button" href={area.whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /><span>WhatsApp {area.short}</span><span className="visually-hidden"> (si apre in una nuova scheda)</span></a>
        </article>
      ))}
    </div>
  );
}

export function WhatsAppButtons() {
  return (
    <div className="actions whatsapp-buttons">
      {areas.map(area => <a key={area.key} className="arrow-link whatsapp-button" href={area.whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /><span>WhatsApp {area.short}</span><span className="visually-hidden"> (si apre in una nuova scheda)</span></a>)}
    </div>
  );
}
