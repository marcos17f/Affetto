# Affetto · Arquitetura e Design

Site de apresentação do escritório Affetto Arquitetura e Design (Cynthia Oliveira e Daniela Ricci). Next.js 16 + TypeScript + GSAP, CSS puro, tema escuro.

Produção: https://affetto-seven.vercel.app (publica sozinho a cada `git push` em `main`).

## Rodar

```bash
npm install
npm run dev -- -p 3100
npm run build   # confere a build de produção
```

## Estrutura

| Caminho | O que é |
|---|---|
| `src/app/page.tsx` | Home: Hero, Sobre, Projetos, Processo, Agendar, Footer |
| `src/lib/contact.ts` | WhatsApp (`5513981380092`) e Instagram (@affettoarquiteturaedesign) |
| `src/components/Agendar.tsx` | Agendamento (objetivo, dia, hora, nome) que confirma pelo WhatsApp |
| `src/components/WhatsAppChat.tsx` | Chat flutuante que continua no WhatsApp |
| `src/components/ScrollSetup.tsx` | Configuração do GSAP/ScrollTrigger |
| `public/media` | Vídeos e fotos dos projetos |

## Pendências

- Este projeto não recebeu a busca de projetos feita nas outras (Patricia, Bianca, Vanessa, Millena).
- Chat do WhatsApp ainda abre sozinho no celular (nas outras foi desligado por cobrir a tela).
- Spec Kit (`.specify`) ainda não iniciado.

Desenvolvido por MarcosLab.
