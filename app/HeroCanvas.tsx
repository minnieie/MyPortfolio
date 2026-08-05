"use client";

import { useRef } from "react";

const previews = [
  { src: "/assets/projects/DUX_ASG1.png", label: "Experience design", className: "hero-preview-one" },
  { src: "/assets/projects/PicItUp.png", label: "Interactive media", className: "hero-preview-two" },
  { src: "/assets/art/42.jpg", label: "Personal art", className: "hero-preview-three" },
];

export default function HeroCanvas() {
  const stage = useRef<HTMLDivElement>(null);

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    stage.current?.style.setProperty("--hero-x", `${x * 100}%`);
    stage.current?.style.setProperty("--hero-y", `${y * 100}%`);
    stage.current?.style.setProperty("--hero-tilt-x", `${(x - .5) * 15}px`);
    stage.current?.style.setProperty("--hero-tilt-y", `${(y - .5) * 12}px`);
  };

  return <div className="hero-canvas" ref={stage} onPointerMove={move} onPointerLeave={() => {
    stage.current?.style.setProperty("--hero-x", "70%");
    stage.current?.style.setProperty("--hero-y", "40%");
    stage.current?.style.setProperty("--hero-tilt-x", "0px");
    stage.current?.style.setProperty("--hero-tilt-y", "0px");
  }} aria-hidden="true">
    <div className="hero-glow" />
    <div className="hero-preview-deck">
      {previews.map((preview, index) => <figure className={`hero-preview ${preview.className}`} key={preview.src}>
        <img src={preview.src} alt="" />
        <figcaption><span>0{index + 1}</span>{preview.label}</figcaption>
      </figure>)}
    </div>
    <span className="hero-cursor-note">Move to explore</span>
  </div>;
}
