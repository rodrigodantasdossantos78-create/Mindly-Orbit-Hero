/**
 * Catálogo de condições do odontograma, extraído do HTML de referência
 * ("Odontograma interativo"): mesmas opções, cores, ícones e regras.
 */

export type ConditionTab =
  | "diag"
  | "rest"
  | "cir"
  | "endo"
  | "orto"
  | "ped"
  | "prev"
  | "perio"

export type ConditionDef = {
  id: string
  label: string
  color: string
  dot?: boolean
  /** grupo usado nas regras de exclusão e no desenho (fill, cap, endo, ext...) */
  grp?: string
  /** chave do ícone no mapa de ícones */
  iconKey?: string
  tab: ConditionTab
}

export const CONDITION_TABS: Array<{ id: ConditionTab; label: string }> = [
  { id: "diag",  label: "Diagnóstico" },
  { id: "rest",  label: "Restauração" },
  { id: "cir",   label: "Cirurgia" },
  { id: "endo",  label: "Endodontia" },
  { id: "orto",  label: "Ortodontia" },
  { id: "ped",   label: "Odontopediatria" },
  { id: "prev",  label: "Prevenção" },
  { id: "perio", label: "Periodontia" },
]

const B = "#3b82f6"
const G = "#6b7280"
const V = "#22c55e"
const R = "#ec4899"
const O = "#f59e0b"
const I = "#10b981"
const X = "#dc2626"
const P = "#6366f1"
const U = "#8b5cf6"
const C = "#06b6d4"

// [id, nome, cor, marcador, grupo, ícone]
type Row = [string, string, string, number?, string?, string?]

const DIAG: Row[] = [
  ["pulpite", "Pulpite", "#ef4444"],
  ["carie", "Cárie", "#ef4444", 1],
  ["incip", "Cárie incipiente", "#f97316", 1],
  ["pigm", "Pigmentação", "#a16207", 1],
  ["fratura", "Fratura", "#be185d"],
  ["ausente", "Ausente", "#6b7280"],
  ["p1", "Periapical <2 mm", "#ef4444"],
  ["p2", "Periapical 2-4 mm", "#dc2626"],
  ["p4", "Periapical >4 mm", "#b91c1c"],
  ["rodado", "Rodado", "#8b5cf6"],
  ["desloc", "Deslocado", "#f59e0b"],
  ["naoerup", "Não erupcionado", "#6b7280"],
]

const REST: Row[] = [
  ["obcomp", "Obturação em resina", B, 1, "fill", "fill"],
  ["obamal", "Obturação em amálgama", G, 1, "fill", "fill"],
  ["obtemp", "Obturação provisória", V, 1, "fill", "fill"],
  ["incomp", "Inlay de resina", B, 1, "onlay", "inlay"],
  ["incer", "Inlay cerâmico", B, 1, "onlay", "inlay"],
  ["ovcomp", "Overlay de resina", B, 0, "onlay", "overlay"],
  ["ovcer", "Overlay cerâmico", B, 0, "onlay", "overlay"],
  ["facomp", "Faceta de resina", R, 1, "face", "face"],
  ["faporc", "Faceta de porcelana", R, 1, "face", "face"],
  ["fazir", "Faceta de zircônia", R, 1, "face", "face"],
  ["cmc", "Coroa metalocerâmica", O, 0, "cap", "crown"],
  ["czir", "Coroa de zircônia", O, 0, "cap", "crown"],
  ["cdis", "Coroa de dissilicato de lítio", O, 0, "cap", "crown"],
  ["cmet", "Coroa metálica", O, 0, "cap", "crown"],
  ["cprov", "Coroa provisória", O, 0, "cap", "crown"],
  ["impmc", "Coroa sobre implante metalocerâmica", O, 0, "cap", "implant"],
  ["impzir", "Coroa sobre implante de zircônia", O, 0, "cap", "implant"],
  ["impprov", "Coroa provisória sobre implante", O, 0, "cap", "implant"],
  ["pmc", "Ponte metalocerâmica", O, 0, "cap", "bridge"],
  ["pzir", "Ponte de zircônia", O, 0, "cap", "bridge"],
  ["pmary", "Ponte Maryland", O, 0, "cap", "mary"],
  ["fdesc", "Placa de descarga", B, 0, "placa", "guard"],
  ["fperio", "Contenção periodontal", B, 0, "cont", "splint"],
  ["recon", "Reconstrução ampla em resina", B, 1, "fill", "fill"],
  ["repar", "Reparo de obturação", B, 1, "rep", "fill"],
  ["recim", "Recimentação de coroa", O, 0, "rec", "crown"],
  ["cendo", "Coroa sobre dente com canal", O, 0, "cap", "crown"],
  ["pcic", "Pilar de cicatrização", I, 0, "cap", "abut"],
  ["pdef", "Pilar definitivo", I, 0, "cap", "abut"],
]

