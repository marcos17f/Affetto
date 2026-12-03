"use client"

import { useState } from "react"

type Tipo = "Todos" | "Quartos" | "Sociais" | "Especiais"

const PROJETOS: { key: string; titulo: string; tipo: Exclude<Tipo, "Todos"> }[] = [
  { key: "p1", titulo: "Suíte verde", tipo: "Quartos" },
  { key: "p2", titulo: "Sala de jantar", tipo: "Sociais" },
  { key: "p3", titulo: "Apartamento Nebrasca", tipo: "Sociais" },
  { key: "p4", titulo: "Suíte Essenza", tipo: "Quartos" },
  { key: "p5", titulo: "Quarto Clarinha", tipo: "Quartos" },
  { key: "p6", titulo: "Brinquedoteca", tipo: "Especiais" },
]
const ABAS: Tipo[] = ["Todos", "Quartos", "Sociais", "Especiais"]

export default function Projetos() {
  const [aba, setAba] = useState<Tipo>("Todos")
  const lista = PROJETOS.filter((p) => aba === "Todos" || p.tipo === aba)

  return (
    <section id="projetos" className="projetos">
      <h2 data-reveal>Projetos recentes</h2>
      <p className="sub" data-reveal>Interiores pensados do primeiro desenho à última almofada.</p>
      <div className="abas" role="tablist" data-reveal>
        {ABAS.map((a) => (
          <button key={a} role="tab" aria-selected={aba === a} className={aba === a ? "on" : ""} onClick={() => setAba(a)}>{a}</button>
        ))}
      </div>
      <div className="grid">
        {lista.map((p) => (
          <article key={p.key} className="card" data-reveal>
            <video src={`/media/${p.key}.mp4`} poster={`/media/${p.key}.jpg`} muted loop playsInline preload="none"
              onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
              onMouseLeave={(e) => e.currentTarget.pause()} />
            <div className="card-meta">
              <span>{p.titulo}</span>
              <small>{p.tipo}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
