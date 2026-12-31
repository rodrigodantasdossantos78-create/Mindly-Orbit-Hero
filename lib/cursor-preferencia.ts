// lib/cursor-preferencia.ts
//
// Preferência do cursor personalizado (estilo + tamanho + efeito
// de clique), escolhida na página de perfil e aplicada na hora
// em todo o app.
//
// A fonte da verdade é o banco (coluna cursor de
// perfil_preferencias, a mesma tabela do tema/cor), para a
// escolha acompanhar a conta em qualquer aparelho. O
// localStorage é só cache DESTA conta: o cache guarda junto o
// dono (e-mail da conta logada) e só é aplicado/subido quando o
// dono é quem está logado agora. Cache de outra conta — ou sem
// dono, do formato antigo — nunca é aplicado nem sobe para a
// conta nova (era o vazamento: trocar de conta no mesmo
// navegador herdava e gravava o cursor do anterior).
// O componente do cursor (components/cursor-trail.tsx) escuta o
// evento abaixo e troca sem recarregar a página.

export type CursorEstilo =
  | "sem-efeito"
  | "bolinha"
  | "setinha"
  | "seta-cheia"
  | "maozinha"
  | "anel"
  | "bolinha-anel"
  | "dentinho"

export type CursorTamanho = "pequeno" | "medio" | "grande"

export type CursorEfeitoClique =
  | "sem-efeito"
  | "anel"
  | "pulso"
  | "anel-duplo"
  | "faiscas"

export type CursorPreferencia = {
  estilo: CursorEstilo
  /** Legado (Pequeno/Médio/Grande); a escala abaixo é quem manda. */
  tamanho: CursorTamanho
  /** Escala contínua do controle deslizante: 0.6 a 1.6. */
  escala: number
  efeitoClique: CursorEfeitoClique
}

export const CURSOR_ESTILOS: { valor: CursorEstilo; label: string; descricao: string }[] = [
  { valor: "sem-efeito", label: "Sem efeito", descricao: "Cursor normal do sistema" },
  { valor: "bolinha", label: "Bolinha", descricao: "Rastro líquido de bolhas" },
  { valor: "setinha", label: "Setinha", descricao: "Aviãozinho cinza minimalista" },
  { valor: "seta-cheia", label: "Seta cheia", descricao: "Seta clássica preenchida" },
  { valor: "maozinha", label: "Mãozinha", descricao: "Mão de clicar" },
  { valor: "anel", label: "Anel", descricao: "Círculo vazado com ponto no centro" },
  { valor: "bolinha-anel", label: "Bolinha com anel", descricao: "Ponto cercado por um anel" },
  { valor: "dentinho", label: "Dentinho", descricao: "Dente na cor de destaque" },
]

export const CURSOR_TAMANHOS: { valor: CursorTamanho; label: string; escala: number }[] = [
  { valor: "pequeno", label: "Pequeno", escala: 0.72 },
  { valor: "medio", label: "Médio", escala: 1 },
  { valor: "grande", label: "Grande", escala: 1.4 },
]

export const CURSOR_EFEITOS_CLIQUE: {
  valor: CursorEfeitoClique
  label: string
  descricao: string
}[] = [
  { valor: "sem-efeito", label: "Sem efeito", descricao: "Nada acontece ao clicar" },
  { valor: "anel", label: "Anel", descricao: "Um anel que expande e some" },
  { valor: "pulso", label: "Pulso", descricao: "Uma bolinha que pulsa no clique" },
  { valor: "anel-duplo", label: "Anel duplo", descricao: "Dois anéis expandindo" },
  { valor: "faiscas", label: "Faíscas", descricao: "Raiinhos saindo do clique" },
]

// Limites do controle deslizante. O mínimo é 0.6 de propósito:
// abaixo disso a bolinha ficava pequena demais e sumia.
export const CURSOR_ESCALA_MIN = 0.6
export const CURSOR_ESCALA_MAX = 1.6

// Padrão de quem nunca escolheu: a bolinha de sempre, tamanho
// médio e sem efeito de clique.
export const CURSOR_PADRAO: CursorPreferencia = {
  estilo: "bolinha",
  tamanho: "medio",
  escala: 1,
  efeitoClique: "sem-efeito",
}

export const CURSOR_EVENT = "cursor-preferencia-atualizada"

const STORAGE_KEY = "app_cursor_preferencia"

