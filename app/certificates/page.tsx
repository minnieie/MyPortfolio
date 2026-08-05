"use client";

import { useEffect, useState } from "react";
import SiteHeader from "../SiteHeader";

type Certificate = { title: string; detail: string; year: string; image: string };
type Group = { label: string; note: string; items: Certificate[] };

const secondary: Group[] = [
  { label: "2020", note: "Marsiling Secondary School", items: [
    { title: "ICT Baseline Workshop", detail: "Certificate of Participation", year: "2020", image: "/assets/certificates/secondary/ICT Baseline workshop.jpg" },
    { title: "Edusave Scholarship", detail: "Excellent Academic Performance & Good Conduct", year: "2020", image: "/assets/certificates/secondary/Edusave Scholarship 2020.jpg" },
  ]},
  { label: "2021", note: "Learning, music & STEM", items: [
    { title: "Inter-disciplinary Project", detail: "Certificate of Participation", year: "2021", image: "/assets/certificates/secondary/Inter-disciplinary Project.jpg" },
    { title: "Erhu Grade 4", detail: "Merit", year: "2021", image: "/assets/certificates/secondary/Grade 4 Erhu.jpg" },
    { title: "Young Engineer Award", detail: "Applied Learning", year: "2021", image: "/assets/certificates/secondary/Youth Engineer STEM inc.jpg" },
    { title: "Edusave EAGLES Award", detail: "Achievement, Good Leadership & Service", year: "2021", image: "/assets/certificates/secondary/Edusave EAGLES 2021.jpg" },
    { title: "Edusave Scholarship", detail: "Excellent Academic Performance & Good Conduct", year: "2021", image: "/assets/certificates/secondary/Edusave Scholarship 2021.jpg" },
  ]},
  { label: "2022", note: "Leadership, values & creativity", items: [
    { title: "Secondary 3 Student Leadership Programme", detail: "Certificate of Completion", year: "2022", image: "/assets/certificates/secondary/Sec 3 Student Leadership Programme.jpg" },
    { title: "Values Award", detail: "School Recognition", year: "2022", image: "/assets/certificates/secondary/Values Award 2022.jpg" },
    { title: "National Cyber Wellness Advocacy Challenge", detail: "Enrichment Module", year: "2022", image: "/assets/certificates/secondary/NCAC 2022.jpg" },
    { title: "Environment Council EXCO", detail: "Certificate of Service", year: "2022", image: "/assets/certificates/secondary/Environment Councillor EXCO.jpg" },
    { title: "Digital Tools for Accounting & Investment", detail: "Pass with Commendation · Applied Learning Module", year: "2022", image: "/assets/certificates/secondary/Applied Learning Digital Tools 2022.jpg" },
    { title: "CCA Council", detail: "Certificate of Appreciation", year: "2022", image: "/assets/certificates/secondary/CCA Council Appreciation.jpg" },
    { title: "Edusave Scholarship", detail: "Excellent Academic Performance & Good Conduct", year: "2022", image: "/assets/certificates/secondary/Edusave Scholarship 2022.jpg" },
    { title: "Edusave Character Award", detail: "Exemplary Character & Outstanding Personal Qualities", year: "2022", image: "/assets/certificates/secondary/Edusave Character Award 2022.jpg" },
  ]},
  { label: "2023", note: "Arts & academic recognition", items: [
    { title: "Singapore Youth Festival", detail: "Certificate of Distinction", year: "2023", image: "/assets/certificates/secondary/SYF Distinction 2023.jpg" },
    { title: "Edusave Scholarship", detail: "Academic Achievement", year: "2023", image: "/assets/certificates/secondary/Edusave Scholarship 2023.jpg" },
  ]},
];

const poly: Group[] = [
  { label: "Semester 1.1", note: "April Semester · AY 2024/2025", items: [
    { title: "Data Science Fundamentals", detail: "Best Performance in Module", year: "2024", image: "/assets/certificates/poly/6278164455363384157.jpg" },
    { title: "Fundamentals for IT Professionals I", detail: "Best Performance in Module", year: "2024", image: "/assets/certificates/poly/6278164455363384153.jpg" },
  ]},
  { label: "Semester 1.2", note: "October Semester · AY 2024/2025", items: [
    { title: "Production Management", detail: "Best Performance in Module", year: "2025", image: "/assets/certificates/poly/6278164455363384160.jpg" },
    { title: "Director’s List", detail: "Excellent Academic Performance", year: "2025", image: "/assets/certificates/poly/6278164455363384156.jpg" },
    { title: "Third in Cohort", detail: "Diploma in Immersive Media · Level 1", year: "2025", image: "/assets/certificates/poly/6278164455363384155.jpg" },
  ]},
  { label: "Semester 2.1", note: "April Semester · AY 2025/2026", items: [
    { title: "Designing User Experience", detail: "Best Performance in Module", year: "2025", image: "/assets/certificates/poly/6278164455363384161.jpg" },
    { title: "Fundamentals for IT Professionals II", detail: "Best Performance in Module", year: "2025", image: "/assets/certificates/poly/6278164455363384164.jpg" },
    { title: "Spatial Theory & Level Design", detail: "Best Performance in Module", year: "2025", image: "/assets/certificates/poly/6278164455363384163.jpg" },
    { title: "Director’s List", detail: "Excellent Academic Performance", year: "2025", image: "/assets/certificates/poly/6278164455363384162.jpg" },
  ]},
  { label: "Semester 2.2", note: "October Semester · AY 2025/2026", items: [
    { title: "Experiential Design", detail: "Best Performance in Module", year: "2026", image: "/assets/certificates/poly/6278164455363384165.jpg" },
    { title: "Social Media & Branding", detail: "Best Performance in Module", year: "2026", image: "/assets/certificates/poly/6278164455363384167.jpg" },
    { title: "Director’s List", detail: "Excellent Academic Performance", year: "2026", image: "/assets/certificates/poly/6278164455363384152.jpg" },
    { title: "Third in Cohort", detail: "Diploma in Immersive Media · Level 2", year: "2026", image: "/assets/certificates/poly/6278164455363384166.jpg" },
  ]},
  { label: "Scholarships & Involvement", note: "Ngee Ann Polytechnic · 2024—2025", items: [
    { title: "NP Ambassadors", detail: "Certificate of Appointment", year: "2024", image: "/assets/certificates/poly/6278164455363384154.jpg" },
    { title: "Edusave Certificate of Academic Achievement", detail: "Academic Performance & Good Conduct", year: "2025", image: "/assets/certificates/poly/6278164455363384159.jpg" },
    { title: "Liu Yin Soon Scholarship", detail: "Academic Year 2025/2026", year: "2025", image: "/assets/certificates/poly/6278164455363384158.jpg" },
  ]},
];

