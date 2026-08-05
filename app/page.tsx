import Link from "next/link";
import type { CSSProperties } from "react";
import SiteHeader from "./SiteHeader";
import { projects } from "./project-data";
const art = ["42.jpg", "40.jpg", "41.jpg", "34.jpg", "19.jpg", "1.jpg", "24.jpg", "13.jpg"];

const marks = {
  figma: "M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z",
  unity: "m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z",
  firebase: "M19.455 8.369c-.538-.748-1.778-2.285-3.681-4.569-.826-.991-1.535-1.832-1.884-2.245a146 146 0 0 0-.488-.576l-.207-.245-.113-.133-.022-.032-.01-.005L12.57 0l-.609.488c-1.555 1.246-2.828 2.851-3.681 4.64-.523 1.064-.864 2.105-1.043 3.176-.047.241-.088.489-.121.738-.209-.017-.421-.028-.632-.033-.018-.001-.035-.002-.059-.003a7.46 7.46 0 0 0-2.28.274l-.317.089-.163.286c-.765 1.342-1.198 2.869-1.252 4.416-.07 2.01.477 3.954 1.583 5.625 1.082 1.633 2.61 2.882 4.42 3.611l.236.095.071.025.003-.001a9.59 9.59 0 0 0 2.941.568q.171.006.342.006c1.273 0 2.513-.249 3.69-.742l.008.004.313-.145a9.63 9.63 0 0 0 3.927-3.335c1.01-1.49 1.577-3.234 1.641-5.042.075-2.161-.643-4.304-2.133-6.371m-7.083 6.695c.328 1.244.264 2.44-.191 3.558-1.135-1.12-1.967-2.352-2.475-3.665-.543-1.404-.87-2.74-.974-3.975.48.157.922.366 1.315.622 1.132.737 1.914 1.902 2.325 3.461zm.207 6.022c.482.368.99.712 1.513 1.028-.771.21-1.565.302-2.369.273a8 8 0 0 1-.373-.022c.458-.394.869-.823 1.228-1.279zm1.347-6.431c-.516-1.957-1.527-3.437-3.002-4.398-.647-.421-1.385-.741-2.194-.95.011-.134.026-.268.043-.4.014-.113.03-.216.046-.313.133-.689.332-1.37.589-2.025.099-.25.206-.499.321-.74l.004-.008c.177-.358.376-.719.61-1.105l.092-.152-.003-.001c.544-.851 1.197-1.627 1.942-2.311l.288.341c.672.796 1.304 1.548 1.878 2.237 1.291 1.549 2.966 3.583 3.612 4.48 1.277 1.771 1.893 3.579 1.83 5.375-.049 1.395-.461 2.755-1.195 3.933-.694 1.116-1.661 2.05-2.8 2.708-.636-.318-1.559-.839-2.539-1.599.79-1.575.952-3.28.479-5.072zm-2.575 5.397c-.725.939-1.587 1.55-2.09 1.856-.081-.029-.163-.06-.243-.093l-.065-.026c-1.49-.616-2.747-1.656-3.635-3.01-.907-1.384-1.356-2.993-1.298-4.653.041-1.19.338-2.327.882-3.379.316-.07.638-.114.96-.131l.084-.002c.162-.003.324-.003.478 0 .227.011.454.035.677.07.073 1.513.445 3.145 1.105 4.852.637 1.644 1.694 3.162 3.144 4.515z",
  maya: "M4.348 0 .69 2.203v16.875l3.657-2.203h17.297V1.219c0-.67-.551-1.219-1.22-1.219H4.349zm18.297 3.75v14.125H4.627l-1.943 1.17v3.736c0 .67.55 1.219 1.218 1.219H23.31V3.75h-.664zm-14.471.025h2.937l1.885 7.508 1.977-7.48-.012-.028h2.857v9.354h-2.216v-6.04l-1.565 6.026v.014h-2.203l-1.656-6.28v6.28H8.174V3.775zm1.33 14.762h1.18l1.068 3.543h-.902l-.217-.773H9.568l-.197.773h-.88l1.013-3.543zm1.918 0h.932l.648 1.494.643-1.494h.894l-1.113 2.133v1.41h-.887v-1.406l-1.117-2.137zm3.826 0h1.18l1.068 3.543h-.9l-.217-.773h-1.065l-.197.773h-.88l1.011-3.543zm-5.156.582-.362 1.53h.73l-.368-1.53zm5.744 0-.36 1.53h.73l-.37-1.53z",
};

