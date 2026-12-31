"use client"

import { memo, type CSSProperties, type ReactNode } from "react"
import { ToothDrawing } from "./odontogram-teeth"
import {
  CONDITION_BY_ID,
  PLACE_CONDITIONS,
  isBridgeCondition,
  isImplantCondition,
} from "./odontogram-conditions"

type Pt = { x: number; y: number }

type ToothGeo = {
  box: { x: number; y: number; w: number; h: number }
  upper: boolean
  neck: number
  crown: { x: number; y: number; w: number; h: number }
  tips: Pt[]
}

/**
 * Geometria pré-calculada dos 32 desenhos (mesmos valores que a
 * medição no navegador produzia: caixa, pescoço, coroa e pontas
 * das raízes). Antes, abrir a aba media cada dente na hora —
 * 600 pontos por contorno com getPointAtLength e um algoritmo
 * quadrático para as pontas (1,55 milhão de voltas no total),
 * tudo síncrono, travando a tela. Agora é só ler a tabela.
 */
// Caninos (13/23/33/43): a raiz é alongada 1,75x em
// odontogram-teeth.ts (CANINE_ROOT), então a ponta da raiz
// aqui já vai na posição transformada — sem isso a lesão
// periapical (e cisto/apicectomia) ficava no ápice antigo,
// no meio da raiz alongada.
const TOOTH_GEO: Record<number, ToothGeo> = {
  11: {"box": {"x": 880.0, "y": 48.0, "w": 198.0, "h": 546.0}, "upper": true, "neck": 375.08, "crown": {"x": 979.0, "y": 484.54, "w": 198.0, "h": 218.92}, "tips": [{"x": 977.76, "y": 48.0}]},
  12: {"box": {"x": 625.0, "y": 50.57, "w": 175.0, "h": 541.43}, "upper": true, "neck": 379.55, "crown": {"x": 712.5, "y": 485.78, "w": 175.0, "h": 212.45}, "tips": [{"x": 717.15, "y": 50.57}]},
  13: {"box": {"x": 359.89, "y": 48.0, "w": 185.89, "h": 547.0}, "upper": true, "neck": 381.75, "crown": {"x": 452.84, "y": 488.38, "w": 185.89, "h": 213.25}, "tips": [{"x": 438.48, "y": -208.5}]},
  14: {"box": {"x": 101.93, "y": 48.0, "w": 189.35, "h": 544.0}, "upper": true, "neck": 380.62, "crown": {"x": 196.6, "y": 486.31, "w": 189.35, "h": 211.38}, "tips": [{"x": 208.17, "y": 48.05}, {"x": 151.05, "y": 68.18}]},
  15: {"box": {"x": 1119.61, "y": 48.0, "w": 186.18, "h": 547.0}, "upper": true, "neck": 382.9, "crown": {"x": 1212.7, "y": 488.95, "w": 186.18, "h": 212.1}, "tips": [{"x": 1203.09, "y": 48.05}]},
  16: {"box": {"x": 734.77, "y": 48.91, "w": 278.78, "h": 539.24}, "upper": true, "neck": 404.01, "crown": {"x": 874.16, "y": 496.08, "w": 278.78, "h": 184.14}, "tips": [{"x": 829.74, "y": 48.92}, {"x": 940.45, "y": 50.51}]},
  17: {"box": {"x": 405.0, "y": 48.0, "w": 246.88, "h": 544.0}, "upper": true, "neck": 407.02, "crown": {"x": 528.44, "y": 499.51, "w": 246.88, "h": 184.98}, "tips": [{"x": 536.9, "y": 48.08}, {"x": 583.22, "y": 65.3}, {"x": 432.59, "y": 90.06}]},
  18: {"box": {"x": 23.98, "y": 50.0, "w": 336.91, "h": 539.07}, "upper": true, "neck": 405.44, "crown": {"x": 192.44, "y": 497.26, "w": 336.91, "h": 183.63}, "tips": [{"x": 139.56, "y": 50.06}, {"x": 212.53, "y": 54.04}]},
  21: {"box": {"x": 34.66, "y": 49.87, "w": 200.78, "h": 542.13}, "upper": true, "neck": 376.38, "crown": {"x": 135.05, "y": 484.19, "w": 200.78, "h": 215.62}, "tips": [{"x": 148.26, "y": 49.88}]},
  22: {"box": {"x": 302.83, "y": 51.32, "w": 173.47, "h": 540.68}, "upper": true, "neck": 377.88, "crown": {"x": 389.57, "y": 484.94, "w": 173.47, "h": 214.12}, "tips": [{"x": 396.05, "y": 51.33}]},
  23: {"box": {"x": 559.86, "y": 48.0, "w": 185.14, "h": 544.0}, "upper": true, "neck": 378.62, "crown": {"x": 652.43, "y": 485.31, "w": 185.14, "h": 213.38}, "tips": [{"x": 668.0, "y": -204.75}]},
  24: {"box": {"x": 902.0, "y": 48.0, "w": 186.47, "h": 547.0}, "upper": true, "neck": 382.9, "crown": {"x": 995.24, "y": 488.95, "w": 186.47, "h": 212.1}, "tips": [{"x": 986.32, "y": 48.12}, {"x": 1041.88, "y": 68.11}]},
  25: {"box": {"x": 1244.87, "y": 48.0, "w": 175.25, "h": 547.0}, "upper": true, "neck": 383.12, "crown": {"x": 1332.5, "y": 489.06, "w": 175.25, "h": 211.88}, "tips": [{"x": 1347.89, "y": 48.0}]},
  26: {"box": {"x": 79.84, "y": 48.36, "w": 278.64, "h": 537.57}, "upper": true, "neck": 400.29, "crown": {"x": 219.16, "y": 493.11, "w": 278.64, "h": 185.64}, "tips": [{"x": 309.91, "y": 48.42}, {"x": 151.54, "y": 51.97}]},
  27: {"box": {"x": 427.61, "y": 48.0, "w": 250.52, "h": 536.8}, "upper": true, "neck": 405.69, "crown": {"x": 552.88, "y": 495.25, "w": 250.52, "h": 179.11}, "tips": [{"x": 553.13, "y": 48.17}, {"x": 658.88, "y": 88.1}]},
  28: {"box": {"x": 734.24, "y": 51.53, "w": 341.6, "h": 540.76}, "upper": true, "neck": 401.25, "crown": {"x": 905.04, "y": 496.77, "w": 341.6, "h": 191.05}, "tips": [{"x": 959.75, "y": 51.54}, {"x": 876.19, "y": 62.01}]},
  31: {"box": {"x": 60.59, "y": 29.0, "w": 138.53, "h": 546.0}, "upper": false, "neck": 208.46, "crown": {"x": 129.85, "y": 118.73, "w": 138.53, "h": 179.46}, "tips": [{"x": 138.19, "y": 574.85}]},
  32: {"box": {"x": 315.06, "y": 29.24, "w": 149.94, "h": 545.76}, "upper": false, "neck": 231.0, "crown": {"x": 390.03, "y": 130.12, "w": 149.94, "h": 201.76}, "tips": [{"x": 392.77, "y": 574.65}]},
  33: {"box": {"x": 580.11, "y": 28.0, "w": 138.94, "h": 547.0}, "upper": false, "neck": 208.55, "crown": {"x": 649.58, "y": 118.27, "w": 138.94, "h": 180.55}, "tips": [{"x": 645.0, "y": 852.5}]},
  34: {"box": {"x": 900.99, "y": 28.0, "w": 177.62, "h": 547.0}, "upper": false, "neck": 209.71, "crown": {"x": 989.8, "y": 118.86, "w": 177.62, "h": 181.71}, "tips": [{"x": 995.69, "y": 574.84}]},
  35: {"box": {"x": 1231.19, "y": 27.5, "w": 204.41, "h": 547.5}, "upper": false, "neck": 196.88, "crown": {"x": 1333.39, "y": 112.19, "w": 204.41, "h": 169.38}, "tips": [{"x": 1335.52, "y": 574.85}]},
  36: {"box": {"x": 69.04, "y": 29.03, "w": 303.26, "h": 545.97}, "upper": false, "neck": 192.5, "crown": {"x": 220.67, "y": 110.76, "w": 303.26, "h": 163.47}, "tips": [{"x": 179.75, "y": 574.85}, {"x": 372.01, "y": 547.93}]},
  37: {"box": {"x": 413.03, "y": 32.83, "w": 294.97, "h": 542.17}, "upper": false, "neck": 218.43, "crown": {"x": 560.52, "y": 125.63, "w": 294.97, "h": 185.61}, "tips": [{"x": 533.94, "y": 574.53}, {"x": 707.11, "y": 564.83}]},
  38: {"box": {"x": 729.68, "y": 34.35, "w": 315.43, "h": 537.65}, "upper": false, "neck": 200.0, "crown": {"x": 887.4, "y": 117.17, "w": 315.43, "h": 165.65}, "tips": [{"x": 988.06, "y": 571.78}, {"x": 883.74, "y": 569.62}]},
  41: {"box": {"x": 902.56, "y": 27.5, "w": 139.24, "h": 547.5}, "upper": false, "neck": 212.58, "crown": {"x": 972.18, "y": 120.04, "w": 139.24, "h": 185.08}, "tips": [{"x": 961.58, "y": 574.71}]},
  42: {"box": {"x": 636.25, "y": 28.0, "w": 164.9, "h": 547.0}, "upper": false, "neck": 233.93, "crown": {"x": 718.7, "y": 130.97, "w": 164.9, "h": 205.93}, "tips": [{"x": 714.73, "y": 574.79}]},
  43: {"box": {"x": 384.22, "y": 28.0, "w": 145.26, "h": 544.0}, "upper": false, "neck": 209.36, "crown": {"x": 456.85, "y": 118.68, "w": 145.26, "h": 181.36}, "tips": [{"x": 463.52, "y": 839.75}]},
  44: {"box": {"x": 100.37, "y": 30.0, "w": 176.17, "h": 542.0}, "upper": false, "neck": 197.5, "crown": {"x": 188.45, "y": 113.75, "w": 176.17, "h": 167.5}, "tips": [{"x": 182.25, "y": 571.62}]},
  45: {"box": {"x": 1108.75, "y": 29.85, "w": 209.32, "h": 542.15}, "upper": false, "neck": 202.07, "crown": {"x": 1213.41, "y": 115.96, "w": 209.32, "h": 172.22}, "tips": [{"x": 1207.68, "y": 571.83}]},
  46: {"box": {"x": 720.6, "y": 34.58, "w": 302.59, "h": 537.42}, "upper": false, "neck": 195.78, "crown": {"x": 871.9, "y": 115.18, "w": 302.59, "h": 161.2}, "tips": [{"x": 915.07, "y": 571.94}, {"x": 721.92, "y": 547.69}]},
  47: {"box": {"x": 393.24, "y": 37.99, "w": 290.09, "h": 534.19}, "upper": false, "neck": 235.0, "crown": {"x": 538.28, "y": 136.49, "w": 290.09, "h": 197.01}, "tips": [{"x": 395.78, "y": 572.12}, {"x": 560.22, "y": 571.91}]},
  48: {"box": {"x": 54.12, "y": 35.29, "w": 315.01, "h": 539.71}, "upper": false, "neck": 207.5, "crown": {"x": 211.62, "y": 121.4, "w": 315.01, "h": 172.21}, "tips": [{"x": 113.67, "y": 574.67}, {"x": 216.69, "y": 574.25}]},
}

