const PASSOS = [
  { n: "01", t: "Conversa", d: "Entendemos como você vive e o que precisa de cada ambiente." },
  { n: "02", t: "Projeto 3D", d: "Você vê o espaço pronto antes de qualquer obra começar." },
  { n: "03", t: "Obra", d: "Detalhamento e acompanhamento para o resultado sair como o projeto." },
]

export default function Processo() {
  return (
    <section id="processo" className="processo">
      <h2 data-words>A decisão vem antes da obra e muda tudo</h2>
      <div className="passos">
        {PASSOS.map((p) => (
          <div key={p.n} className="passo" data-reveal>
            <span>{p.n}</span>
            <strong>{p.t}</strong>
            <p>{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