const toolkit = [
  { name: "Figma", path: marks.figma, group: "Design" },
  { name: "Photoshop", monogram: "Ps", group: "Visual" },
  { name: "After Effects", monogram: "Ae", group: "Motion" },
  { name: "Canva", monogram: "Ca", group: "Content" },
  { name: "Unity", path: marks.unity, group: "Interactive" },
  { name: "Firebase", path: marks.firebase, group: "Connected" },
  { name: "Maya", path: marks.maya, group: "3D" },
];

function ToolMark({ tool }: { tool: (typeof toolkit)[number] }) {
  if (tool.path) return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={tool.path} /></svg>;
  return <span aria-hidden="true">{tool.monogram}</span>;
}

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero shell reveal is-visible" id="top">
        <div className="hero-kicker"><span>Portfolio</span><span>Available for selected opportunities</span></div>
        <div className="hero-copy">
          <p className="jp">静けさの中に、<br/>物語をデザインする。</p>
          <h1 className="type-title"><span>Thoughtful visuals.</span><br/><span><em>Human</em> experiences.</span></h1>
          <p className="intro">I’m <strong>Rui Min</strong>, a Visual & UI Designer in Singapore creating intuitive digital experiences with a little warmth, curiosity and wonder.</p>
        </div>
        <div className="hero-foot"><span>UI/UX · VISUAL DESIGN · IMMERSIVE MEDIA</span><a href="#work">View selected work <b>↓</b></a></div>
      </section>

      <section className="creative-index shell reveal" aria-labelledby="creative-index-title">
        <header className="creative-index-head">
          <h2 id="creative-index-title">Two sides of my<br/><em>creative world.</em></h2>
        </header>
        <div className="creative-portals">
          <a className="creative-portal portal-work" href="#work">
            <span className="portal-ghost" aria-hidden="true">WORK</span>
            <div className="portal-stack" aria-hidden="true">
              <img src="/assets/projects/DUX_ASG1.png" alt="" />
              <img src="/assets/projects/PicItUp.png" alt="" />
              <img src="/assets/projects/BLACKPINK.png" alt="" />
            </div>
            <div className="portal-copy">
              <h3>Explore<br/><em>my work</em></h3>
            </div>
            <span className="portal-orb" aria-hidden="true">View<br/>projects ↘</span>
          </a>
          <Link className="creative-portal portal-art" href="/art">
            <span className="portal-ghost" aria-hidden="true">ART</span>
            <div className="portal-stack" aria-hidden="true">
              <img src="/assets/art/42.jpg" alt="" />
              <img src="/assets/art/40.jpg" alt="" />
              <img src="/assets/art/41.jpg" alt="" />
            </div>
            <div className="portal-copy">
              <h3>View<br/><em>my art</em></h3>
            </div>
            <span className="portal-orb" aria-hidden="true">Open<br/>gallery ↗</span>
          </Link>
        </div>
      </section>

      <section className="work shell reveal" id="work">
        <div className="section-head"><p>Selected work</p><h2>A collection of experiences,<br/>made with intention.</h2><span>({String(projects.length).padStart(2,"0")})</span></div>
        <div className="project-list">
          {projects.map((p, i) => <article className={`project reveal ${i % 2 ? "reverse" : ""} ${p.slug === "blackpink-site" ? "project-blackpink" : ""}`} key={p.title}>
            <Link className="project-image" href={`/work/${p.slug}`}><img src={p.image} alt={`${p.title} project preview`} /></Link>
            <div className="project-copy"><div className="meta"><span>{p.no}</span><span>{p.type}</span><span>{p.year}</span></div><h3>{p.slug === "blackpink-site" ? <><span>BLACKPINK</span><span>Fan Site</span></> : p.title}</h3><p>{p.description}</p><Link className="quiet-link" href={`/work/${p.slug}`}>View case study <b>↗</b></Link></div>
          </article>)}
        </div>
      </section>

      <section className="about shell reveal" id="about">
        <div className="portrait"><img src="/portfolio/me.png" alt="Toh Rui Min" /></div>
        <div className="about-copy"><p className="eyebrow">About · 私について</p><h2>Designing with empathy,<br/>expressing through <em>art.</em></h2><p>I’m Toh Rui Min, a Year 3 Immersive Media student at Ngee Ann Polytechnic, with a minor in Applied Psychology. My interest began with art and grew into designing digital experiences that are visually strong, clear and genuinely considerate of people.</p><p>I enjoy working where visual design, UI/UX and storytelling meet — from research and journey flows to prototypes, campaign visuals and immersive experiences.</p><div className="about-links"><a href="https://www.linkedin.com/in/rui-min-toh-641a04303/" target="_blank" rel="noopener noreferrer">LinkedIn <b>↗</b></a></div></div>
        <div className="skills">
          <div className="skills-heading"><p>Skills & toolkit</p><span>Design thinking, visual craft and interactive technology</span></div>
          <div className="toolkit-intro">
            <h3>From first insight<br/>to <em>living experience.</em></h3>
            <p>I move between research, interface design, visual storytelling and interactive development—choosing the right tool for the experience, not the other way around.</p>
          </div>
          <div className="toolkit-wall" aria-label="Design and development tools">
            {toolkit.map((tool, index) => <article className="tool-card" key={tool.name} style={{"--tool-index": index} as CSSProperties}>
              <div className="tool-card-top"><small>{String(index + 1).padStart(2,"0")}</small><span>{tool.group}</span></div>
              <div className={`tool-mark ${tool.monogram ? "tool-monogram" : ""}`}><ToolMark tool={tool} /></div>
              <h4>{tool.name}</h4>
              <span className="tool-arrow" aria-hidden="true">↗</span>
            </article>)}
          </div>
        </div>
      </section>

      <section className="experience shell reveal">
        <div className="section-head compact"><p>Experience</p><h2>Learning by making,<br/>leading & listening.</h2><span>(2024—Now)</span></div>
        <div className="timeline">
          <div><span>2026 — Present</span><h3>Digital Marketing Intern</h3><p>DHL Express Singapore</p></div>
          <div><span>2025 — Present</span><h3>President</h3><p>The Dot SIG · NP ICT Society</p></div>
          <div><span>2024 — 2025</span><h3>Vice President, Publicity</h3><p>Nullsec · Cybersecurity SIG</p></div>
          <div><span>2024</span><h3>Student Ambassador</h3><p>Ngee Ann Polytechnic</p></div>
        </div>
      </section>

      <section className="art shell reveal" id="art">
        <div className="section-head compact"><p>Personal practice</p><h2>Art, observations &<br/>small worlds.</h2><span>(Archive)</span></div>
        <div className="art-grid">{art.map((file, i) => <figure key={file} className={`art-${i+1}`}><img src={`/assets/art/${file}`} alt={`Rui Min artwork ${i+1}`} loading="lazy"/><figcaption>Study {String(i+1).padStart(2,"0")}</figcaption></figure>)}</div><Link className="gallery-link" href="/art">Enter the full gallery <b>↗</b></Link>
      </section>

      <section className="contact" id="contact"><div className="shell"><p>Have a project, opportunity or idea?</p><h2>Let’s make something<br/><em>meaningful</em> together.</h2><a href="mailto:ruimin03lo@gmail.com">ruimin03lo@gmail.com <b>↗</b></a><div className="contact-foot"><span>Toh Rui Min © 2026</span><span>Singapore · GMT+8</span><a href="#top">Back to top ↑</a></div></div></section>
    </main>
  );
}
