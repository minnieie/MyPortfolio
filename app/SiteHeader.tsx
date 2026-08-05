"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const countryNames: Record<string, string> = {
  SG: "Singapore", US: "United States", GB: "United Kingdom", AU: "Australia",
  MY: "Malaysia", ID: "Indonesia", PH: "Philippines", TH: "Thailand", VN: "Vietnam",
  JP: "Japan", KR: "South Korea", CN: "China", HK: "Hong Kong", IN: "India",
  CA: "Canada", NZ: "New Zealand", FR: "France", DE: "Germany", IT: "Italy", ES: "Spain",
};

const timeZoneCountries: Record<string, string> = {
  "Asia/Singapore": "Singapore",
  "Asia/Kuala_Lumpur": "Malaysia",
  "Asia/Jakarta": "Indonesia",
  "Asia/Manila": "Philippines",
  "Asia/Bangkok": "Thailand",
  "Asia/Ho_Chi_Minh": "Vietnam",
  "Asia/Tokyo": "Japan",
  "Asia/Seoul": "South Korea",
  "Asia/Hong_Kong": "Hong Kong",
  "Asia/Shanghai": "China",
  "Asia/Kolkata": "India",
  "Europe/London": "United Kingdom",
  "Europe/Paris": "France",
  "Europe/Berlin": "Germany",
  "Europe/Rome": "Italy",
  "Europe/Madrid": "Spain",
  "Australia/Sydney": "Australia",
  "Pacific/Auckland": "New Zealand",
};

export default function SiteHeader({ close = false }: { close?: boolean }) {
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState("Singapore · --:--");

  useEffect(() => {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const locale = navigator.languages?.[0] || navigator.language || "en-SG";
    const region = new Intl.Locale(locale).region || "SG";
    let country = timeZoneCountries[timeZone] || countryNames[region];
    if (!country && typeof Intl.DisplayNames !== "undefined") {
      country = new Intl.DisplayNames(["en"], { type: "region" }).of(region) ?? "";
    }
    const update = () => setClock(`${country || "Singapore"} · ${new Intl.DateTimeFormat([], {
      hour: "2-digit", minute: "2-digit", hour12: false,
      timeZone,
    }).format(new Date())}`);
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("menu-locked", open);
    return () => document.body.classList.remove("menu-locked");
  }, [open]);

  const closeMenu = () => setOpen(false);
  return <header className={`nav shell ${open ? "menu-open" : ""}`}>
    <Link className="mark" href="/" aria-label="Rui Min home" onClick={closeMenu}><span>RM</span><small>visual studio</small></Link>
    <nav id="mobile-nav" aria-label="Main navigation">
      <Link href="/#work" onClick={closeMenu}>Work</Link>
      <Link href="/#about" onClick={closeMenu}>About</Link>
      <Link href="/art" onClick={closeMenu}>Art</Link>
      <Link href="/certificates" onClick={closeMenu}>Certificates</Link>
      <Link href="/#contact" onClick={closeMenu}>Contact me</Link>
    </nav>
    <span className="place">{clock}</span>
    {close && <span className="sr-only">Project navigation</span>}
    <button className="menu-toggle" aria-controls="mobile-nav" aria-expanded={open} onClick={() => setOpen(v => !v)}>
      <span/><span/><span/><b>{open ? "Close" : "Menu"}</b>
    </button>
  </header>;
}
