// Só fatos confirmados na bio do Instagram. TODO: bio de cada sócia (aguardando a cliente).
const FATOS = [
  { k: "Onde", v: "Santos, SP" },
  { k: "Projetos", v: "Residenciais e comerciais" },
  { k: "Abordagem", v: "Arquitetura afetiva e neuroarquitetura" },
]

export default function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <figure className="sobre-foto" data-reveal>
        <img src="/media/socias.jpg" alt="Cynthia Oliveira e Daniela Ricci, sócias da Affetto, sentadas em sofás" width={1000} height={1700} />
        <figcaption>Cynthia Oliveira &amp; Daniela Ricci</figcaption>
      </figure>

      <div className="sobre-txt">
        <span className="kicker" data-reveal>Quem somos</span>
        <h2 data-words>A Affetto é feita por Cynthia Oliveira e Daniela Ricci, com arquitetura afetiva que pensa em como você vive e sente cada espaço</h2>
        <dl className="fatos" data-reveal>
          {FATOS.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
