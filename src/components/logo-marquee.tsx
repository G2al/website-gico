import Image from "next/image";
import { logos as logos_ } from "@/lib/logos";
import "./logo-marquee.css";

const logos = [logos_.italiaDomani, logos_.eipass, logos_.pekit, logos_.eqia, logos_.isors, logos_.isorsCert, logos_.nextGenerationEu, logos_.gol, logos_.regioneCampaniaOld];

export function LogoMarquee() {
  return (
    <section className="logo-marquee" aria-labelledby="logo-marquee-title">
      <div className="logo-marquee-heading wrap">
        <h2 id="logo-marquee-title">Enti, certificazioni e programmi</h2>
      </div>
      <div className="logo-marquee-window">
        <div className="logo-marquee-track">
          {[false, true].map((duplicate) => (
            <ul className="logo-marquee-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {logos.map((logo) => (
                <li className={`logo-marquee-item${"onDark" in logo && logo.onDark ? " is-dark" : ""}`} key={logo.src}>
                  <Image src={logo.src} alt={duplicate ? "" : logo.alt} fill sizes="(max-width: 600px) 140px, 170px" loading="eager" className="logo-marquee-image" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
