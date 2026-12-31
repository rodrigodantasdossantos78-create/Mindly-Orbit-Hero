"use client"

import { useEffect, useRef, useState } from "react"

import {
  CURSOR_EVENT,
  CURSOR_PADRAO,
  escalaDaPreferencia,
  lerCursorPreferencia,
  type CursorPreferencia,
} from "@/lib/cursor-preferencia"
import { FormaCursor, pontoDeClique } from "@/components/cursor-formas"

const BLOBS = 7
// Bolhas grandes e próximas: quanto mais se sobrepõem, mais o filtro gooey as
// funde num único corpo líquido em vez de bolinhas soltas.
const SIZES = [34, 30, 27, 24, 21, 18, 15]

function isDarkMode() {
  return (
    document.documentElement.classList.contains("dark") ||
    // telas escuras (ex.: carregamento do login) pedem o rastro claro mesmo no tema claro
    document.body.dataset.cursorOnDark === "true"
  )
}

/**
 * Efeito ao clicar (escolhido no perfil): anel que expande,
 * pulso, anel duplo ou faíscas, na cor de destaque (branco no
 * escuro). Discreto, sem capturar clique, só com mouse de
 * verdade e desligado com redução de movimento do sistema.
 */
function EfeitoDeClique({ efeito }: { efeito: CursorPreferencia["efeitoClique"] }) {
  useEffect(() => {
    if (efeito === "sem-efeito") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const corDoClique = () => {
      const accent = getComputedStyle(document.documentElement)
        .getPropertyValue("--primary")
        .trim()
      return isDarkMode() ? "#ffffff" : accent || "#3747b2"
    }

    const criar = (x: number, y: number) => {
      const cor = corDoClique()
      const caixa = document.createElement("div")
      caixa.setAttribute("aria-hidden", "true")
      caixa.style.cssText =
        "position:fixed;left:0;top:0;pointer-events:none;z-index:100001;" +
        `transform:translate3d(${x}px,${y}px,0)`
      document.body.appendChild(caixa)

      const anel = (atraso: number, diametro: number, espessura: number) => {
        const el = document.createElement("div")
        el.style.cssText =
          `position:absolute;left:${-diametro / 2}px;top:${-diametro / 2}px;` +
          `width:${diametro}px;height:${diametro}px;border-radius:9999px;` +
          `border:${espessura}px solid ${cor}`
        caixa.appendChild(el)
        el.animate(
          [
            { transform: "scale(0.35)", opacity: 0.85 },
            { transform: "scale(1)", opacity: 0 },
          ],
          { duration: 420, delay: atraso, easing: "cubic-bezier(0.2,0.7,0.3,1)", fill: "both" }
        )
      }

      if (efeito === "anel") {
        anel(0, 44, 2.5)
      } else if (efeito === "anel-duplo") {
        anel(0, 46, 2.5)
        anel(110, 34, 2)
      } else if (efeito === "pulso") {
        const el = document.createElement("div")
        el.style.cssText =
          "position:absolute;left:-11px;top:-11px;width:22px;height:22px;" +
          `border-radius:9999px;background:${cor}`
        caixa.appendChild(el)
        el.animate(
          [
            { transform: "scale(0.5)", opacity: 0.75 },
            { transform: "scale(1.9)", opacity: 0 },
          ],
          { duration: 380, easing: "cubic-bezier(0.2,0.7,0.3,1)", fill: "both" }
        )
      } else if (efeito === "faiscas") {
        for (let i = 0; i < 8; i++) {
          const angulo = (i / 8) * Math.PI * 2
          const el = document.createElement("div")
          el.style.cssText =
            "position:absolute;left:-1.5px;top:-7px;width:3px;height:9px;" +
            `border-radius:9999px;background:${cor};transform-origin:50% 7px`
          caixa.appendChild(el)
          const dx = Math.cos(angulo) * 26
          const dy = Math.sin(angulo) * 26
          el.animate(
            [
              {
                transform: `rotate(${angulo + Math.PI / 2}rad) translateY(0) scaleY(0.6)`,
                opacity: 0.95,
              },
              {
                transform: `translate(${dx}px,${dy}px) rotate(${angulo + Math.PI / 2}rad) scaleY(1)`,
                opacity: 0,
              },
            ],
            { duration: 420, easing: "cubic-bezier(0.2,0.7,0.3,1)", fill: "both" }
          )
        }
      }

      window.setTimeout(() => caixa.remove(), 700)
    }

    const aoClicar = (e: PointerEvent) => {
      // Só mouse de verdade: no toque o efeito fica estranho.
      if (e.pointerType !== "mouse") return
      criar(e.clientX, e.clientY)
    }
    window.addEventListener("pointerdown", aoClicar, { passive: true })
    return () => window.removeEventListener("pointerdown", aoClicar)
  }, [efeito])

  return null
}

