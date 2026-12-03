import { INSTAGRAM, waLink } from "@/lib/contact"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <strong>Affetto</strong>
          <p>Arquitetura e design de interiores autoral, do briefing à obra.</p>
        </div>
        <div className="footer-cols">
          <div>
            <h4>Projetos</h4>
            <a href="#projetos">Quartos</a>
            <a href="#projetos">Sociais</a>
            <a href="#projetos">Especiais</a>
          </div>
          <div>
            <h4>Affetto</h4>
            <a href="#processo">Como funciona</a>
            <a href="#agendar">Agendar conversa</a>
          </div>
          <div>
            <h4>Contato</h4>
            <a href={waLink("Olá! Vim pelo site da Affetto.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>
      <div className="footer-line">
        <span>© {new Date().getFullYear()} Affetto Arquitetura e Design</span>
        <span>Cynthia Oliveira &amp; Daniela Ricci</span>
        <span style={{ opacity: 0.6 }}>Desenvolvido por <b>MarcosLab</b></span>
      </div>
      <div className="footer-word" aria-hidden="true">affetto</div>
    </footer>
  )
}