const CIR: Row[] = [
  ["exsim", "Extração simples", X, 0, "ext", "ext"],
  ["excom", "Extração complexa", X, 0, "ext", "ext"],
  ["exter", "Extração de terceiro molar", X, 0, "ext", "ext"],
  ["exost", "Extração cirúrgica com osteotomia", X, 0, "ext", "ext"],
  ["titan", "Implante de titânio", I, 0, "fix", "abut"],
  ["zirc", "Implante de zircônia", I, 0, "fix", "abut"],
  ["apic", "Apicectomia", P, 0, "apex", "apex"],
  ["cisto", "Exérese de cisto", P, 0, "apex", "apex"],
  ["exinc", "Extração de dente incluso", X, 0, "ext", "ext"],
]

const ENDO: Row[] = [
  ["enuni", "Endodontia unirradicular", U, 0, "endo", "endo"],
  ["enbi", "Endodontia birradicular", U, 0, "endo", "endo"],
  ["enmol", "Endodontia de molar", U, 0, "endo", "endo"],
  ["retra", "Retratamento endodôntico", U, 0, "endo", "endo"],
  ["pfib", "Pino de fibra", U, 0, "post", "post"],
  ["pfun", "Pino fundido (metálico)", U, 0, "post", "post"],
  ["abert", "Abertura coronária de urgência", U, 0, "endo", "endo"],
  ["medic", "Troca de medicação intracanal", U, 0, "endo", "endo"],
  ["apico", "Apicificação", U, 0, "endo", "endo"],
  ["endec", "Endodontia em dente decíduo", U, 0, "endo", "endo"],
]

const ORTO: Row[] = [
  ["brind", "Braquete individual (reposição)", P, 0, "orto", "brk"],
  ["retfix", "Contenção fixa ortodôntica", "#14b8a6", 0, "cont", "ret"],
  ["attach", "Attaches de Invisalign", "#ec4899", 0, "orto", "att"],
  ["cimbr", "Cimentação de braquete", P, 0, "orto", "cim"],
]

const PED: Row[] = [
  ["selped", "Selante pediátrico", C, 1, "ped", "seal"],
  ["pulpot", "Pulpotomia", U, 0, "ped", "pot"],
  ["coped", "Coroa pré-formada pediátrica", O, 0, "ped", "crp"],
  ["exdec", "Extração de dente decíduo", X, 0, "ped", "exd"],
  ["obdec", "Obturação em dentição decídua", B, 1, "ped", "obd"],
  ["pulpec", "Pulpectomia pediátrica", U, 0, "ped", "pec"],
]

const PREV: Row[] = [["selfos", "Selante de fóssulas e fissuras", C, 1, "ped", "seal"]]
const PERIO: Row[] = [["ferpos", "Contenção pós-raspagem (RAR)", B, 0, "cont", "spl"]]

function toDefs(rows: Row[], tab: ConditionTab): ConditionDef[] {
  return rows.map(([id, label, color, marker, grp, iconKey]) => ({
    id,
    label,
    color,
    dot: marker === 1,
    grp,
    iconKey,
    tab,
  }))
}

export const ALL_CONDITIONS: ConditionDef[] = [
  ...toDefs(DIAG, "diag"),
  ...toDefs(REST, "rest"),
  ...toDefs(CIR, "cir"),
  ...toDefs(ENDO, "endo"),
  ...toDefs(ORTO, "orto"),
  ...toDefs(PED, "ped"),
  ...toDefs(PREV, "prev"),
  ...toDefs(PERIO, "perio"),
]

export const CONDITION_BY_ID: Record<string, ConditionDef> = Object.fromEntries(
  ALL_CONDITIONS.map((c) => [c.id, c]),
)

export const CONDITIONS_BY_TAB: Record<ConditionTab, ConditionDef[]> = Object.fromEntries(
  CONDITION_TABS.map(({ id }) => [id, ALL_CONDITIONS.filter((c) => c.tab === id)]),
) as Record<ConditionTab, ConditionDef[]>

export const PLACE_CONDITIONS = ["carie", "incip", "pigm", "fratura"]

export function isImplantCondition(k: string): boolean {
  return /^(imp|pcic|pdef)/.test(k)
}

export function isBridgeCondition(k: string): boolean {
  return ["pmc", "pzir", "pmary"].includes(k)
}

/** Mapeia os status antigos para as novas condições. */
export const LEGACY_STATUS_ITEMS: Record<string, string[]> = {
  saudavel: [],
  cariado: ["carie"],
  restaurado: ["obcomp"],
  exodontia: ["exsim"],
  ausente: ["ausente"],
  implante: ["titan"],
  coroa: ["cmc"],
  endodontia: ["enuni"],
  fraturado: ["fratura"],
  mobilidade: ["desloc"],
}

/**
 * Regras de exclusão do HTML de referência ao marcar uma condição.
 */
