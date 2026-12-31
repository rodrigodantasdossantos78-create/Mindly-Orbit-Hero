# DNT — Landing page (Orbit Hero)

Landing page do DNT, gestão de clínica odontológica, no estilo do hero com
cartões em órbita: fundo off-white, título serifado, cards flutuantes e
detalhes no azul padrão do app (`#3747b2` / `#535cca`).

A página abre com o componente `OrbitHero` e segue com as seções de funções,
clínica-escola e Estudos, planos, perguntas frequentes e chamada final.
Os botões de entrada apontam para o aplicativo em
https://dnt-gold.vercel.app

## Página publicada

- Vercel: https://mindly-orbit-hero.vercel.app/
- GitHub Pages: https://rodrigodantasdossantos78-create.github.io/Mindly-Orbit-Hero/

## Rodar localmente

```bash
npm install
npm run dev
```

Depois, abra `http://localhost:3000`.

## Estrutura

- `app/page.tsx` — landing completa: hero, funções, escola/Estudos, planos, FAQ e CTA
- `app/globals.css` — estilos das seções abaixo do hero
- `app/layout.tsx` — título, descrição e idioma (pt-BR)
- `components/ui/orbit-cards-hero.tsx` — componente visual e animação do hero
- `.github/workflows/deploy.yml` — publicação automática no GitHub Pages a cada push na branch `main`
