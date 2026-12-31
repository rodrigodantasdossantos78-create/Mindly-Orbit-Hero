"use client"

// components/cursor-formas.tsx
//
// Desenhos dos estilos de cursor (SVG próprio, sem asset de
// terceiros), usados tanto no cursor que segue o mouse
// (cursor-trail.tsx) quanto na prévia da página de perfil.
//
// `tamanhoPx` é o lado da caixinha do desenho. O ponto de clique
// de cada estilo: setinha na ponta de cima, os demais no centro —
// quem posiciona usa `pontoDeClique` para alinhar.

import { Hand } from "lucide-react"

import type { CursorEstilo } from "@/lib/cursor-preferencia"

/** Fração (0–1) da caixinha onde fica o ponto de clique. */
export function pontoDeClique(estilo: CursorEstilo): { x: number; y: number } {
  // A setinha aponta para cima: a ponta é o clique.
  if (estilo === "setinha") return { x: 0.5, y: 0.06 }
  // Seta clássica: a ponta fica no canto superior esquerdo.
  if (estilo === "seta-cheia") return { x: 0.27, y: 0.1 }
  // Mãozinha: a ponta do dedo indicador.
  if (estilo === "maozinha") return { x: 0.42, y: 0.08 }
  return { x: 0.5, y: 0.5 }
}

export function FormaCursor({
  estilo,
  tamanhoPx,
  cor,
}: {
  estilo: CursorEstilo
  tamanhoPx: number
  /** Cor principal (cor de destaque no claro, branca no escuro). */
  cor: string
}) {
  const comum = {
    width: tamanhoPx,
    height: tamanhoPx,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
  }

  if (estilo === "setinha") {
    // Aviãozinho de papel cinza, limpo, apontando para cima —
    // no espírito do compartilhar, desenhado aqui.
    return (
      <svg {...comum}>
        <path
          d="M12 2.4 20.6 20.2 12 16.1 3.4 20.2Z"
          fill="#9ca3af"
          fillOpacity="0.28"
          stroke="#6b7280"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M12 2.4v13.7" stroke="#6b7280" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    )
  }

  if (estilo === "seta-cheia") {
    // Seta clássica preenchida, contorno branco para ler em
    // qualquer fundo, claro ou escuro.
    return (
      <svg {...comum}>
        <path
          d="M6.5 2.8 19.2 12.1 12.7 13.4 15.2 20.1 12.1 21.3 9.7 14.8 6.5 17.8Z"
          fill={cor}
          stroke="#ffffff"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (estilo === "maozinha") {
    return (
      <Hand
        width={tamanhoPx}
        height={tamanhoPx}
        color={cor}
        strokeWidth={1.9}
        aria-hidden
      />
    )
  }

  if (estilo === "anel") {
    return (
      <svg {...comum}>
        <circle cx="12" cy="12" r="8.6" stroke={cor} strokeWidth="2" />
        <circle cx="12" cy="12" r="1.9" fill={cor} />
      </svg>
    )
  }

  if (estilo === "bolinha-anel") {
    return (
      <svg {...comum}>
        <circle cx="12" cy="12" r="9.4" stroke={cor} strokeWidth="1.6" strokeOpacity="0.55" />
        <circle cx="12" cy="12" r="4.6" fill={cor} />
      </svg>
    )
  }

  if (estilo === "dentinho") {
    // Dente simples e legível: coroa larga e duas raizinhas.
    return (
      <svg {...comum}>
        <path
          d="M7.2 3.6c-2.5 0-4 1.8-4 4.2 0 1.5.5 2.6.9 4 .4 1.6.7 3.4 1 5.2.2 1.4.5 3.4 1.8 3.4 1.5 0 1.6-2.3 2-3.8.3-1.1.8-2 2.1-2s1.8.9 2.1 2c.4 1.5.5 3.8 2 3.8 1.3 0 1.6-2 1.8-3.4.3-1.8.6-3.6 1-5.2.4-1.4.9-2.5.9-4 0-2.4-1.5-4.2-4-4.2-1.7 0-2.6.8-4.8.8s-3.1-.8-4.8-.8Z"
          fill={cor}
          stroke={cor}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  // "bolinha" (rastro) e "sem-efeito" não têm forma única aqui;
  // na prévia do perfil a bolinha é um círculo simples.
  return (
    <svg {...comum}>
      <circle cx="12" cy="12" r="7.5" fill={cor} />
    </svg>
  )
}
