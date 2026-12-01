"use client";

import { CalendarHeart } from "lucide-react";
import { useSyncExternalStore } from "react";
import "./open-day-banner.css";

// Temporary highlight requested by GiCo. Update `href` with the news link once published from the admin panel.
const openDay = {
  date: "2026-12-12",
  label: "Sabato 12 dicembre 2026",
  title: "Open Day della scuola di inglese",
  text: "Scopri i percorsi di inglese e la preparazione agli esami Cambridge. Orari e modalità di prenotazione in arrivo.",
  href: "/news",
  cta: "Leggi la notizia",
};

const isActive = () => new Date() <= new Date(`${openDay.date}T23:59:59`);

export function OpenDayBanner() {
  // Hidden automatically after the event day.
  const active = useSyncExternalStore(() => () => {}, isActive, () => true);
  if (!active) return null;
  return (
    <aside className="open-day" aria-labelledby="open-day-title">
      <div className="wrap open-day-inner">
        <span className="open-day-icon" aria-hidden="true"><CalendarHeart size={28} /></span>
        <div className="open-day-copy">
          <p className="open-day-date">{openDay.label}</p>
          <h2 id="open-day-title">{openDay.title}</h2>
          <p>{openDay.text}</p>
        </div>
        <a className="arrow-link" href={openDay.href}><span>{openDay.cta}</span></a>
      </div>
    </aside>
  );
}