function GroupView({ group, onOpen }: { group: Group; onOpen: (certificate: Certificate) => void }) {
  return <section className="certificate-group reveal">
    <div className="certificate-group-head"><h2>{group.label}</h2><p>{group.note}</p><span>{String(group.items.length).padStart(2, "0")}</span></div>
    <div className="certificate-grid">{group.items.map((certificate) =>
      <button className="certificate-card" type="button" key={`${group.label}-${certificate.title}-${certificate.detail}`} onClick={() => onOpen(certificate)} aria-label={`View ${certificate.title} certificate`}>
        <span className="certificate-image"><img src={certificate.image} alt="" loading="lazy"/><i>View certificate ↗</i></span>
        <span className="certificate-card-copy"><small>{certificate.year}</small><strong>{certificate.title}</strong><em>{certificate.detail}</em></span>
      </button>
    )}</div>
  </section>;
}

export default function CertificatesPage() {
  const certificates = [...poly.flatMap(group => group.items), ...secondary.flatMap(group => group.items)];
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex === null ? null : certificates[selectedIndex];
  const openCertificate = (certificate: Certificate) => setSelectedIndex(certificates.findIndex(item => item.image === certificate.image));
  const showPrevious = () => setSelectedIndex(index => index === null ? null : (index - 1 + certificates.length) % certificates.length);
  const showNext = () => setSelectedIndex(index => index === null ? null : (index + 1) % certificates.length);
  useEffect(() => {
    if (!selected) return;
    const navigate = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", navigate);
    document.body.classList.add("menu-locked");
    return () => { document.removeEventListener("keydown", navigate); document.body.classList.remove("menu-locked"); };
  }, [selectedIndex]);
  return <main id="top"><SiteHeader close/>
    <section className="certificates-head shell reveal is-visible"><p>Milestones · 記録</p><h1>Certificates &<br/><em>recognition.</em></h1><div><span>Academic · Leadership · Arts</span><span>2020—2026</span><span>Oldest to newest ↓</span></div></section>
    <div className="certificate-archive shell">
      <div className="certificate-chapter"><div className="certificate-chapter-title reveal"><p>Chapter 01</p><h2>Ngee Ann<br/><em>Polytechnic.</em></h2><span>2024—2026</span></div>{poly.map(group => <GroupView group={group} onOpen={openCertificate} key={group.label}/>)}</div>
      <div className="certificate-chapter secondary-chapter"><div className="certificate-chapter-title reveal"><p>Chapter 02</p><h2>Marsiling<br/><em>Secondary School.</em></h2><span>2020—2023</span></div>{secondary.map(group => <GroupView group={group} onOpen={openCertificate} key={group.label}/>)}</div>
    </div>
    {selected && <div className="certificate-lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelectedIndex(null)}>
      <button className="certificate-close" type="button" onClick={() => setSelectedIndex(null)}>Close ×</button>
      <button className="certificate-prev" type="button" aria-label="View previous certificate" onClick={event => { event.stopPropagation(); showPrevious(); }}>← <span>Previous</span></button>
      <img src={selected.image} alt={`${selected.title} — ${selected.detail}`} onClick={event => event.stopPropagation()}/>
      <button className="certificate-next" type="button" aria-label="View next certificate" onClick={event => { event.stopPropagation(); showNext(); }}><span>Next</span> →</button>
      <p>{selected.title}<span>{selected.detail} · {selectedIndex! + 1} / {certificates.length}</span></p>
    </div>}
    <section className="contact" id="contact"><div className="shell"><p>Have a project, opportunity or idea?</p><h2>Let’s make something<br/><em>meaningful</em> together.</h2><a href="mailto:ruimin03lo@gmail.com">ruimin03lo@gmail.com <b>↗</b></a><div className="contact-foot"><span>Toh Rui Min © 2026</span><span>Singapore · GMT+8</span><a href="#top">Back to top ↑</a></div></div></section>
  </main>;
}