const geoCache = new Map<number, ToothGeo>()

function measureTooth(drawing: ToothDrawing, cacheKey: number): ToothGeo | null {
  if (typeof document === "undefined") return null
  const cached = geoCache.get(cacheKey)
  if (cached) return cached

  const NS = "http://www.w3.org/2000/svg"
  const svg = document.createElementNS(NS, "svg")
  svg.setAttribute("width", "0")
  svg.setAttribute("height", "0")
  svg.style.position = "absolute"
  svg.style.left = "-9999px"
  svg.style.visibility = "hidden"
  document.body.appendChild(svg)
  try {
    const probe = document.createElementNS(NS, "path")
    svg.appendChild(probe)

    probe.setAttribute("d", drawing.outline)
    const b = probe.getBBox()
    const box = { x: b.x, y: b.y, w: b.width, h: b.height }
    const upper = drawing.upper

    // Pontas das raízes: extremos do contorno longe da coroa
    const len = probe.getTotalLength()
    const pts: Pt[] = []
    for (let i = 0; i < 600; i++) {
      const p = probe.getPointAtLength((len * i) / 600)
      pts.push({ x: p.x, y: p.y })
    }
    const depth = (p: Pt) => (upper ? -p.y : p.y)
    const order = pts.map((_, i) => i).sort((a, c) => depth(pts[c]) - depth(pts[a]))
    const tips: Pt[] = []
    for (const i of order) {
      const p = pts[i]
      if (upper ? p.y > box.y + box.h * 0.4 : p.y < box.y + box.h * 0.6) continue
      const separate = tips.every((q) => {
        if (Math.abs(q.x - p.x) < 45) return false
        const j = pts.findIndex((v) => v.x === q.x && v.y === q.y)
        let ok = false
        for (const dir of [1, -1]) {
          let k = i
          let low = depth(p)
          let guard = 0
          while (k !== j && guard < pts.length + 1) {
            low = Math.min(low, depth(pts[k]))
            k = (k + dir + pts.length) % pts.length
            guard++
          }
          if (depth(p) - low < 28) return false
          ok = true
        }
        return ok
      })
      if (separate) tips.push({ x: p.x, y: p.y })
    }

    probe.setAttribute("d", drawing.cervical)
    const c = probe.getBBox()
    const neck = c.y + c.height / 2
    const end = upper ? box.y + box.h : box.y
    const crown = {
      x: box.x + box.w / 2,
      y: (neck + end) / 2,
      w: box.w,
      h: Math.abs(end - neck),
    }
    const geo: ToothGeo = { box, upper, neck, crown, tips }
    geoCache.set(cacheKey, geo)
    return geo
  } catch {
    return null
  } finally {
    svg.remove()
  }
}