export function toggleCondition(current: string[], id: string): string[] {
  const f = new Set(current)
  const def = CONDITION_BY_ID[id]
  const grp = def?.grp
  const on = !f.has(id)

  if (!on) {
    f.delete(id)
    return [...f]
  }

  if (id === "ausente") f.clear()
  else if (!isBridgeCondition(id)) f.delete("ausente")

  if (["p1", "p2", "p4"].includes(id)) {
    ;["p1", "p2", "p4"].forEach((k) => f.delete(k))
  }

  if (grp === "endo" || grp === "post") {
    ;[...f].forEach((k) => {
      const g = CONDITION_BY_ID[k]?.grp
      if (g === grp || g === "ext" || g === "fix" || isImplantCondition(k)) f.delete(k)
    })
  }

  if (grp === "ext" || grp === "fix" || isImplantCondition(id)) {
    ;[...f].forEach((k) => {
      const g = CONDITION_BY_ID[k]?.grp
      if (g === "endo" || g === "post") f.delete(k)
    })
  }

  if (grp === "ext") {
    ;[...f].forEach((k) => {
      const g = CONDITION_BY_ID[k]?.grp
      if (g === "ext" || g === "fix") f.delete(k)
    })
  }

  if (grp === "fix") {
    ;[...f].forEach((k) => {
      const g = CONDITION_BY_ID[k]?.grp
      if (
        (g && ["ext", "fix", "apex", "fill", "onlay", "face", "rep"].includes(g)) ||
        (g === "cap" && !isImplantCondition(k)) ||
        PLACE_CONDITIONS.includes(k) ||
        k === "pulpite"
      ) {
        f.delete(k)
      }
    })
  }

  if (grp === "cap" && !isImplantCondition(id)) {
    ;["titan", "zirc"].forEach((k) => f.delete(k))
  }

  if (grp) {
    const sai =
      grp === "cap"
        ? ["cap", "fill", "onlay", "face", "rep"]
        : ["fill", "onlay", "face"].includes(grp)
          ? [grp, "cap"]
          : []
    ;[...f].forEach((k) => {
      const g = CONDITION_BY_ID[k]?.grp
      if (g && sai.includes(g)) f.delete(k)
    })
    if (isImplantCondition(id)) {
      ;["pulpite", "carie", "incip", "pigm", "fratura", "recim"].forEach((k) => f.delete(k))
    }
  }

  const par = id === "pulpot" ? "pulpec" : id === "pulpec" ? "pulpot" : null
  if (par) f.delete(par)

  f.add(id)
  return [...f]
}

/** Restrições do HTML: endodontia de molar só em molares; extração de 3º molar só no 8. */
export function conditionBlockedMessage(id: string, tooth: number): string | null {
  if (id === "enmol" && tooth % 10 < 6) {
    return "Endodontia de molar vale só para os molares."
  }
  if (id === "exter" && tooth % 10 !== 8) {
    return "Essa extração vale só para os terceiros molares (18, 28, 38 e 48)."
  }
  return null
}

/** Status antigo derivado das condições, para resumo/legenda/histórico. */
export function deriveLegacyStatus(items: string[]): string {
  if (!items.length) return "saudavel"
  const f = new Set(items)
  if (f.has("ausente")) return "ausente"
  if (
    items.some((k) => CONDITION_BY_ID[k]?.grp === "ext") ||
    f.has("exdec")
  ) {
    return "exodontia"
  }
  if (f.has("carie") || f.has("incip")) return "cariado"
  if (
    items.some((k) => {
      const g = CONDITION_BY_ID[k]?.grp
      return g && ["fill", "onlay", "face", "cap", "rep", "rec"].includes(g)
    })
  ) {
    if (items.some((k) => isImplantCondition(k))) return "implante"
    if (items.some((k) => ["cmc", "czir", "cdis", "cmet", "cprov", "cendo", "pmc", "pzir", "pmary"].includes(k))) {
      return "coroa"
    }
    return "restaurado"
  }
  if (f.has("titan") || f.has("zirc")) return "implante"
  if (items.some((k) => CONDITION_BY_ID[k]?.grp === "endo" || CONDITION_BY_ID[k]?.grp === "post" || k === "pulpite" || k === "pulpot" || k === "pulpec")) {
    return "endodontia"
  }
  if (f.has("fratura")) return "fraturado"
  if (f.has("desloc") || f.has("rodado")) return "mobilidade"
  return "saudavel"
}

/**
 * Ilustração 48x48 de cada condição do modal do dente.
 * Um desenho próprio por botão (inclusive variantes de material),
 * todos na mesma linguagem: dente de contorno arredondado, detalhe
 * preenchido na cor da condição e traço consistente. Só visual —
 * ids, regras e salvamento não dependem disto.
 */
