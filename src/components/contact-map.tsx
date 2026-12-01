import { gicoContact } from "@/lib/gico-contact";

export function ContactMap() {
  return <div className="contact-page-map" data-reveal><iframe src={gicoContact.mapEmbedUrl} title={`Posizione della sede GiCo, ${gicoContact.fullAddress}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>;
}
