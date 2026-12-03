import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import Sobre from "@/components/Sobre"
import Projetos from "@/components/Projetos"
import Processo from "@/components/Processo"
import Agendar from "@/components/Agendar"
import Footer from "@/components/Footer"
import WhatsAppChat from "@/components/WhatsAppChat"
import ScrollSetup from "@/components/ScrollSetup"

export default function Home() {
  return (
    <>
      <ScrollSetup />
      <Nav />
      <main>
        <Hero />
        <Sobre />
        <Projetos />
        <Processo />
        <Agendar />
      </main>
      <Footer />
      <WhatsAppChat />
    </>
  )
}
