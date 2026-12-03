"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { waLink } from "@/lib/contact"

const AMBIENTES = [
  { key: "sala", label: "Sala" },
  { key: "cozinha", label: "Cozinha" },
  { key: "suite", label: "Suíte" },
  { key: "banho", label: "Banho" },
]

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const word = useRef<HTMLHeadingElement>(null)
  const [amb, setAmb] = useState(0)

  // Troca de ambiente sozinha a cada 5s
  useEffect(() => {
    const id = window.setInterval(() => setAmb((a) => (a + 1) % AMBIENTES.length), 5000)
    return () => window.clearInterval(id)
  }, [amb])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = gsap.context(() => {
      const letters = word.current?.querySelectorAll(".l")
      if (!letters) return
      if (reduce) return
      // entrada: letras sobem uma a uma
      gsap.from(letters, { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.07, delay: 0.2 })
      // scroll: a palavra sobe e o vídeo escurece, como no Vistal
      gsap.to(word.current, { yPercent: -18, scale: 0.92, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
      gsap.to(".hero-shade", { opacity: 0.85, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="inicio" className="hero" ref={root}>
      <video className="hero-video" src="/media/hero.mp4" poster="/media/hero.jpg" autoPlay muted loop playsInline preload="auto" />
      <div className="hero-shade" />

      <h1 className="wordmark" ref={word} aria-label="affetto">
        {"affetto".split("").map((c, i) => (
          <span key={i} className="mask"><span className="l" aria-hidden="true">{c}</span></span>
        ))}
      </h1>

      <div className="hero-copy" data-reveal>
        <p>Arquitetura e design de interiores autoral, do briefing à obra, com projeto 3D para você ver antes de construir.</p>
        <a href="#projetos">Ver projetos →</a>
      </div>

      <aside className="hero-card" data-reveal>
        <span className="kicker">Em destaque</span>
        <strong>Apartamento Carlos Campos</strong>
        <small>Interiores · projeto completo</small>
        <a className="btn-pill dark" href={waLink("Olá! Vi o projeto Apartamento Carlos Campos e quero algo parecido.")} target="_blank" rel="noopener noreferrer">
          Quero um projeto assim <i aria-hidden="true">↗</i>
        </a>
      </aside>

      <div className="ambientes" role="tablist" aria-label="Ambientes">
        {AMBIENTES.map((a, i) => (
          <button key={a.key} role="tab" aria-selected={amb === i} className={amb === i ? "on" : ""} onClick={() => setAmb(i)}>
            {a.label}
          </button>
        ))}
      </div>
      <video key={AMBIENTES[amb].key} className="ambiente-video" src={`/media/${AMBIENTES[amb].key}.mp4`} poster={`/media/${AMBIENTES[amb].key}.jpg`} autoPlay muted loop playsInline />
    </section>
  )
}