function useToothGeometry(cacheKey: number, drawing: ToothDrawing): ToothGeo | null {
  // Tabela pré-calculada; medição no navegador só como reserva
  // para desenho fora da tabela.
  return TOOTH_GEO[cacheKey] ?? measureTooth(drawing, cacheKey)
}

const B = "#3b82f6"
const O = "#f59e0b"
const I = "#10b981"
const U = "#8b5cf6"
const X = "#dc2626"
const P = "#6366f1"
const C = "#06b6d4"

type RectAttrs = {
  fill?: string
  fillOpacity?: number
  stroke?: string
  strokeWidth?: number
  strokeDasharray?: string
}

export const ToothArt = memo(function ToothArt({
  uid,
  cacheKey,
  drawing,
  items,
  mostrarCanal,
  size = 64,
}: {
  uid: string
  cacheKey: number
  drawing: ToothDrawing
  items: string[]
  mostrarCanal: boolean
  size?: number
}) {
  const geo = useToothGeometry(cacheKey, drawing)
  const viewBox = `${drawing.minX - 60} ${drawing.minY - 90} ${drawing.width + 120} ${drawing.height + 180}`
  const hSvg = Math.round(size * 1.95)
  const wSvg = Math.round(hSvg * ((drawing.width + 120) / (drawing.height + 180)))

  if (!geo) {
    return (
      <svg width={wSvg} height={hSvg} viewBox={viewBox} className="overflow-visible">
        <path
          d={drawing.outline}
          fill="none"
          className="tooth-line"
          strokeWidth={8.5}
        />
        <path d={drawing.cervical} className="tooth-line" strokeWidth={5.5} />
      </svg>
    )
  }

  const f = new Set(items)
  const has = items.filter((k) => CONDITION_BY_ID[k])
  const box = geo.box
  const cx = box.x + box.w / 2
  const cy = box.y + box.h / 2
  const upper = geo.upper
  const toRoot = upper ? -1 : 1
  const neck = geo.neck
  const endY = upper ? box.y + box.h : box.y
  const Y = (k: number) => neck + (endY - neck) * k
  const crownX = geo.crown.x
  const crownY = geo.crown.y
  const crownW = geo.crown.w

  const cap = has.find((k) => CONDITION_BY_ID[k]?.grp === "cap")
  const fix = f.has("titan") ? "titan" : f.has("zirc") ? "zirc" : null
  const imp = (!!cap && isImplantCondition(cap)) || !!fix
  const tipY = upper ? box.y : box.y + box.h
  const root = neck - tipY
  const tips = geo.tips.length ? geo.tips : [{ x: cx, y: tipY }]
  const tip = tips[0]

  // desloc na arcada: transforma o corpo do dente
  const tf: string[] = []
  if (f.has("desloc")) tf.push(`translate(48px,${-toRoot * 22}px) rotate(9deg)`)
  if (f.has("naoerup")) tf.push(`translate(0px,${toRoot * 70}px)`)
  if (f.has("rodado")) tf.push("scaleX(.56) skewY(-7deg)")
  const bodyStyle: CSSProperties = {
    transformOrigin: `${cx}px ${cy}px`,
    transform: tf.join(" ") || undefined,
    transition: "transform .6s cubic-bezier(.3,1.4,.5,1), opacity .4s",
  }

  const band = (a: number, b: number, attrs: RectAttrs, key?: string) => (
    <rect
      key={key}
      x={box.x - 10}
      y={Math.min(Y(a), Y(b))}
      width={box.w + 20}
      height={Math.abs(Y(b) - Y(a))}
      {...attrs}
    />
  )

  const lineStyle = (extra: string): CSSProperties => ({ ...cssLine(extra) })
  function cssLine(extra: string): CSSProperties {
    const parts = extra.split(";").filter(Boolean)
    const style: CSSProperties = {}
    for (const p of parts) {
      const [k, v] = p.split(":").map((s) => s.trim())
      if (!k || !v) continue
      if (k === "stroke") style.stroke = v
      if (k === "stroke-width") style.strokeWidth = Number(v)
      if (k === "stroke-dasharray") style.strokeDasharray = v
      if (k === "stroke-linejoin") style.strokeLinejoin = v as CSSProperties["strokeLinejoin"]
    }
    return style
  }

  const restore = (): ReactNode => {
    if (!has.length) return null
    const W = geo.crown.w
    const x = crownX
    const y = crownY
    const rect = (dx: number, a: number, b: number, fill: string, extra: { fillOpacity?: number } = {}, key?: string) => (
      <path
        key={key}
        d={`M${x - W * dx} ${Y(b)}H${x + W * dx}L${x + W * dx * 0.6} ${Y(a)}H${x - W * dx * 0.6}Z`}
        fill={fill}
        stroke="#fff"
        strokeWidth={5}
        fillOpacity={extra.fillOpacity}
      />
    )
    return (
      <>
        <g clipPath={`url(#${uid})`}>
          {has.map((k) => {
            const def = CONDITION_BY_ID[k]
            const c = def.color
            const grp = def.grp
            const nodes: ReactNode[] = []
            if (k === "recon") {
              nodes.push(rect(0.48, 0.3, 1.05, B, { fillOpacity: 0.85 }, "recon"))
            } else if (k === "repar") {
              nodes.push(
                <circle
                  key="repar"
                  cx={x + W * 0.16}
                  cy={Y(0.55)}
                  r={W * 0.14}
                  fill={B}
                  stroke="#fff"
                  strokeWidth={7}
                  strokeDasharray="12 9"
                />,
              )
            } else if (grp === "fill") {
              nodes.push(
                <rect
                  key={k}
                  x={x - W * 0.2}
                  y={y - W * 0.2}
                  width={W * 0.4}
                  height={W * 0.4}
                  rx={18}
                  fill={c}
                  stroke="#fff"
                  strokeWidth={5}
                  strokeDasharray={k === "obtemp" ? "12 10" : undefined}
                />,
              )
            } else if (k[0] === "i" && grp === "onlay") {
              nodes.push(rect(0.28, 0.55, 1.05, k === "incer" ? "#93c5fd" : B, {}, k))
            } else if (grp === "onlay") {
              nodes.push(band(0.62, 1.1, { fill: k === "ovcer" ? "#93c5fd" : B }, `${k}-a`))
              nodes.push(band(0.62, 0.68, { fill: "#fff" }, `${k}-b`))
            } else if (grp === "face") {
              const faceFill: Record<string, string> = {
                facomp: "#f472b6",
                faporc: "#fbcfe8",
                fazir: "#db2777",
              }
              nodes.push(
                <ellipse
                  key={k}
                  cx={x}
                  cy={Y(0.52)}
                  rx={W * 0.34}
                  ry={Math.abs(endY - neck) * 0.44}
                  fill={faceFill[k]}
                  fillOpacity={0.85}
                  stroke="#ec4899"
                  strokeWidth={7}
                />,
              )
              if (k !== "facomp") {
                nodes.push(
                  <path
                    key={`${k}-linha`}
                    d={`M${x - W * 0.16} ${Y(0.3)}L${x - W * 0.16} ${Y(0.72)}`}
                    className="tooth-line"
                    style={lineStyle("stroke-width:9")}
                  />,
                )
              }
            } else if (grp === "cap" && !["pcic", "pdef", "pmary"].includes(k)) {
              const capFill: Record<string, string> = {
                cmc: "#f59e0b",
                czir: "#fde68a",
                cdis: "#fcd34d",
                cmet: "#a8a29e",
                cprov: "#fbbf24",
                impmc: "#f59e0b",
                impzir: "#fde68a",
                impprov: "#fde68a",
                pmc: "#f59e0b",
                pzir: "#fde68a",
                cendo: "#f59e0b",
              }
              const prov = k.endsWith("prov")
              nodes.push(band(0, 1.15, { fill: capFill[k], fillOpacity: prov ? 0.45 : 0.95 }, `${k}-cap`))
              if (k === "cmc" || k === "impmc" || k === "pmc") {
                nodes.push(band(0, 0.18, { fill: "#9ca3af" }, `${k}-colo`))
              }
              if (k === "cdis") {
                nodes.push(
                  <path
                    key={`${k}-linha`}
                    d={`M${x - W * 0.22} ${Y(0.25)}L${x - W * 0.22} ${Y(0.75)}`}
                    className="tooth-line"
                    style={lineStyle("stroke-width:14")}
                  />,
                )
              }
              nodes.push(
                <path
                  key={`${k}-base`}
                  d={`M${box.x} ${Y(0)}h${box.w}`}
                  className="tooth-line"
                  style={lineStyle(`stroke:#b45309;stroke-width:10${prov ? ";stroke-dasharray:14 10" : ""}`)}
                />,
              )
            }
            if (k === "recim") {
              nodes.push(band(-0.06, 0.1, { fill: "#fef08a", stroke: "#ca8a04", strokeWidth: 6, strokeDasharray: "12 8" }, "recim"))
            }
            return (
              <g key={k} className="tooth-pop">
                {nodes}
              </g>
            )
          })}
        </g>
        {f.has("recim") && !cap && band(0.1, 1.15, { fill: O, fillOpacity: 0.55 }, "recim-crown")}
        {f.has("cendo") && (
          <path
            d={`M${crownX} ${Y(0.3)}L${crownX} ${Y(-0.85)}`}
            className="tooth-line"
            style={lineStyle("stroke:#f59e0b;stroke-width:18")}
          />
        )}
        {imp && (
          <g className="tooth-pop">
            {(() => {
              const len = Math.abs((upper ? box.y : box.y + box.h) - neck) * 0.8
              const nodes: ReactNode[] = [
                <path
                  key="screw"
                  d={`M${cx - 34} ${neck}L${cx - 18} ${neck + toRoot * len}H${cx + 18}L${cx + 34} ${neck}Z`}
                  fill={fix === "zirc" ? "#f8fafc" : "#94a3b8"}
                  stroke={fix === "zirc" ? "#94a3b8" : "#e2e8f0"}
                  strokeWidth={6}
                />,
              ]
              for (let i = 1; i < 6; i++) {
                nodes.push(
                  <path
                    key={`rosca-${i}`}
                    d={`M${cx - 44 + i * 3} ${neck + toRoot * len * (i / 6)}L${cx + 44 - i * 3} ${neck + toRoot * (len * (i / 6) - 10)}`}
                    className="tooth-line"
                    style={lineStyle(`stroke:${fix === "zirc" ? "#94a3b8" : "#e2e8f0"};stroke-width:7`)}
                  />,
                )
              }
              if ((cap && cap.startsWith("pc")) || cap === "pdef") {
                const hh = cap === "pdef" ? 95 : 48
                const ww = cap === "pdef" ? 18 : 32
                nodes.push(
                  <path
                    key="abut"
                    d={`M${cx - 34} ${neck}L${cx - ww} ${neck - toRoot * hh}H${cx + ww}L${cx + 34} ${neck}Z`}
                    fill={I}
                    stroke="#d1fae5"
                    strokeWidth={6}
                  />,
                )
              }
              return nodes
            })()}
          </g>
        )}
      </>
    )
  }

  const extras = (): ReactNode => {
    const nodes: ReactNode[] = []

    const en = has.find((k) => CONDITION_BY_ID[k]?.grp === "endo")
    if (en) {
      const canal = (color: string, width: number, dash?: string) => (
        <path
          d={drawing.canal}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeDasharray={dash}
        />
      )
      const inside: ReactNode[] = []
      if (en === "abert") {
        inside.push(
          <circle key="abert" cx={crownX} cy={crownY} r={34} fill="#1e1033" stroke={U} strokeWidth={14} />,
        )
      } else if (en === "medic") {
        inside.push(<g key="medic">{canal("#facc15", 15, "20 14")}</g>)
      } else if (en === "apico") {
        inside.push(<g key="apico">{canal(U, 9)}</g>)
        tips.forEach((q, idx) => {
          inside.push(
            <circle
              key={`apico-tip-${idx}`}
              cx={q.x}
              cy={q.y + (upper ? 18 : -18)}
              r={23}
              fill={U}
              stroke="#fff"
              strokeWidth={6}
            />,
          )
        })
      } else {
        inside.push(<g key={`endo-${en}`}>{canal(en === "endec" ? "#c4b5fd" : U, 17)}</g>)
        if (en === "retra") {
          inside.push(<g key="retra">{canal("#fff", 5, "14 18")}</g>)
        }
      }
      const tagMap: Record<string, string> = { retra: "R", abert: "1", medic: "2", endec: "D" }
      const tag = tagMap[en]
      nodes.push(
        <g key={`endo-${en}`} className="tooth-fade">
          {inside}
          {tag && (
            <text
              x={box.x + box.w - 6}
              y={upper ? tip.y + 34 : tip.y}
              fill="#c4b5fd"
              fontSize={64}
              fontWeight={700}
              textAnchor="middle"
            >
              {tag}
            </text>
          )}
        </g>,
      )
    }

    const post = f.has("pfib") ? "pfib" : f.has("pfun") ? "pfun" : null
    if (post) {
      const at = (k: number) => neck + ((upper ? box.y + box.h : box.y) - neck) * k
      const fill = post === "pfib" ? "#ede9fe" : "#7c3aed"
      nodes.push(
        <g key={`post-${post}`} className="tooth-pop">
          <path
            d={`M${tips.length > 1 ? crownX + (tips[0].x - crownX) * 0.65 : crownX} ${at(-0.7)}L${crownX} ${at(0.15)}V${at(0.55)}`}
            className="tooth-line"
            style={lineStyle(`stroke:${fill};stroke-width:22`)}
          />
          <path
            d={`M${crownX - 38} ${at(0.3)}H${crownX + 38}L${crownX + 24} ${at(0.75)}H${crownX - 24}Z`}
            fill={fill}
            stroke={U}
            strokeWidth={8}
          />
        </g>,
      )
    }

    if (f.has("apic")) {
      nodes.push(
        <g key="apic" className="tooth-pop">
          {tips.map((q, idx) => {
            const y = q.y + (neck - q.y) * 0.22
            return (
            <g key={idx}>
              <circle cx={q.x} cy={(q.y + y) / 2} r={30} fill={P} fillOpacity={0.4} />
              <path
                d={`M${q.x - 48} ${y}h96`}
                className="tooth-line"
                style={lineStyle("stroke:#a5b4fc;stroke-width:13")}
              />
            </g>
            )
          })}
        </g>,
      )
    }

    if (f.has("cisto")) {
      nodes.push(
        <circle
          key="cisto"
          cx={tip.x}
          cy={tip.y}
          r={66}
          fill={P}
          fillOpacity={0.5}
          stroke="#c7d2fe"
          strokeWidth={9}
          strokeDasharray="18 12"
          className="tooth-pop"
        />,
      )
    }

    const ex = has.find((k) => CONDITION_BY_ID[k]?.grp === "ext")
    if (ex) {
      const w = Math.min(box.w * 0.42, 100)
      nodes.push(
        <g key={`ext-${ex}`}>
          <g className="tooth-pop">
            <path d={drawing.outline} fill={X} fillOpacity={0.25} />
            {(ex === "exost" || ex === "exinc") && (
              <path
                d={`M${box.x - 18} ${neck + root * -0.25}Q${cx} ${neck + root * 0.3} ${box.x + box.w + 18} ${neck + root * -0.25}`}
                className="tooth-line"
                style={lineStyle("stroke:#fde68a;stroke-width:11;stroke-dasharray:22 16")}
              />
            )}
            {ex === "excom" && (
              <path
                d={`M${cx} ${box.y}v${box.h}M${box.x} ${neck}h${box.w}`}
                className="tooth-line"
                style={lineStyle("stroke:#fff;stroke-width:9;stroke-dasharray:16 14")}
              />
            )}
            {ex === "exinc" && (
              <path
                d={`M${box.x - 14} ${neck}q${box.w / 4} -28 ${box.w / 2 + 14} 0t${box.w / 2 + 14} 0`}
                className="tooth-line"
                style={lineStyle("stroke:#f9a8b4;stroke-width:13")}
              />
            )}
          </g>
          <path
            d={`M${cx - w} ${cy - w}L${cx + w} ${cy + w}M${cx + w} ${cy - w}L${cx - w} ${cy + w}`}
            pathLength={1}
            className="tooth-line tooth-draw"
            style={lineStyle(`stroke:${X};stroke-width:24`)}
          />
          {ex === "exter" && (
            <text
              x={cx}
              y={neck + root * 0.5 + 28}
              fill="#fff"
              fontSize={90}
              fontWeight={700}
              textAnchor="middle"
            >
              3º
            </text>
          )}
        </g>,
      )
    }

    if (!f.has("ausente")) {
      const y = Y(0.5)
      if (f.has("retfix")) {
        nodes.push(
          <g key="retfix" className="tooth-pop">
            <path
              d={`M${box.x - 30} ${Y(0.38)}H${box.x + box.w + 30}`}
              className="tooth-line"
              style={lineStyle("stroke:#14b8a6;stroke-width:14")}
            />
            <circle cx={crownX} cy={Y(0.38)} r={19} fill="#14b8a6" stroke="#fff" strokeWidth={6} />
          </g>,
        )
      }
      if (f.has("attach")) {
        nodes.push(
          <g key="attach" className="tooth-pop">
            <rect
              x={crownX - 15}
              y={Y(f.has("brind") || f.has("cimbr") ? 0.82 : 0.55) - 30}
              width={30}
              height={60}
              rx={15}
              fill="#ec4899"
              stroke="#fff"
              strokeWidth={7}
            />
          </g>,
        )
      }
      for (const k of ["cimbr", "brind"]) {
        if (!f.has(k)) continue
        nodes.push(
          <g key={k} className="tooth-pop">
            {k === "cimbr" && (
              <rect
                x={crownX - 44}
                y={y - 44}
                width={88}
                height={88}
                rx={20}
                fill="#fde68a"
                fillOpacity={0.6}
                stroke="#f59e0b"
                strokeWidth={6}
                strokeDasharray="14 10"
              />
            )}
            <rect x={crownX - 30} y={y - 30} width={60} height={60} rx={10} fill={P} stroke="#fff" strokeWidth={7} />
            <path
              d={`M${crownX - 46} ${y}h92M${crownX} ${y - 30}v60`}
              className="tooth-line"
              style={lineStyle("stroke-width:8")}
            />
          </g>,
        )
      }
    }

    if (!f.has("ausente")) {
      const x = crownX
      const y = crownY
      const w = geo.crown.w
      if (f.has("coped")) {
        nodes.push(
          <g key="coped" clipPath={`url(#${uid})`} className="tooth-pop">
            {band(0, 1.15, { fill: "#cbd5e1", fillOpacity: 0.92 }, "coped-a")}
            {band(0, 0.16, { fill: "#f59e0b" }, "coped-b")}
          </g>,
        )
      }
      for (const k of ["pulpot", "pulpec"]) {
        if (!f.has(k)) continue
        nodes.push(
          <g key={k} className="tooth-pop">
            {k === "pulpec" ? (
              <path
                d={drawing.canal}
                fill={U}
                stroke={U}
                strokeWidth={16}
                strokeLinejoin="round"
              />
            ) : (
              <circle cx={x} cy={Y(0.3)} r={34} fill={U} stroke="#fff" strokeWidth={7} />
            )}
          </g>,
        )
      }
      if (f.has("obdec")) {
        nodes.push(
          <g key="obdec" clipPath={`url(#${uid})`} className="tooth-pop">
            <rect
              x={x - w * 0.19}
              y={y - w * 0.19}
              width={w * 0.38}
              height={w * 0.38}
              rx={18}
              fill={B}
              stroke="#fff"
              strokeWidth={6}
            />
          </g>,
        )
      }
      for (const [k, dy, dash] of [
        ["selped", 0.82, ""],
        ["selfos", 0.92, "14 9"],
      ] as const) {
        if (!f.has(k)) continue
        nodes.push(
          <g key={k} className="tooth-pop">
            <path
              d={`M${x - w * 0.3} ${Y(dy)}q${w * 0.15} -30 ${w * 0.3} 0t${w * 0.3} 0`}
              className="tooth-line"
              style={lineStyle(`stroke:${C};stroke-width:22;stroke-dasharray:${dash || "none"}`)}
            />
          </g>,
        )
      }
      if (f.has("ferpos")) {
        nodes.push(
          <g key="ferpos" className="tooth-pop">
            <path
              d={`M${box.x - 30} ${Y(0.2)}H${box.x + box.w + 30}`}
              className="tooth-line"
              style={lineStyle("stroke:#60a5fa;stroke-width:24;stroke-dasharray:30 14")}
            />
          </g>,
        )
      }
      if (f.has("exdec")) {
        const r = Math.min(w * 0.4, 95)
        const cyBox = box.y + box.h / 2
        nodes.push(
          <g key="exdec" className="tooth-pop">
            <path d={drawing.outline} fill={X} fillOpacity={0.25} />
            <path
              d={`M${x - r} ${cyBox - r}L${x + r} ${cyBox + r}M${x + r} ${cyBox - r}L${x - r} ${cyBox + r}`}
              className="tooth-line"
              style={lineStyle(`stroke:${X};stroke-width:24`)}
            />
          </g>,
        )
      }
    }

    const crossLine = (k: number, style: string, key: string) => (
      <path
        key={key}
        d={`M${box.x - 40} ${Y(k)}H${box.x + box.w + 40}`}
        className="tooth-line"
        style={lineStyle(style)}
      />
    )
    if (f.has("pmc") || f.has("pzir")) {
      nodes.push(crossLine(0.45, `stroke:${f.has("pzir") ? "#fde68a" : O};stroke-width:28`, "ponte"))
    }
    if (f.has("pmary")) {
      nodes.push(crossLine(0.4, "stroke:#a8a29e;stroke-width:16", "mary-a"))
      nodes.push(crossLine(0.62, "stroke:#a8a29e;stroke-width:16", "mary-b"))
    }
    if (f.has("fperio")) {
      nodes.push(crossLine(0.45, "stroke:#60a5fa;stroke-width:13", "fperio"))
      nodes.push(
        <circle key="fperio-dot" cx={cx} cy={Y(0.45)} r={18} fill={B} stroke="#fff" strokeWidth={5} />,
      )
    }
    if (f.has("fdesc")) {
      nodes.push(
        <rect
          key="fdesc"
          x={box.x - 14}
          y={Math.min(Y(0.55), Y(1.2))}
          width={box.w + 28}
          height={Math.abs(Y(1.2) - Y(0.55))}
          rx={30}
          fill="#60a5fa"
          fillOpacity={0.4}
          stroke="#93c5fd"
          strokeWidth={7}
          className="tooth-fade"
        />,
      )
    }

    return nodes
  }

  const deslocOutline = f.has("desloc") ? (
    <path
      d={drawing.outline}
      className="tooth-line tooth-fade"
      style={lineStyle("stroke:#f59e0b;stroke-width:5;stroke-dasharray:14 14;opacity:.6")}
    />
  ) : null

  const hidden = f.has("naoerup")

  // ---------- conteúdo principal ----------
  const body: ReactNode[] = []

  if (imp || (f.has("ausente") && has.some(isBridgeCondition))) {
    const half = `${uid}k`
    body.push(
      <g key="implant-body">
        {cap && !["pcic", "pdef"].includes(cap) ? (
          <>
            <g clipPath={`url(#${half})`}>
              <path d={drawing.outline} fill={f.has("pmary") ? "#e5e7eb" : "none"} />
              {restore()}
              <path d={drawing.outline} className="tooth-line" strokeWidth={8.5} />
            </g>
          </>
        ) : (
          restore()
        )}
      </g>,
    )
  } else if (f.has("ausente")) {
    const r = Math.min(box.w * 0.38, 95)
    body.push(
      <g key="ausente-body">
        <path
          d={drawing.outline}
          className="tooth-line tooth-fade"
          style={lineStyle("stroke:#8b96a3;stroke-width:6;stroke-dasharray:16 16")}
        />
        <path
          d={`M${cx - r} ${cy - r}L${cx + r} ${cy + r}M${cx + r} ${cy - r}L${cx - r} ${cy + r}`}
          pathLength={1}
          className="tooth-line tooth-draw"
          style={lineStyle("stroke:#aab4bf;stroke-width:14")}
        />
      </g>,
    )
  } else {
    const posX = (k: string) =>
      crownX + ({ carie: -0.14, incip: 0.18, pigm: 0.05, fratura: 0 }[k] ?? 0) * crownW
    const posY = (k: string) =>
      crownY + ({ carie: 0, incip: -0.12, pigm: 0.18, fratura: 0 }[k] ?? 0) * geo.crown.h

    const inside: ReactNode[] = []
    if (f.has("pulpite")) {
      inside.push(
        <g key="pulpite" className="tooth-pulse">
          <path
            d={drawing.canal}
            fill="#ef4444"
            stroke="#ef4444"
            strokeWidth={12}
            strokeLinejoin="round"
            className="tooth-fade"
          />
        </g>,
      )
    }
    if (f.has("pigm")) {
      const px = posX("pigm")
      const py = posY("pigm")
      inside.push(
        <g key="pigm" className="tooth-pop" fill="#c2813a">
          {[
            [0, 0, 26, 0.8],
            [30, 14, 13, 0.7],
            [-27, 18, 10, 0.65],
            [12, -31, 8, 0.6],
            [-24, -17, 15, 0.5],
          ].map(([dx, dy, rr, op], i) => (
            <circle key={i} cx={px + dx} cy={py + dy} r={rr} opacity={op} />
          ))}
        </g>,
      )
    }
    if (f.has("incip")) {
      const px = posX("incip")
      const py = posY("incip")
      inside.push(
        <g key="incip" className="tooth-pop">
          <circle cx={px} cy={py} r={36} fill="#f97316" opacity={0.3} />
          <circle cx={px} cy={py} r={17} fill="#fb923c" opacity={0.9} />
        </g>,
      )
    }
    if (f.has("carie")) {
      const px = posX("carie")
      const py = posY("carie")
      inside.push(
        <g key="carie" className="tooth-pop">
          <path
            transform={`translate(${px} ${py})`}
            d="M-38-8C-35-36-6-30 8-40C34-42 30-12 45 2C50 30 20 28 8 42C-16 48-18 24-36 22C-52 14-42 4-38-8Z"
            fill="#dc2626"
            stroke="#7f1d1d"
            strokeWidth={8}
          />
          <circle cx={px + 2} cy={py} r={14} fill="#450a0a" />
        </g>,
      )
    }

    const outlineStyle = hidden
      ? "stroke:#8b96a3;stroke-width:8.5;stroke-dasharray:16 14"
      : "stroke-width:8.5"
    const cervicalStyle = hidden
      ? "stroke:#8b96a3;stroke-width:5.5;stroke-dasharray:16 14"
      : "stroke-width:5.5"

    const canalColor = f.has("pulpite") ? "#fecaca" : hidden ? "#8b96a3" : undefined

    body.push(
      <g key="normal-body">
        <g clipPath={`url(#${uid})`}>{inside}</g>
        {restore()}
        <path d={drawing.outline} className="tooth-line" style={lineStyle(outlineStyle)} />
        <path d={drawing.cervical} className="tooth-line" style={lineStyle(cervicalStyle)} />
        {mostrarCanal ? (
          <path
            d={drawing.canal}
            className="tooth-line"
            style={lineStyle(`stroke-width:4.5${canalColor ? `;stroke:${canalColor}` : ""}`)}
          />
        ) : (
          drawing.detail && (
            <path d={drawing.detail} className="tooth-line" style={lineStyle("stroke-width:4")} />
          )
        )}

        {f.has("fratura") && (() => {
          const px = posX("fratura")
          const py = posY("fratura")
          const hw = box.w / 2 + 20
          const d = `M${cx - hw} ${py - 38}L${px - 50} ${py - 8}L${px - 18} ${py - 30}L${px + 8} ${py + 20}L${px + 44} ${py + 2}L${cx + hw} ${py + 38}`
          return (
            <g clipPath={`url(#${uid})`}>
              <path
                d={d}
                pathLength={1}
                className="tooth-line tooth-draw"
                style={lineStyle("stroke:#ec4899;stroke-width:17;stroke-linejoin:miter")}
              />
            </g>
          )
        })()}

        {(() => {
          const size = f.has("p4")
            ? ["p4", 62]
            : f.has("p2")
              ? ["p2", 42]
              : f.has("p1")
                ? ["p1", 24]
                : null
          if (!size) return null
          const rr = size[1] as number
          return (
            <g key={size[0] as string} className="tooth-pop">
              <circle cx={tip.x} cy={tip.y} r={rr} fill="#ef4444" opacity={0.62} />
              <circle cx={tip.x} cy={tip.y} r={rr} fill="none" stroke="#f87171" strokeWidth={7} />
            </g>
          )
        })()}

        {hidden && (() => {
          const y = neck - toRoot * 6
          const x = box.x - 12
          const w = box.w + 24
          return (
            <path
              d={`M${x} ${y}q${w / 4} ${-toRoot * 22} ${w / 2} 0t${w / 2} 0`}
              className="tooth-line tooth-fade"
              style={lineStyle("stroke:#f9a8b4;stroke-width:12")}
            />
          )
        })()}

      </g>,
    )
  }

  const arrows: ReactNode[] = []
  if (!imp && !(f.has("ausente") && has.some(isBridgeCondition)) && !f.has("ausente")) {
    const ay = upper ? box.y + box.h + 4 : box.y - 4
    const v = upper ? 1 : -1
    if (f.has("rodado")) {
      arrows.push(
        <path
          key="rodado"
          d={`M${cx - 62} ${ay - v * 6}Q${cx} ${ay + v * 42} ${cx + 62} ${ay - v * 6}M${cx + 62} ${ay - v * 6}l-36 ${v * 4}M${cx + 62} ${ay - v * 6}l-4 ${v * 36}`}
          pathLength={1}
          className="tooth-line tooth-draw"
          style={lineStyle("stroke:#a78bfa;stroke-width:11")}
        />,
      )
    }
    if (f.has("desloc")) {
      arrows.push(
        <path
          key="desloc-arrow"
          d={`M${cx - 55} ${cy}H${cx + 75}m-28-28l28 28-28 28`}
          pathLength={1}
          className="tooth-line tooth-draw"
          style={lineStyle("stroke:#fbbf24;stroke-width:11")}
        />,
      )
    }
  }

  return (
    <svg
      width={wSvg}
      height={hSvg}
      viewBox={viewBox}
      className="overflow-visible transition-all duration-300"
    >
      <defs>
        <clipPath id={uid}>
          <path d={drawing.outline} />
        </clipPath>
        <clipPath id={`${uid}k`}>
          {band(0, 1.2, {})}
        </clipPath>
      </defs>
      {deslocOutline}
      <g style={bodyStyle}>{body}</g>
      {extras()}
      {arrows}
    </svg>
  )
}, (a, b) =>
  a.uid === b.uid &&
  a.cacheKey === b.cacheKey &&
  a.drawing === b.drawing &&
  a.mostrarCanal === b.mostrarCanal &&
  a.size === b.size &&
  a.items.join(",") === b.items.join(",")
)