export function cursorEstiloValido(valor: unknown): valor is CursorEstilo {
  return CURSOR_ESTILOS.some((e) => e.valor === valor)
}

export function cursorTamanhoValido(valor: unknown): valor is CursorTamanho {
  return CURSOR_TAMANHOS.some((t) => t.valor === valor)
}

export function cursorEfeitoCliqueValido(valor: unknown): valor is CursorEfeitoClique {
  return CURSOR_EFEITOS_CLIQUE.some((e) => e.valor === valor)
}

export function limitarEscalaCursor(escala: number): number {
  if (!Number.isFinite(escala)) return 1
  return Math.min(CURSOR_ESCALA_MAX, Math.max(CURSOR_ESCALA_MIN, escala))
}

export function escalaDoCursor(tamanho: CursorTamanho): number {
  return CURSOR_TAMANHOS.find((t) => t.valor === tamanho)?.escala ?? 1
}

/** Escala que vale de verdade, já limitada ao mínimo visível. */
export function escalaDaPreferencia(pref: CursorPreferencia): number {
  return limitarEscalaCursor(pref.escala ?? escalaDoCursor(pref.tamanho))
}

function tamanhoDaEscala(escala: number): CursorTamanho {
  if (escala < 0.86) return "pequeno"
  if (escala > 1.2) return "grande"
  return "medio"
}

/**
 * Valida e normaliza uma preferência vinda de fora (cache local
 * ou banco). Devolve null se não houver nada aproveitável, para
 * quem chama saber que a pessoa nunca escolheu.
 */
export function normalizarCursorPreferencia(
  valor: unknown
): CursorPreferencia | null {
  if (!valor || typeof valor !== "object") return null

  const parsed = valor as Partial<CursorPreferencia>
  if (
    !cursorEstiloValido(parsed.estilo) &&
    !cursorTamanhoValido(parsed.tamanho) &&
    typeof parsed.escala !== "number" &&
    !cursorEfeitoCliqueValido(parsed.efeitoClique)
  ) {
    return null
  }

  const tamanho = cursorTamanhoValido(parsed.tamanho)
    ? parsed.tamanho
    : CURSOR_PADRAO.tamanho
  // Quem escolheu antes do controle deslizante só tem o tamanho
  // nomeado guardado: a escala nasce dele, sem perder a escolha.
  const escala = limitarEscalaCursor(
    typeof parsed.escala === "number" ? parsed.escala : escalaDoCursor(tamanho)
  )

  return {
    estilo: cursorEstiloValido(parsed.estilo) ? parsed.estilo : CURSOR_PADRAO.estilo,
    tamanho: tamanhoDaEscala(escala),
    escala,
    efeitoClique: cursorEfeitoCliqueValido(parsed.efeitoClique)
      ? parsed.efeitoClique
      : CURSOR_PADRAO.efeitoClique,
  }
}

/**
 * Dono do cache nesta sessão: e-mail da conta logada, definido
 * pelo PreferencesLoader quando o servidor confirma quem é.
 * Enquanto não sabemos quem está logado, nenhum cache é
 * aplicado — pode ser de outra conta que usou este navegador.
 */
let donoAtual: string | null = null

function normalizarDono(dono: unknown): string | null {
  return typeof dono === "string" && dono.trim()
    ? dono.trim().toLowerCase()
    : null
}

type CacheCursor = { dono: string; pref: CursorPreferencia }

function lerCacheCursor(): CacheCursor | null {
  if (typeof window === "undefined") return null

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { dono?: unknown; pref?: unknown }
    const dono = normalizarDono(parsed?.dono)
    const pref = normalizarCursorPreferencia(parsed?.pref)
    // Formato antigo (sem dono) não é confiável: pode ser de
    // qualquer conta que passou por este navegador.
    if (!dono || !pref) return null
    return { dono, pref }
  } catch {
    return null
  }
}

function guardarCacheCursor(pref: CursorPreferencia) {
  if (typeof window === "undefined" || !donoAtual) return

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ dono: donoAtual, pref })
    )
  } catch {
    // Storage bloqueado (aba anônima): aplica mesmo assim nesta sessão.
  }
}

function apagarCacheCursor() {
  if (typeof window === "undefined") return
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Sem storage, nada a apagar.
  }
}

/**
 * Preferência guardada neste navegador PARA A CONTA LOGADA, ou
 * null se nunca escolheu aqui, se o cache é de outra conta ou
 * se ainda não sabemos quem está logado.
 */
