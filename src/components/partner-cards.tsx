import Image from "next/image";
import "./partner-cards.css";

type Logo = { src: string; alt: string; onDark?: boolean };
export type Partner = { name: string; text: string; badge?: string; logo?: Logo | null; extraLogos?: readonly Logo[] };

// Organisation cards with official logo, used for certifying bodies, funders and authorisations.
export function PartnerCards({ partners, headingLevel = 3 }: { partners: readonly Partner[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="partner-cards">
      {partners.map((partner, index) => (
        <li key={partner.name} className="partner-card" data-reveal data-reveal-delay={index % 4 * 60}>
          <div className={`partner-card-logo${partner.extraLogos?.length ? " is-multi" : ""}${partner.logo?.onDark ? " is-dark" : ""}`}>
            {partner.logo ? <Image src={partner.logo.src} alt={partner.logo.alt} width={200} height={100} sizes="200px" /> : <span aria-hidden="true">{partner.name.slice(0, 2)}</span>}
            {partner.extraLogos?.map(logo => <Image key={logo.src} src={logo.src} alt={logo.alt} width={200} height={100} sizes="160px" />)}
          </div>
          {partner.badge && <p className="partner-card-badge">{partner.badge}</p>}
          <Heading>{partner.name}</Heading>
          <p>{partner.text}</p>
        </li>
      ))}
    </ul>
  );
}