/**
 * Cursor personalizado escolhido no perfil (estilo + tamanho):
 * sem efeito (cursor do sistema), bolinha "gooey" líquida com
 * rastro de bolhas, setinha, anel, bolinha com anel ou dentinho.
 * Nos estilos personalizados o cursor do sistema fica oculto;
 * branco no modo escuro e na cor de destaque no claro. Sobre
 * vídeo/exames ([data-cursor-normal]) e campos de texto vale o
 * mouse normal, como antes.
 */
export function CursorTrail() {
  const blobRefs = useRef<HTMLDivElement[]>([])
  const formaRef = useRef<HTMLDivElement | null>(null)
  const [pref, setPref] = useState<CursorPreferencia>(CURSOR_PADRAO)
  const [cor, setCor] = useState("#000000")

  // Escolha guardada no navegador + troca na hora pelo perfil.
  useEffect(() => {
    setPref(lerCursorPreferencia())
    const aoTrocar = (e: Event) => {
      const detalhe = (e as CustomEvent<CursorPreferencia>).detail
      if (detalhe?.estilo) setPref(detalhe)
    }
    const aoMudarStorage = () => setPref(lerCursorPreferencia())
    window.addEventListener(CURSOR_EVENT, aoTrocar)
    window.addEventListener("storage", aoMudarStorage)
    return () => {
      window.removeEventListener(CURSOR_EVENT, aoTrocar)
      window.removeEventListener("storage", aoMudarStorage)
    }
  }, [])

  const { estilo } = pref
  const escala = escalaDaPreferencia(pref)
  const ehBolinha = estilo === "bolinha"

  useEffect(() => {
    if (estilo === "sem-efeito") return
    // Não bloqueia na abertura pelas consultas de toque: janela de desktop
    // pequena e navegador com tela de toque também respondem "coarse", e
    // o rastro sumia todo. Quem liga o efeito é o primeiro movimento de
    // mouse de verdade (`pointermove` com pointerType mouse, ver onMove).
    // Em celular/tablet puro nenhum movimento de mouse chega, então o
    // rastro nunca aparece nem roda.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    // Oculta o cursor do sistema enquanto o efeito está ativo, mas devolve o
    // cursor nativo nos campos de texto / áreas editáveis (para o caret de
    // digitação aparecer e o usuário saber onde está escrevendo).
    const style = document.createElement("style")
    style.textContent = `
      html, body, * { cursor: none !important; }
      input, textarea, select { cursor: revert !important; }
      [contenteditable]:not([contenteditable="false"]) { cursor: text !important; }
      /* Sobre o vídeo (página de Estudos) e no editor de modelo estilo
         Word, vale o mouse normal do sistema: a bolinha do rastro some
         ao entrar nessa área (ver onMove). Dentro dela, botão continua
         com a mãozinha e a folha editável com o cursor de texto. */
      [data-cursor-normal], [data-cursor-normal] * { cursor: auto !important; }
      [data-cursor-normal] button:not(:disabled),
      [data-cursor-normal] select,
      [data-cursor-normal] [role="button"] { cursor: pointer !important; }
      [data-cursor-normal] [contenteditable]:not([contenteditable="false"]) {
        cursor: text !important;
      }
    `
    // O CSS do cursor some (html,body,* cursor:none) só entra depois que o
    // efeito é ligado pelo primeiro mouse de verdade (ver onMove).
    let ativado = false

    // Cor: branca sobre fundo escuro e, no tema claro, a cor de destaque
    // escolhida na sidebar (--primary, escrita pelo seletor de preferências).
    const applyColor = () => {
      const accent = getComputedStyle(document.documentElement)
        .getPropertyValue("--primary")
        .trim()
      const color = isDarkMode() ? "#ffffff" : accent || "#000000"
      setCor((atual) => (atual === color ? atual : color))
      blobRefs.current.forEach((el) => {
        if (el) el.style.backgroundColor = color
      })
    }
    applyColor()
    const observer = new MutationObserver(applyColor)
    // "style" também: a cor de destaque é aplicada inline no <html>.
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    })
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-cursor-on-dark"] })

    const mouse = { x: -100, y: -100 }
    const positions = Array.from({ length: BLOBS }, () => ({ x: -100, y: -100 }))
    let started = false
    let raf = 0
    let running = false
    let pressionado = false

    const loop = () => {
      // A primeira bolha persegue o mouse; cada seguinte persegue a anterior
      // com atraso crescente — é isso que faz o rastro líquido.
      positions[0].x += (mouse.x - positions[0].x) * 0.55
      positions[0].y += (mouse.y - positions[0].y) * 0.55
      for (let i = 1; i < positions.length; i++) {
        // Atrasos próximos entre si: as bolhas ficam coladas e a cauda vira
        // uma massa só, esticando em vez de se partir em pontos.
        const lag = 0.52 - i * 0.02
        positions[i].x += (positions[i - 1].x - positions[i].x) * lag
        positions[i].y += (positions[i - 1].y - positions[i].y) * lag
      }

      blobRefs.current.forEach((el, i) => {
        if (!el) return
        const p = positions[i]
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`
      })

      if (formaRef.current) {
        const ponto = pontoDeClique(estilo)
        const aperto = pressionado ? 0.85 : 1
        formaRef.current.style.transform =
          `translate3d(${positions[0].x}px, ${positions[0].y}px, 0) ` +
          `translate(${-ponto.x * 100}%, ${-ponto.y * 100}%) scale(${aperto})`
      }

      const moving = positions.some((p, i) => {
        const target = i === 0 ? mouse : positions[i - 1]
        return Math.abs(p.x - target.x) > 0.25 || Math.abs(p.y - target.y) > 0.25
      })

      if (moving) {
        raf = requestAnimationFrame(loop)
      } else {
        running = false
      }
    }

    const mostrar = () => {
      if (formaRef.current) {
        formaRef.current.style.visibility = "visible"
        formaRef.current.style.opacity = "1"
      }
      blobRefs.current.forEach((el) => {
        if (el) {
          el.style.visibility = "visible"
          el.style.opacity = "1"
        }
      })
    }

    // Some a bolinha de imediato (sem esperar a transição) e sem ela
    // ficar parada no canto onde o mouse entrou no vídeo.
    const esconder = () => {
      started = false
      if (formaRef.current) {
        formaRef.current.style.opacity = "0"
        formaRef.current.style.visibility = "hidden"
      }
      blobRefs.current.forEach((el) => {
        if (el) {
          el.style.opacity = "0"
          el.style.visibility = "hidden"
        }
      })
    }

    const dentroDoVideo = (alvo: EventTarget | null) => {
      const el = alvo as HTMLElement | null
      return Boolean(el?.closest?.("[data-cursor-normal]"))
    }

    const onMove = (e: MouseEvent) => {
      // Liga na hora só com mouse de verdade. Toque gera pointermove com
      // pointerType "touch"/"pen" e é ignorado; o `mousemove` sintético
      // de um toque não tem pointerType e também não liga (ver
      // `viaPonteiro` embaixo). O cursor do sistema só some depois desta
      // confirmação, e não no carregamento da página.
      const tipo = "pointerType" in e ? e.pointerType : ""
      if (tipo && tipo !== "mouse") return
      if (!ativado) {
        // Evento sintético/script não prova mouse de verdade: sem um
        // pointermove `mouse` antes, não liga (nem no carregamento).
        if (tipo !== "mouse") return
        ativado = true
        document.head.appendChild(style)
        applyColor()
      }
      // Dentro do vídeo: some a bolinha; vale o mouse normal (CSS acima).
      // Ao sair, started volta a false e o rastro reaparece já na posição
      // do mouse, sem varrer a tela desde o ponto antigo.
      if (dentroDoVideo(e.target)) {
        esconder()
        return
      }
      // Nos estilos de forma única, sobre campo de texto o desenho
      // some e vale o cursor de digitação do sistema (CSS acima).
      if (!ehBolinha) {
        const alvo = e.target as HTMLElement | null
        if (alvo?.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) {
          esconder()
          return
        }
      }
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!started) {
        // Aparece já na posição do mouse no primeiro movimento.
        positions.forEach((p) => {
          p.x = mouse.x
          p.y = mouse.y
        })
        started = true
        mostrar()
      }
      if (!running) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }

    // Ao sair da janela o rastro some; ao voltar, reaparece já na posição
    // do mouse (started volta a false), sem varrer a tela do ponto antigo.
    const hide = () => esconder()

    const onOut = (e: MouseEvent) => {
      // Entrar no vídeo (iframe) também chama mouseout aqui fora, com o
      // iframe como relatedTarget: esconde na hora, senão a bolinha fica
      // parada no canto da área do vídeo.
      if (e.relatedTarget && dentroDoVideo(e.relatedTarget)) {
        hide()
        return
      }
      // relatedTarget nulo = o ponteiro saiu da janela de verdade.
      if (!e.relatedTarget) hide()
    }

    // O movimento dentro do iframe não chega nesta tela. Quem avisa a
    // entrada no vídeo é o mouseover/mouseenter no elemento do vídeo.
    const onOver = (e: MouseEvent) => {
      if (dentroDoVideo(e.target)) hide()
    }

    // Resgate: se o mouse parou dentro do iframe, o ponto dele continua
    // sobre o vídeo. Confere de vez em quando e mantém a bolinha sumida.
    const vigia = window.setInterval(() => {
      if (!started || mouse.x < 0 || mouse.y < 0) return
      const sobMouse = document.elementFromPoint(mouse.x, mouse.y)
      if (sobMouse && dentroDoVideo(sobMouse)) hide()
    }, 250)

    const onDown = () => {
      pressionado = true
      if (!running && started) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }
    const onUp = () => {
      pressionado = false
      if (!running && started) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }
    window.addEventListener("mousedown", onDown, { passive: true })
    window.addEventListener("mouseup", onUp, { passive: true })
    window.addEventListener("mousemove", onMove, { passive: true })
    window.addEventListener("pointermove", onMove as EventListener, { passive: true })
    document.addEventListener("mouseout", onOut)
    document.addEventListener("mouseover", onOver, true)
    document.addEventListener("pointerover", onOver, true)
    return () => {
      cancelAnimationFrame(raf)
      window.clearInterval(vigia)
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("mouseup", onUp)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("pointermove", onMove as EventListener)
      document.removeEventListener("mouseout", onOut)
      document.removeEventListener("mouseover", onOver, true)
      document.removeEventListener("pointerover", onOver, true)
      observer.disconnect()
      style.remove()
    }
  }, [estilo, escala, ehBolinha])

  // Sem efeito de cursor ainda pode ter efeito de clique.
  if (estilo === "sem-efeito") {
    return <EfeitoDeClique efeito={pref.efeitoClique} />
  }

  if (!ehBolinha) {
    return (
      <>
      <EfeitoDeClique efeito={pref.efeitoClique} />
      <div
        ref={formaRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 opacity-0"
        style={{ zIndex: 100000, willChange: "transform", transition: "opacity 150ms linear" }}
      >
        <FormaCursor estilo={estilo} tamanhoPx={Math.max(16, Math.round(26 * escala))} cor={cor} />
      </div>
      </>
    )
  }

  return (
    <>
      <EfeitoDeClique efeito={pref.efeitoClique} />
      <svg aria-hidden="true" width="0" height="0" className="pointer-events-none fixed">
        <defs>
          <filter id="gooey-cursor" colorInterpolationFilters="sRGB">
            {/* Blur bem largo em relação ao espaçamento das bolhas: é o que
                faz o rastro virar uma massa contínua em vez de pontos.
                O borrão acompanha a escala: com borrão fixo, no tamanho
                menor as bolhas encolhiam mas o borrão não, a transparência
                caía abaixo do limiar da matriz e a bolinha sumia. */}
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={13 * escala}
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 14 -5"
            />
          </filter>
        </defs>
      </svg>

      {/* Acima dos diálogos/portais (z-[9999]): o cursor do sistema fica
          oculto, então o rastro precisa ficar sempre visível por cima. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{ filter: "url(#gooey-cursor)", zIndex: 100000 }}
      >
        {SIZES.map((size, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) blobRefs.current[i] = el
            }}
            className="absolute left-0 top-0 rounded-full opacity-0"
            style={{
              width: Math.max(10, Math.round(size * escala)),
              height: Math.max(10, Math.round(size * escala)),
              willChange: "transform",
              transition: "opacity 150ms linear",
            }}
          />
        ))}
      </div>
    </>
  )
}

export default CursorTrail