export function lerCursorLocal(): CursorPreferencia | null {
  if (!donoAtual) return null
  const cache = lerCacheCursor()
  return cache && cache.dono === donoAtual ? cache.pref : null
}

export function lerCursorPreferencia(): CursorPreferencia {
  return lerCursorLocal() ?? CURSOR_PADRAO
}

let timerSalvarBanco: ReturnType<typeof setTimeout> | null = null
let pendenteParaBanco: CursorPreferencia | null = null

/**
 * Salva a escolha no banco (preferência da conta), com espera
 * curta para o controle deslizante não disparar uma gravação a
 * cada passo. Falha em silêncio: o cache local já aplicou e a
 * próxima troca tenta de novo. Quem grava é o servidor, na
 * linha do usuário da sessão — nunca na de outro.
 */
function salvarCursorNoBanco(pref: CursorPreferencia) {
  pendenteParaBanco = pref
  if (timerSalvarBanco) clearTimeout(timerSalvarBanco)

  timerSalvarBanco = setTimeout(() => {
    const enviar = pendenteParaBanco
    pendenteParaBanco = null
    timerSalvarBanco = null
    if (!enviar) return

    void fetch("/api/profile/preferencias", {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cursor: enviar }),
    }).catch(() => {
      // Sem rede ou sem sessão: fica só no cache local por enquanto.
    })
  }, 600)
}

/**
 * Guarda a escolha, avisa o cursor para aplicar na hora e salva
 * no banco para acompanhar a conta. Com `salvarBanco: false`,
 * só aplica/cacheia (é o caminho de quem acabou de ler do banco).
 * O cache só é gravado com o dono conhecido; sem dono, a
 * escolha vale nesta sessão e no banco, sem contaminar o
 * navegador para a próxima conta.
 */
export function aplicarCursorPreferencia(
  pref: CursorPreferencia,
  opcoes?: { salvarBanco?: boolean }
) {
  if (typeof window === "undefined") return

  const normalizada = normalizarCursorPreferencia(pref) ?? CURSOR_PADRAO

  guardarCacheCursor(normalizada)

  window.dispatchEvent(
    new CustomEvent<CursorPreferencia>(CURSOR_EVENT, { detail: normalizada })
  )

  if (opcoes?.salvarBanco !== false) salvarCursorNoBanco(normalizada)
}

/**
 * Sincroniza com o que veio do banco ao entrar, sabendo quem é
 * o dono (e-mail da conta logada):
 * - banco tem preferência: ela vence e vira o cache desta conta;
 * - banco não tem e o cache é DESTA conta: a escolha local sobe
 *   uma vez para a conta carregar nos outros aparelhos;
 * - banco não tem e o cache é de outra conta ou sem dono:
 *   descarta o cache e volta ao padrão — nunca herda nem grava
 *   a escolha de outro perfil nesta conta.
 */
export function sincronizarCursorComBanco(
  cursorDoBanco: unknown,
  dono: unknown
) {
  if (typeof window === "undefined") return

  donoAtual = normalizarDono(dono)
  if (!donoAtual) return

  // Troca feita nesta sessão antes de o banco responder: é da
  // conta logada, então só amarra o cache a ela e não volta atrás.
  if (pendenteParaBanco) {
    guardarCacheCursor(pendenteParaBanco)
    return
  }

  const doBanco = normalizarCursorPreferencia(cursorDoBanco)
  if (doBanco) {
    aplicarCursorPreferencia(doBanco, { salvarBanco: false })
    return
  }

  const local = lerCursorLocal()
  if (local) {
    aplicarCursorPreferencia(local, { salvarBanco: false })
    salvarCursorNoBanco(local)
    return
  }

  apagarCacheCursor()
  aplicarCursorPreferencia(CURSOR_PADRAO, { salvarBanco: false })
}

/**
 * Sem sessão (login/cadastro ou conta trocada): esquece o dono
 * e volta ao cursor padrão, sem mostrar a escolha de quem
 * estava logado antes neste navegador. O cache da conta
 * anterior fica guardado com o dono dela, para quando ela
 * voltar — mas não é aplicado para mais ninguém.
 */
export function reiniciarCursorSemDono() {
  if (typeof window === "undefined") return
  donoAtual = null
  window.dispatchEvent(
    new CustomEvent<CursorPreferencia>(CURSOR_EVENT, { detail: CURSOR_PADRAO })
  )
}