export function conditionIconSvg(id: string, c: string): string {
  const TOOTH =
    "M14.5 6.5h19c2.8 0 4.5 1.8 4.5 4.6v10.2c0 2.5-.9 4.4-2.4 6.1l-1.7 12.4c-.3 2.2-3.2 2.5-4 .4L27 32h-6l-2.9 8.2c-.8 2.1-3.7 1.8-4-.4l-1.7-12.4C10.9 25.7 10 23.8 10 21.3V11.1c0-2.8 1.7-4.6 4.5-4.6Z"
  const BABY =
    "M16 9h16c2.4 0 4 1.6 4 4v7.5c0 2.1-.8 3.7-2 5.1l-1.4 10c-.3 1.9-2.8 2.1-3.5.3L26.8 29h-5.6l-2.3 6.9c-.7 1.8-3.2 1.6-3.5-.3l-1.4-10c-1.2-1.4-2-3-2-5.1V13c0-2.4 1.6-4 4-4Z"
  const fissure = `<path d="M16 13.5c2.6 1.8 5.2 1.8 8 0s5.4-1.8 8 0" opacity=".35"/>`
  const tooth = (extra = "", opacity = 0.07, dash = "") =>
    `<path d="${TOOTH}" fill="${c}" fill-opacity="${opacity}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>${fissure}${extra}`
  const baby = (extra = "", opacity = 0.07) =>
    `<path d="${BABY}" fill="${c}" fill-opacity="${opacity}"/><path d="M17.5 15c2.2 1.5 4.3 1.5 6.5 0s4.3-1.5 6.5 0" opacity=".35"/>${extra}`
  const sparkle = (x: number, y: number, s = 3.2) =>
    `<path d="M${x} ${y - s}l1.1 ${s - 1.1}L${x + s} ${y}l-${s - 1.1} 1.1L${x} ${y + s}l-1.1-${s - 1.1}L${x - s} ${y}l${s - 1.1}-1.1Z" fill="${c}" stroke="none"/>`
  const shine = `<path d="M17 10.5c-1.8 2-2.7 4.6-2.8 7.6" opacity=".55"/>`
  const cross = (y = 30) =>
    `<path d="M13 ${y}l22 13M35 ${y}L13 ${y + 13}" stroke-width="3"/>`
  const screw = (top = "") =>
    `${top}<path d="M18 24h12l-1.6 17.2c-.2 2-6.6 2-6.8 0Z" fill="${c}" fill-opacity=".16"/><path d="M17.4 28.5h13.2M18 33h12M18.7 37.5h10.6"/>`
  const crownCap = (extra = "", opacity = 0.3, dash = "") =>
    `<path d="M11.5 9.5c0-1.7 1.3-3 3-3h19c1.7 0 3 1.3 3 3v11c0 2.4-1.9 4-4.3 4H15.8c-2.4 0-4.3-1.6-4.3-4Z" fill="${c}" fill-opacity="${opacity}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>${extra}`
  const crowned = (extra = "", opacity = 0.3, dash = "") =>
    tooth(crownCap(extra, opacity, dash), 0.04)
  const implantCrown = (extra = "", opacity = 0.3, dash = "") =>
    screw(
      `<path d="M13 7c0-1.7 1.3-3 3-3h16c1.7 0 3 1.3 3 3v10c0 2.4-1.9 4-4.3 4H17.3C14.9 21 13 19.4 13 17Z" fill="${c}" fill-opacity="${opacity}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>${extra}<path d="M20.5 21h7l1 3h-9Z" fill="${c}" fill-opacity=".35"/>`,
    )
  const bridge = (extra = "") =>
    `<path d="M3 12c0-2 1.4-3.5 3.4-3.5h5.2c2 0 3.4 1.5 3.4 3.5v9c0 2-1.4 3.5-3.4 3.5H6.4C4.4 24.5 3 23 3 21Z" fill="${c}" fill-opacity=".14"/><path d="M18 12c0-2 1.4-3.5 3.4-3.5h5.2c2 0 3.4 1.5 3.4 3.5v9c0 2-1.4 3.5-3.4 3.5h-5.2C19.4 24.5 18 23 18 21Z" fill="${c}" fill-opacity=".3"/><path d="M33 12c0-2 1.4-3.5 3.4-3.5h5.2c2 0 3.4 1.5 3.4 3.5v9c0 2-1.4 3.5-3.4 3.5h-5.2C34.4 24.5 33 23 33 21Z" fill="${c}" fill-opacity=".14"/><path d="M8 24.5v11M12 24.5v11M36 24.5v11M40 24.5v11M14 16h5M29 16h5"/>${extra}`
  const canal = (paths: string, extra = "") =>
    tooth(`<path d="M18 13c1.8 2.4 4 3.6 6 3.6s4.2-1.2 6-3.6" fill="${c}" fill-opacity=".25"/>${paths}${extra}`)
  const splintRow = (extra = "") => {
    const t = (x: number) =>
      `<path d="M${x} 11c0-1.8 1.3-3 3-3h4c1.7 0 3 1.2 3 3v8.5c0 1.7-.7 3-1.8 4.2l-1.2 10.5c-.2 1.7-2.6 1.9-3.1.2L${x + 5} 27.5l-1.9 6.9c-.5 1.7-2.9 1.5-3.1-.2L${x + 1.8} 23.7C${x + .7} 22.5 ${x} 21.2 ${x} 19.5Z" fill="${c}" fill-opacity=".08"/>`
    return `${t(4)}${t(19)}${t(34)}${extra}`
  }

  const map: Record<string, string> = {
    // Diagnóstico
    pulpite: tooth(
      `<path d="M24 11c2.8 3.4 4.2 6 4.2 8.8a4.2 4.2 0 1 1-8.4 0C19.8 17 21.2 14.4 24 11Z" fill="${c}"/><path d="M24 24v13" stroke-width="2.6"/><path d="M12 8l-3-3M36 8l3-3M24 4V1.5"/>`,
    ),
    carie: tooth(
      `<path d="M17 10.5c3.4-1.6 7.4.4 8 3.8.5 3-1.8 5.7-4.9 6-3.4.3-6-2.4-5.7-5.7.2-1.8 1.1-3.3 2.6-4.1Z" fill="${c}"/><circle cx="30" cy="19" r="2.6" fill="${c}"/><circle cx="19" cy="21.5" r="1.6" fill="${c}"/>`,
    ),
    incip: tooth(
      `<circle cx="24" cy="15" r="6.5" stroke-dasharray="3 2.6"/><circle cx="24" cy="15" r="2.4" fill="${c}"/>`,
    ),
    pigm: tooth(
      `<circle cx="19" cy="14.5" r="3.6" fill="${c}" fill-opacity=".7" stroke="none"/><circle cx="28" cy="18.5" r="2.8" fill="${c}" fill-opacity=".6" stroke="none"/><circle cx="24" cy="11" r="2" fill="${c}" fill-opacity=".8" stroke="none"/><circle cx="31" cy="12" r="1.6" fill="${c}" fill-opacity=".65" stroke="none"/>`,
    ),
    fratura: tooth(
      `<path d="M29 6.5l-6 8 6.5 4.5-5.5 8" stroke-width="2.8"/><path d="M29 6.5l4.5 1-1 5.5" fill="${c}" fill-opacity=".3"/>`,
    ),
    ausente: `<path d="${TOOTH}" fill="none" stroke-dasharray="4 3.4" opacity=".75"/><path d="M16 15l16 16M32 15L16 31" stroke-width="2.8"/>`,
    p1: tooth(`<circle cx="24" cy="39" r="3" fill="${c}"/><circle cx="24" cy="39" r="5.4" opacity=".45"/>`),
    p2: tooth(`<circle cx="24" cy="38.5" r="4.6" fill="${c}"/><circle cx="24" cy="38.5" r="7" opacity=".45"/>`),
    p4: tooth(`<circle cx="24" cy="37.5" r="6.4" fill="${c}"/><circle cx="24" cy="37.5" r="8.8" opacity=".45"/>`),
    rodado: `<g transform="rotate(16 24 25)">${tooth()}</g><path d="M38 8.5a17 17 0 0 1 5.5 8.5M44 11.5l-.4 6-5.6-2.2"/>`,
    desloc: `<g transform="translate(3 0)">${tooth()}</g><path d="M2.5 24h8M6.5 19.5L2.5 24l4 4.5M45.5 24h-5M42.5 19.5l3 4.5-3 4.5"/>`,
    naoerup: `<path d="M5 13c6-2.6 12-2.6 19 0s13 2.6 19 0" stroke-width="2.6"/><path d="M13 21h22c2.6 0 4.4 1.8 4.4 4.4v5.4l-3.6 10c-.8 2.1-3.7 1.9-4.3-.3L29.2 33h-10.4l-2.3 7.5c-.6 2.2-3.5 2.4-4.3.3l-3.6-10v-5.4C8.6 22.8 10.4 21 13 21Z" fill="${c}" fill-opacity=".1" stroke-dasharray="4 3"/><path d="M24 18.5V9M19.5 13.5L24 9l4.5 4.5"/>`,

    // Restauração
    obcomp: tooth(`<path d="M16.5 9.5h15c1.4 0 2.5 1.1 2.5 2.5v4c0 2.8-2.2 5-5 5H19c-2.8 0-5-2.2-5-5v-4c0-1.4 1.1-2.5 2.5-2.5Z" fill="${c}" fill-opacity=".55"/>`),
    obamal: tooth(`<path d="M16.5 9.5h15c1.4 0 2.5 1.1 2.5 2.5v4c0 2.8-2.2 5-5 5H19c-2.8 0-5-2.2-5-5v-4c0-1.4 1.1-2.5 2.5-2.5Z" fill="${c}" fill-opacity=".5"/><path d="M17 18l4-6M22 20l5-8M28 20l4-6" opacity=".7"/>`),
    obtemp: tooth(`<path d="M16.5 9.5h15c1.4 0 2.5 1.1 2.5 2.5v4c0 2.8-2.2 5-5 5H19c-2.8 0-5-2.2-5-5v-4c0-1.4 1.1-2.5 2.5-2.5Z" fill="${c}" fill-opacity=".3" stroke-dasharray="3.4 2.6"/><path d="M24 12.5V16l2.6 1.6"/>`),
    incomp: tooth(`<path d="M17 10h14l-2.2 10H19.2Z" fill="${c}" fill-opacity=".45"/><path d="M17 10h14"/>`),
    incer: tooth(`<path d="M17 10h14l-2.2 10H19.2Z" fill="${c}" fill-opacity=".25"/>${shine}${sparkle(37, 9)}`),
    ovcomp: tooth(`<path d="M10.5 11c0-2.5 1.8-4.5 4-4.5h19c2.2 0 4 2 4 4.5v3.5H10.5Z" fill="${c}" fill-opacity=".5"/><path d="M10.5 18.5h27"/>`),
    ovcer: tooth(`<path d="M10.5 11c0-2.5 1.8-4.5 4-4.5h19c2.2 0 4 2 4 4.5v3.5H10.5Z" fill="${c}" fill-opacity=".25"/>${shine}${sparkle(38, 8)}`),
    facomp: tooth(`<path d="M13.5 8.5c5-1.6 10.4-1.6 15.5 0v13c0 2.6-2 4.5-4.6 4.5h-6.3c-2.6 0-4.6-1.9-4.6-4.5Z" fill="${c}" fill-opacity=".4"/>`),
    faporc: tooth(`<path d="M13.5 8.5c5-1.6 10.4-1.6 15.5 0v13c0 2.6-2 4.5-4.6 4.5h-6.3c-2.6 0-4.6-1.9-4.6-4.5Z" fill="${c}" fill-opacity=".22"/>${shine}${sparkle(36, 10)}`),
    fazir: tooth(`<path d="M13.5 8.5c5-1.6 10.4-1.6 15.5 0v13c0 2.6-2 4.5-4.6 4.5h-6.3c-2.6 0-4.6-1.9-4.6-4.5Z" fill="${c}" fill-opacity=".14" stroke-width="2.6"/>${shine}${sparkle(36, 10)}${sparkle(31, 20, 2.2)}`),
    cmc: crowned(`<path d="M11.5 20.5h25v1.6c0 1.4-1.1 2.4-2.5 2.4H14c-1.4 0-2.5-1-2.5-2.4Z" fill="${c}" fill-opacity=".75"/>${shine}`),
    czir: crowned(`${shine}${sparkle(34, 11)}`, 0.16),
    cdis: crowned(`<path d="M16 24.5L29 6.5h5L21 24.5Z" fill="${c}" fill-opacity=".22" stroke="none"/>${sparkle(35, 10, 2.6)}`, 0.2),
    cmet: crowned(`<path d="M12 12.5h24M12 17h24M12.5 21.5h23" opacity=".65"/>`, 0.5),
    cprov: crowned(`<path d="M24 11v8M20.5 15h7" opacity=".7"/>`, 0.18, "3.6 2.8"),
    impmc: implantCrown(`<path d="M13 17.5h22v1.4c0 1.3-1 2.1-2.3 2.1H15.3c-1.3 0-2.3-.8-2.3-2.1Z" fill="${c}" fill-opacity=".75"/>${shine}`),
    impzir: implantCrown(`${shine}${sparkle(33, 9)}`, 0.16),
    impprov: implantCrown(`<path d="M24 9v7M20.8 12.5h6.4" opacity=".7"/>`, 0.18, "3.6 2.8"),
    pmc: bridge(`<path d="M3 20.5h12M18 20.5h12M33 20.5h12" stroke-width="2.6"/>`),
    pzir: bridge(`${sparkle(24, 12, 2.8)}<path d="M20.5 12c-1 1.6-1.5 3.4-1.6 5.4" opacity=".55"/>`),
    pmary: `<path d="M4 11c0-1.9 1.4-3.4 3.3-3.4h4.4c1.9 0 3.3 1.5 3.3 3.4v8.5c0 1.9-1.4 3.4-3.3 3.4H7.3C5.4 22.9 4 21.4 4 19.5Z" fill="${c}" fill-opacity=".08"/><path d="M33 11c0-1.9 1.4-3.4 3.3-3.4h4.4c1.9 0 3.3 1.5 3.3 3.4v8.5c0 1.9-1.4 3.4-3.3 3.4h-4.4c-1.9 0-3.3-1.5-3.3-3.4Z" fill="${c}" fill-opacity=".08"/><path d="M18 13c0-1.9 1.4-3.4 3.3-3.4h5.4c1.9 0 3.3 1.5 3.3 3.4v7c0 1.9-1.4 3.4-3.3 3.4h-5.4C19.4 23.4 18 21.9 18 20Z" fill="${c}" fill-opacity=".32"/><path d="M7.5 22.9v12M12 22.9v12M36 22.9v12M40.5 22.9v12M13 14.5h7l-2 5h-5ZM35 14.5h-7l2 5h5Z" fill="${c}" fill-opacity=".4"/>`,
    fdesc: `<path d="M6 17c0-6 8-10 18-10s18 4 18 10v7c0 5-4 8-9 8H15c-5 0-9-3-9-8Z" fill="${c}" fill-opacity=".2"/><path d="M11 25c2.6 2 5.4 2 8 0s5.4-2 8 0 5.4 2 8 0" opacity=".6"/><path d="M14 32v6M24 32v7M34 32v6"/>`,
    fperio: splintRow(`<path d="M3 17.5h42" stroke-width="2.8"/><circle cx="9.5" cy="17.5" r="2" fill="${c}"/><circle cx="24" cy="17.5" r="2" fill="${c}"/><circle cx="38.5" cy="17.5" r="2" fill="${c}"/><path d="M4 27c6-2 12-2 20 0s14 2 20 0" opacity=".5"/>`),
    recon: tooth(`<path d="M24 6.5h9.5c2.8 0 4.5 1.8 4.5 4.6v10.2c0 1.6-.4 3-1.1 4.3H24Z" fill="${c}" fill-opacity=".5"/><path d="M24 6.5v19" stroke-dasharray="3 2.4"/>`),
    repar: tooth(`<path d="M17 10h12c1.6 0 3 1.3 3 3v3c0 2.8-2.2 5-5 5h-5c-2.8 0-5-2.2-5-5v-3c0-1.7 1.3-3 3-3Z" fill="${c}" fill-opacity=".45"/><path d="M37 25a6 6 0 1 1-1.8-4.2M38.5 15.5l-.3 5.4-5-1.8"/>`),
    recim: `<g transform="translate(0 -3)">${crownCap(`<path d="M19 27c1.6 2 3.2 3 5 3s3.4-1 5-3" stroke-dasharray="2.6 2.2"/>`, 0.32)}</g><path d="M14 34l1.4 8.4c.3 1.9 2.8 2.1 3.5.3L21.2 36h5.6l2.3 6.7c.7 1.8 3.2 1.6 3.5-.3L34 34"/><path d="M24 30.5c1.4 1.7 2.1 3 2.1 4.2a2.1 2.1 0 1 1-4.2 0c0-1.2.7-2.5 2.1-4.2Z" fill="${c}"/>`,
    cendo: crowned(`<path d="M24 24.5V38" stroke-width="2.8"/>`),
    pcic: screw(`<path d="M16 13a8 8 0 0 1 16 0v5c0 2.2-1.8 4-4 4h-8c-2.2 0-4-1.8-4-4Z" fill="${c}" fill-opacity=".35"/><path d="M20.5 22h7l1 2h-9Z" fill="${c}" fill-opacity=".35"/>`),
    pdef: screw(`<path d="M20 22l2.4-14c.3-1.7 1.8-3 3.6-3h1c1.8 0 3.3 1.3 3.6 3L33 22Z" fill="${c}" fill-opacity=".35"/><path d="M20.5 22h12l-1 2h-10Z" fill="${c}" fill-opacity=".35"/>`),

    // Cirurgia
    exsim: tooth(cross(), 0.05),
    excom: tooth(`<path d="M24 24v10M18 27l-2.5 12M30 27l2.5 12" stroke-dasharray="3.4 2.6"/>${cross(8)}`, 0.05),
    exter: tooth(`<path d="M17 28l-2 12M24 29v12M31 28l2 12"/>${cross(7)}<circle cx="38.5" cy="10" r="6" fill="${c}"/><path d="M36.4 7h3.8l-2.1 2.8 2.1 2.8h-3.9" stroke="#fff"/>`, 0.05),
    exost: tooth(`<path d="M6 33h36v10H6Z" fill="${c}" fill-opacity=".16"/><path d="M6 38h36" stroke-dasharray="3.4 2.6"/>${cross(5)}`, 0.05),
    titan: screw(`<path d="M19 8h10l1.5 14h-13Z" fill="${c}" fill-opacity=".3"/><path d="M19.8 12h8.4M20.4 16h7.2"/>`),
    zirc: screw(`<path d="M19 8h10l1.5 14h-13Z" fill="${c}" fill-opacity=".14"/>${shine}${sparkle(35, 9)}`),
    apic: tooth(`<path d="M13 34.5h22" stroke-dasharray="3.4 2.6"/><path d="M18.5 40.5l-1-4M29.5 40.5l1-4" opacity=".65"/><circle cx="24" cy="38" r="2.2" fill="${c}"/>`),
    cisto: tooth(`<circle cx="31" cy="34" r="8" fill="${c}" fill-opacity=".22"/><circle cx="31" cy="34" r="4.4" opacity=".6"/>`),
    exinc: `<path d="M5 12c6-2.6 12-2.6 19 0s13 2.6 19 0" stroke-width="2.6"/><path d="M9 25c0-2.4 1.8-4 4.2-4h13.6l9.7-3.4c2-.7 3.9.8 3.7 2.9l-.7 6.8c-.2 2-2.2 3.2-4.1 2.6l-8.6-2.7H13.2C10.8 27.2 9 26.2 9 25Z" fill="${c}" fill-opacity=".12"/><path d="M15 31l20 12M35 31L15 43" stroke-width="2.8"/>`,

    // Endodontia
    enuni: canal(`<path d="M24 14v24" stroke-width="3"/>`),
    enbi: canal(`<path d="M20 14l-2.4 24M28 14l2.4 24" stroke-width="2.8"/>`),
    enmol: canal(`<path d="M18.5 14L16 38M24 15v23M29.5 14L32 38" stroke-width="2.6"/>`),
    retra: canal(`<path d="M24 14v24" stroke-width="3"/><path d="M38 20a8.5 8.5 0 1 1-2.4-6M38.8 8.5l-.4 6-5.6-2"/>`),
    pfib: tooth(`<path d="M15 9h18v7H15Z" fill="${c}" fill-opacity=".4"/><path d="M22.2 16h3.6l-.8 22h-2Z" fill="${c}" fill-opacity=".55"/><path d="M24 18v18" opacity=".6"/>`),
    pfun: tooth(`<path d="M15 9h18v7H15Z" fill="${c}" fill-opacity=".65"/><path d="M21.6 16h4.8l-1.2 22h-2.4Z" fill="${c}"/>`),
    abert: tooth(`<ellipse cx="24" cy="11" rx="6" ry="3.4" fill="${c}"/><path d="M27 20l-5.5 8H25l-3.5 8 8-10h-4l3-6Z" fill="${c}"/>`),
    medic: canal(`<path d="M24 14v22" stroke-width="3"/><path d="M36.5 7c2.2 2.8 3.3 4.9 3.3 6.9a3.3 3.3 0 1 1-6.6 0c0-2 1.1-4.1 3.3-6.9Z" fill="${c}"/>`),
    apico: canal(`<path d="M24 14v19" stroke-width="3"/><path d="M19.5 35.5h9l-1.2 5h-6.6Z" fill="${c}"/>`),
    endec: baby(`<path d="M24 15v18" stroke-width="2.8"/><path d="M18.5 14c1.7 2 3.5 3 5.5 3s3.8-1 5.5-3" fill="${c}" fill-opacity=".25"/>`),

    // Ortodontia
    brind: tooth(`<path d="M3 17h42" stroke-width="2.6"/><rect x="17" y="10.5" width="14" height="13" rx="2.5" fill="${c}" fill-opacity=".4"/><path d="M20.5 13.5v7M27.5 13.5v7M17 17h14"/>`),
    retfix: splintRow(`<path d="M4 25.5c7 2.4 13 2.4 20 0s13-2.4 20 0" stroke-width="2.8"/><circle cx="9.5" cy="26.4" r="2" fill="${c}"/><circle cx="24" cy="27.2" r="2" fill="${c}"/><circle cx="38.5" cy="26.4" r="2" fill="${c}"/>`),
    attach: tooth(`<path d="M12 8.5c0-1.4 1.1-2.5 2.5-2.5h19c1.4 0 2.5 1.1 2.5 2.5v15c0 1.4-1.1 2.5-2.5 2.5h-19c-1.4 0-2.5-1.1-2.5-2.5Z" stroke-dasharray="3.4 2.6" opacity=".65"/><path d="M20 14h8l-1.5 6.5h-5Z" fill="${c}"/>`),
    cimbr: tooth(`<path d="M3 17h42" stroke-width="2.6"/><rect x="17" y="10.5" width="14" height="13" rx="2.5" fill="${c}" fill-opacity=".4"/><path d="M24 27c1.8 2.2 2.7 3.8 2.7 5.3a2.7 2.7 0 1 1-5.4 0c0-1.5.9-3.1 2.7-5.3Z" fill="${c}"/>`),

    // Odontopediatria e prevenção
    selped: baby(`<path d="M14.5 13.5c3 2 6.2 2 9.5 0s6.5-2 9.5 0v3.5c-3 2-6.2 2-9.5 0s-6.5-2-9.5 0Z" fill="${c}" fill-opacity=".75"/>`),
    pulpot: baby(`<path d="M17.5 13.5c2 2.2 4.2 3.3 6.5 3.3s4.5-1.1 6.5-3.3v4.2c-2 1.8-4.2 2.7-6.5 2.7s-4.5-.9-6.5-2.7Z" fill="${c}"/><path d="M24 21v12" stroke-dasharray="3 2.6"/>`),
    coped: baby(`<path d="M13 12c0-1.7 1.3-3 3-3h16c1.7 0 3 1.3 3 3v9.5c0 2.2-1.8 3.8-4 3.8H17c-2.2 0-4-1.6-4-3.8Z" fill="${c}" fill-opacity=".35"/>${shine}`),
    exdec: baby(cross(12), 0.05),
    obdec: baby(`<path d="M17.5 11.5h13c1.3 0 2.3 1 2.3 2.3v3.4c0 2.5-2 4.5-4.5 4.5h-8.6c-2.5 0-4.5-2-4.5-4.5v-3.4c0-1.3 1-2.3 2.3-2.3Z" fill="${c}" fill-opacity=".55"/>`),
    pulpec: baby(`<path d="M20.5 15l-1.8 18M27.5 15l1.8 18" stroke-width="2.8"/><path d="M17.5 13.5c2 2.2 4.2 3.3 6.5 3.3s4.5-1.1 6.5-3.3" fill="${c}" fill-opacity=".3"/>`),
    selfos: tooth(`<path d="M13 12.5l4.5 3 4.5-3.4 4.5 3.4 4.5-3 4 2.8" stroke-width="3.2"/><path d="M13 17l4.5 3 4.5-3.4 4.5 3.4 4.5-3 4 2.8" opacity=".55"/>`),
    ferpos: splintRow(`<path d="M3 17.5h42" stroke-width="2.8"/><path d="M4 29c6-2.4 12-2.4 20 0s14 2.4 20 0" stroke-dasharray="3.6 2.8"/><path d="M10 33l-2 5M24 34l-2 5M38 33l-2 5" opacity=".65"/>`),
  }

  return `<svg viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${map[id] ?? tooth()}</svg>`
}
