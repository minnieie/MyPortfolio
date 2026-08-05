"use client";

import { useEffect, useRef, useState } from "react";

export default function InteractiveShell() {
  const music = useRef<HTMLAudioElement>(null);
  const tap = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const audio = music.current;
    if (!audio) return;
    const savedTime = Number(sessionStorage.getItem("portfolio-music-time") || "0");
    const shouldPlay = sessionStorage.getItem("portfolio-music-playing") === "true";
    if (Number.isFinite(savedTime)) audio.currentTime = savedTime;
    const remember = () => sessionStorage.setItem("portfolio-music-time", String(audio.currentTime));
    audio.addEventListener("timeupdate", remember);
    if (shouldPlay) {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
    return () => {
      remember();
      audio.removeEventListener("timeupdate", remember);
    };
  }, []);

  useEffect(() => {
    const selector = ".reveal, .process-reveal";
    const registered = new Set<HTMLElement>();

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const item = entry.target as HTMLElement;
        item.classList.add("is-visible");
        item.classList.remove("reveal-pending");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -6%", threshold: .06 });

    const register = (item: HTMLElement) => {
      if (registered.has(item)) return;
      registered.add(item);

      const bounds = item.getBoundingClientRect();
      if (item.classList.contains("is-visible") || (bounds.top < window.innerHeight * .94 && bounds.bottom > 0)) {
        item.classList.add("is-visible");
        return;
      }

      // Hide only after the observer is ready, preserving the slow reveal
      // until the visitor actually reaches this part of the page.
      item.classList.add("reveal-pending");
      observer.observe(item);
    };

    const scan = () => document.querySelectorAll<HTMLElement>(selector).forEach(register);
    scan();

    // Client-side route changes can add a new case study without remounting
    // this shell. Register those elements as soon as they enter the document.
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });
    const showVisible = () => document.querySelectorAll<HTMLElement>(selector).forEach(item => {
      const bounds = item.getBoundingClientRect();
      if (bounds.top < window.innerHeight * .94 && bounds.bottom > 0) {
        item.classList.add("is-visible");
        item.classList.remove("reveal-pending");
      }
    });
    // This lightweight viewport check is a backup for browsers that
    // occasionally miss an IntersectionObserver callback. It never reveals
    // content early: an item must already be on screen.
    let checking = false;
    const checkOnScroll = () => {
      if (checking) return;
      checking = true;
      window.requestAnimationFrame(() => {
        showVisible();
        checking = false;
      });
    };

    window.addEventListener("pageshow", showVisible);
    window.addEventListener("resize", showVisible);
    window.addEventListener("scroll", checkOnScroll, { passive: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      registered.forEach(item => item.classList.remove("reveal-pending"));
      window.removeEventListener("pageshow", showVisible);
      window.removeEventListener("resize", showVisible);
      window.removeEventListener("scroll", checkOnScroll);
    };
  }, []);

  useEffect(() => {
    const checkFooter = () => {
      const footer = document.querySelector(".contact");
      if (!footer) return setFooterVisible(false);
      const bounds = footer.getBoundingClientRect();
      setFooterVisible(bounds.top < window.innerHeight && bounds.bottom > 0);
    };
    checkFooter();
    window.addEventListener("scroll", checkFooter, { passive: true });
    window.addEventListener("resize", checkFooter);
    return () => {
      window.removeEventListener("scroll", checkFooter);
      window.removeEventListener("resize", checkFooter);
    };
  }, []);

  const toggleMusic = async () => {
    if (!music.current) return;
    tap.current?.play().catch(() => {});
    const nextPlaying = !playing;
    if (!nextPlaying) music.current.pause();
    else await music.current.play();
    sessionStorage.setItem("portfolio-music-playing", String(nextPlaying));
    sessionStorage.setItem("portfolio-music-time", String(music.current.currentTime));
    setPlaying(nextPlaying);
  };

  return <>
    <audio ref={music} src="/portfolio/jazz-cafe.mp3" loop preload="none" />
    <audio ref={tap} src="/portfolio/tap.mp3" preload="auto" />
    <button className={`sound-toggle ${playing ? "playing" : ""} ${footerVisible ? "footer-visible" : ""}`} onClick={toggleMusic} aria-label={playing ? "Pause background music" : "Play background music"}>
      <span className="sound-bars"><i/><i/><i/></span><span>{playing ? "Sound on" : "Sound off"}</span>
    </button>
  </>;
}
