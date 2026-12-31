"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const APP_URL = "https://dnt-gold.vercel.app";

/* ---------- utilidades ---------- */

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visivel };
}

function useContagem(alvo: number, ativo: boolean, duracao = 1400) {
  const [valor, setValor] = useState(0);
  useEffect(() => {
    if (!ativo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValor(alvo);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const passo = (t: number) => {
      const p = Math.min(1, (t - t0) / duracao);
      setValor(Math.round(alvo * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [alvo, ativo, duracao]);
  return valor;
}

function useNumeroAnimado(alvo: number) {
  const [valor, setValor] = useState(alvo);
  const atual = useRef(alvo);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      atual.current = alvo;
      setValor(alvo);
      return;
    }
    let raf = 0;
    const de = atual.current;
    const t0 = performance.now();
    const passo = (t: number) => {
      const p = Math.min(1, (t - t0) / 450);
      const v = de + (alvo - de) * (1 - Math.pow(1 - p, 3));
      atual.current = v;
      setValor(v);
      if (p < 1) raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [alvo]);
  return valor;
}

/* Seletor azul que desliza e estica, igual ao menu do hero. */
function Seletor({
  opcoes,
  ativo,
  aoTrocar,
  rotulo,
}: {
  opcoes: string[];
  ativo: number;
  aoTrocar: (i: number) => void;
  rotulo: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState({ left: 4, width: 80, ready: false });
  useLayoutEffect(() => {
    const medir = () => {
      const caixa = ref.current;
      const botao = caixa?.querySelectorAll("button")[ativo] as HTMLElement | undefined;
      if (caixa && botao)
        setSel({ left: botao.offsetLeft, width: botao.offsetWidth, ready: true });
    };
    medir();
    document.fonts?.ready.then(medir);
    window.addEventListener("resize", medir);
    const ro = new ResizeObserver(medir);
    if (ref.current) {
      ro.observe(ref.current);
      ref.current.querySelectorAll("button").forEach((b) => ro.observe(b));
    }
    return () => {
      window.removeEventListener("resize", medir);
      ro.disconnect();
    };
  }, [ativo]);
  return (
    <div ref={ref} className="seletor" role="tablist" aria-label={rotulo}>
      <span
        className="seletor-pilula"
        style={{ left: sel.left, width: sel.width, opacity: sel.ready ? 1 : 0 }}
      />
      {opcoes.map((op, i) => (
        <button
          key={op}
          role="tab"
          aria-selected={ativo === i}
          className={ativo === i ? "on" : undefined}
          onClick={() => aoTrocar(i)}
        >
          {op}
        </button>
      ))}
    </div>
  );
}

/* ---------- 1. contadores ---------- */

const numeros = [
  { valor: 39, rotulo: "aulas animadas de odontologia" },
  { valor: 5, rotulo: "séries de aulas por disciplina" },
  { valor: 8, rotulo: "áreas da clínica integradas" },
  { valor: 1, rotulo: "só lugar para cuidar de tudo" },
];

function Contador({ valor, rotulo, ativo }: { valor: number; rotulo: string; ativo: boolean }) {
  const n = useContagem(valor, ativo);
  return (
    <div className="contador">
      <strong>{n}</strong>
      <span>{rotulo}</span>
    </div>
  );
}

export function Contadores() {
  const { ref, visivel } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="contadores" aria-label="O DNT em números">
      {numeros.map((n) => (
        <Contador key={n.rotulo} {...n} ativo={visivel} />
      ))}
    </div>
  );
}

/* ---------- 2. painel por dentro ---------- */

const semana = [
  { dia: "seg", pct: 72 },
  { dia: "ter", pct: 88 },
  { dia: "qua", pct: 64 },
  { dia: "qui", pct: 92 },
  { dia: "sex", pct: 78 },
];

const horarios = [
  { hora: "08:00", quem: "Avaliação — Dra. Ana", estado: "confirmado" },
  { hora: "09:30", quem: "Limpeza — Dr. Bruno", estado: "confirmado" },
  { hora: "11:00", quem: "Retorno de prótese — Dra. Ana", estado: "aguardando" },
  { hora: "14:00", quem: "Clareamento — Dr. Bruno", estado: "confirmado" },
];

function PainelAgenda() {
  return (
    <div className="painel-grade">
      <div>
        <h3>Ocupação da semana</h3>
        <div className="barras-semana">
          {semana.map((d, i) => (
            <div key={d.dia} className="barra-dia">
              <span className="barra-pct">{d.pct}%</span>
              <span
                className="barra-trilho"
                style={{ "--h": d.pct, "--atraso": `${i * 90}ms` } as React.CSSProperties}
              >
                <i />
              </span>
              <span className="barra-rotulo">{d.dia}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3>Hoje na clínica</h3>
        <ul className="lista-horarios">
          {horarios.map((h, i) => (
            <li key={h.hora} style={{ "--atraso": `${i * 110}ms` } as React.CSSProperties}>
              <strong>{h.hora}</strong>
              <span>{h.quem}</span>
              <em className={h.estado}>{h.estado}</em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const meses = [
  { mes: "jan", entra: 62, sai: 40 },
  { mes: "fev", entra: 70, sai: 44 },
  { mes: "mar", entra: 66, sai: 47 },
  { mes: "abr", entra: 80, sai: 50 },
  { mes: "mai", entra: 86, sai: 52 },
  { mes: "jun", entra: 95, sai: 55 },
];

function PainelFinanceiro() {
  const recebido = 78;
  const circ = 2 * Math.PI * 52;
  return (
    <div className="painel-grade">
      <div>
        <h3>Entradas x saídas</h3>
        <div className="barras-meses">
          {meses.map((m, i) => (
            <div key={m.mes} className="mes">
              <span className="par">
                <i
                  className="entra"
                  style={{ "--h": m.entra, "--atraso": `${i * 80}ms` } as React.CSSProperties}
                />
                <i
                  className="sai"
                  style={{ "--h": m.sai, "--atraso": `${i * 80 + 60}ms` } as React.CSSProperties}
                />
              </span>
              <span className="barra-rotulo">{m.mes}</span>
            </div>
          ))}
        </div>
        <p className="legenda-grafico">
          <i className="ponto entra" /> entradas <i className="ponto sai" /> saídas
        </p>
      </div>
      <div className="rosca-caixa">
        <h3>Recebido x a receber</h3>
        <svg className="rosca" viewBox="0 0 128 128" role="img" aria-label={`${recebido}% recebido`}>
          <circle cx="64" cy="64" r="52" className="rosca-fundo" />
          <circle
            cx="64"
            cy="64"
            r="52"
            className="rosca-valor"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - recebido / 100)}
          />
          <text x="64" y="60" className="rosca-numero">
            {recebido}%
          </text>
          <text x="64" y="80" className="rosca-texto">
            recebido
          </text>
        </svg>
        <p className="legenda-grafico">o restante segue como a receber, por paciente</p>
      </div>
    </div>
  );
}

const trilha = ["feito", "feito", "feito", "feito", "atual", "aberto", "aberto", "aberto"];

function PainelEstudos() {
  const conclusao = 72;
  const circ = 2 * Math.PI * 52;
  return (
    <div className="painel-grade">
      <div>
        <h3>Trilha da disciplina</h3>
        <div className="trilha">
          {trilha.map((estado, i) => (
            <span
              key={i}
              className={`no ${estado}`}
              style={{ "--atraso": `${i * 90}ms`, "--sobe": `${(i % 2) * 26}px` } as React.CSSProperties}
            >
              {estado === "feito" ? "✓" : i + 1}
            </span>
          ))}
        </div>
        <div className="xp">
          <div className="xp-topo">
            <span>Progresso na disciplina</span>
            <strong>68%</strong>
          </div>
          <div className="xp-trilho">
            <i style={{ "--w": "68%" } as React.CSSProperties} />
          </div>
          <p className="legenda-grafico">aulas concluídas ficam registradas, com data</p>
        </div>
      </div>
      <div className="rosca-caixa">
        <h3>Semestre</h3>
        <svg className="rosca" viewBox="0 0 128 128" role="img" aria-label={`${conclusao}% do semestre concluído`}>
          <circle cx="64" cy="64" r="52" className="rosca-fundo" />
          <circle
            cx="64"
            cy="64"
            r="52"
            className="rosca-valor"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - conclusao / 100)}
          />
          <text x="64" y="60" className="rosca-numero">
            {conclusao}%
          </text>
          <text x="64" y="80" className="rosca-texto">
            concluído
          </text>
        </svg>
        <p className="legenda-grafico">flashcards para revisar o que já foi visto</p>
      </div>
    </div>
  );
}

export function PainelPorDentro() {
  const [aba, setAba] = useState(0);
  return (
    <section id="por-dentro" className="secao">
      <p className="pill">Por dentro</p>
      <h2>
        Veja o DNT <em>funcionando.</em>
      </h2>
      <p className="lead">
        Toque nas áreas e veja como cada parte organiza o dia a dia da clínica e
        dos estudos.
      </p>
      <Seletor
        opcoes={["Agenda", "Financeiro", "Estudos"]}
        ativo={aba}
        aoTrocar={setAba}
        rotulo="Áreas do DNT"
      />
      <div className="painel" key={aba}>
        {aba === 0 && <PainelAgenda />}
        {aba === 1 && <PainelFinanceiro />}
        {aba === 2 && <PainelEstudos />}
        <p className="dados-exemplo">dados de exemplo, só para ilustrar as telas</p>
      </div>
    </section>
  );
}

/* ---------- 3. odontograma interativo ---------- */

type EstadoDente = 0 | 1 | 2; // saudável, em tratamento, concluído
const superior = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const inferior = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

function Dente({
  numero,
  estado,
  invertido,
  aoTocar,
}: {
  numero: number;
  estado: EstadoDente;
  invertido?: boolean;
  aoTocar: () => void;
}) {
  const nomes = ["saudável", "em tratamento", "concluído"];
  return (
    <button
      className={`dente e${estado}${invertido ? " invertido" : ""}`}
      onClick={aoTocar}
      aria-label={`Dente ${numero}, ${nomes[estado]}. Toque para mudar.`}
      title={`Dente ${numero} — ${nomes[estado]}`}
    >
      <svg viewBox="0 0 40 48" aria-hidden="true">
        <path d="M8 6c-3 0-5 3-5 7 0 6 3 8 4 14 1 6 2 13 5 13 3.4 0 3-9 8-9s4.6 9 8 9c3 0 4-7 5-13 1-6 4-8 4-14 0-4-2-7-5-7-5 0-7 2-12 2S13 6 8 6z" />
      </svg>
      <span>{numero}</span>
    </button>
  );
}

function Odontograma() {
  const [estados, setEstados] = useState<Record<number, EstadoDente>>({
    16: 1,
    26: 2,
    36: 1,
    46: 2,
  });
  const tocar = (n: number) =>
    setEstados((e) => ({ ...e, [n]: (((e[n] ?? 0) + 1) % 3) as EstadoDente }));
  const marcados = Object.values(estados).filter((e) => e > 0).length;
  const emTratamento = Object.values(estados).filter((e) => e === 1).length;
  const concluidos = Object.values(estados).filter((e) => e === 2).length;
  return (
    <article className="cartao interativo-cartao">
      <h3>Odontograma que responde ao toque</h3>
      <p>
        Toque num dente para marcar o estado dele, como no prontuário do paciente.
      </p>
      <div className="odontograma">
        <div className="fileira">
          {superior.map((n) => (
            <Dente key={n} numero={n} estado={estados[n] ?? 0} aoTocar={() => tocar(n)} />
          ))}
        </div>
        <div className="fileira">
          {inferior.map((n) => (
            <Dente key={n} numero={n} estado={estados[n] ?? 0} invertido aoTocar={() => tocar(n)} />
          ))}
        </div>
      </div>
      <div className="odonto-rodape">
        <span className="legenda-item">
          <i className="amostra e0" /> saudável
        </span>
        <span className="legenda-item">
          <i className="amostra e1" /> em tratamento
        </span>
        <span className="legenda-item">
          <i className="amostra e2" /> concluído
        </span>
      </div>
      <p className="odonto-contador" aria-live="polite">
        {marcados === 0
          ? "Nenhum dente marcado por aqui."
          : `${marcados} ${marcados === 1 ? "dente marcado" : "dentes marcados"}: ${emTratamento} em tratamento, ${concluidos} ${concluidos === 1 ? "concluído" : "concluídos"}.`}
      </p>
    </article>
  );
}

/* ---------- 4. simulador ---------- */

const moeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

function Controle({
  rotulo,
  valor,
  min,
  max,
  passo = 1,
  formato,
  aoMudar,
}: {
  rotulo: string;
  valor: number;
  min: number;
  max: number;
  passo?: number;
  formato: (v: number) => string;
  aoMudar: (v: number) => void;
}) {
  return (
    <label className="controle">
      <span className="controle-topo">
        {rotulo}
        <strong>{formato(valor)}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={passo}
        value={valor}
        onChange={(e) => aoMudar(Number(e.target.value))}
        aria-label={rotulo}
      />
    </label>
  );
}

function Simulador() {
  const [pacientes, setPacientes] = useState(10);
  const [ticket, setTicket] = useState(250);
  const [dias, setDias] = useState(5);
  const receita = pacientes * ticket * dias * 4.33;
  const receitaAnimada = useNumeroAnimado(receita);
  const pct = (82 / receita) * 100;
  return (
    <article className="cartao interativo-cartao">
      <h3>Quanto a assinatura representa?</h3>
      <p>
        Mexa nos controles e veja o peso do plano Profissional, de R$ 82/mês,
        numa estimativa da sua receita.
      </p>
      <Controle
        rotulo="Pacientes por dia"
        valor={pacientes}
        min={2}
        max={30}
        formato={(v) => `${v}`}
        aoMudar={setPacientes}
      />
      <Controle
        rotulo="Valor médio por atendimento"
        valor={ticket}
        min={80}
        max={600}
        passo={10}
        formato={(v) => moeda.format(v)}
        aoMudar={setTicket}
      />
      <Controle
        rotulo="Dias de atendimento por semana"
        valor={dias}
        min={1}
        max={6}
        formato={(v) => `${v} ${v === 1 ? "dia" : "dias"}`}
        aoMudar={setDias}
      />
      <div className="simulador-resultado" aria-live="polite">
        <span>Receita mensal estimada</span>
        <strong>{moeda.format(receitaAnimada)}</strong>
        <p>
          O Profissional representa{" "}
          <b>{pct < 0.1 ? "menos de 0,1%" : `${pct.toFixed(2).replace(".", ",")}%`}</b>{" "}
          disso — menos de {moeda.format(82 / (dias * 4.33))} por dia de atendimento.
        </p>
      </div>
      <p className="dados-exemplo">simulação com os seus números, sem promessa de ganho</p>
    </article>
  );
}

export function OdontogramaESimulador() {
  return (
    <section id="experimente" className="secao">
      <p className="pill">Experimente</p>
      <h2>
        Toque, mexa, <em>compare.</em>
      </h2>
      <div className="dupla interativa">
        <Odontograma />
        <Simulador />
      </div>
    </section>
  );
}

/* ---------- 5. planos mensal / anual ---------- */

const planosDados = [
  {
    nome: "Essencial",
    mensal: 52,
    anual: 543,
    texto: "A gestão da clínica no dia a dia: agenda, pacientes, prontuário e financeiro.",
    destaque: false,
    clinica: true,
  },
  {
    nome: "Profissional",
    mensal: 82,
    anual: 843,
    texto: "A gestão completa da clínica, com a área de Estudos já inclusa na assinatura.",
    destaque: true,
    clinica: true,
  },
  {
    nome: "Estudos",
    mensal: 21,
    anual: 214,
    texto: "Só as aulas, para estudar odontologia sem precisar ter uma clínica cadastrada.",
    destaque: false,
    clinica: false,
  },
];

export function PlanosInterativos() {
  const [anual, setAnual] = useState(false);
  return (
    <>
      <Seletor
        opcoes={["Mensal", "Anual"]}
        ativo={anual ? 1 : 0}
        aoTrocar={(i) => setAnual(i === 1)}
        rotulo="Período da assinatura"
      />
      <div className="planos">
        {planosDados.map((p) => {
          const preco = anual ? p.anual : p.mensal;
          const equivalente = (p.anual / 12).toFixed(2).replace(".", ",");
          return (
            <article key={p.nome} className={p.destaque ? "plano destaque" : "plano"}>
              {p.destaque && <span className="selo">Estudos inclusos</span>}
              <h3>{p.nome}</h3>
              <p className="preco" key={anual ? "anual" : "mensal"}>
                R$ {preco}
                <span>{anual ? "/ano" : "/mês"}</span>
              </p>
              <p className="plano-nota">
                {anual
                  ? `equivale a R$ ${equivalente}/mês — economia de R$ ${p.mensal * 12 - p.anual} no ano`
                  : p.clinica
                    ? `no anual, economia de R$ ${p.mensal * 12 - p.anual}`
                    : "assinatura pessoal, sem precisar de clínica"}
              </p>
              <p>{p.texto}</p>
              <a className="botao" href={APP_URL}>
                Começar agora
              </a>
            </article>
          );
        })}
      </div>
    </>
  );
}

/* ---------- cursor de bolinha (igual ao do aplicativo DNT) ---------- */

export function CursorBolinha() {
  const pontoRef = useRef<HTMLDivElement>(null);
  const anelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fino = window.matchMedia("(pointer: fine)");
    if (!fino.matches) return;
    const ponto = pontoRef.current;
    const anel = anelRef.current;
    if (!ponto || !anel) return;

    document.documentElement.classList.add("cursor-bolinha");
    let x = -100;
    let y = -100;
    let ax = -100;
    let ay = -100;
    let raf = 0;
    let visivel = false;

    const desenhar = () => {
      ax += (x - ax) * 0.16;
      ay += (y - ay) * 0.16;
      ponto.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      anel.style.transform = `translate(${ax}px, ${ay}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(desenhar);
    };
    raf = requestAnimationFrame(desenhar);

    const mover = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visivel) {
        visivel = true;
        ax = x;
        ay = y;
        ponto.style.opacity = "1";
        anel.style.opacity = "1";
      }
      const alvo = e.target as HTMLElement | null;
      const clicavel = alvo?.closest(
        "a, button, input, [role='button'], .dente, label",
      );
      anel.classList.toggle("cursor-anel-grande", Boolean(clicavel));
      ponto.classList.toggle("cursor-ponto-pequeno", Boolean(clicavel));
    };
    const sair = () => {
      visivel = false;
      ponto.style.opacity = "0";
      anel.style.opacity = "0";
    };
    const apertar = () => anel.classList.add("cursor-anel-apertado");
    const soltar = () => anel.classList.remove("cursor-anel-apertado");

    window.addEventListener("mousemove", mover, { passive: true });
    document.documentElement.addEventListener("mouseleave", sair);
    window.addEventListener("mousedown", apertar);
    window.addEventListener("mouseup", soltar);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-bolinha");
      window.removeEventListener("mousemove", mover);
      document.documentElement.removeEventListener("mouseleave", sair);
      window.removeEventListener("mousedown", apertar);
      window.removeEventListener("mouseup", soltar);
    };
  }, []);

  return (
    <>
      <div ref={anelRef} className="cursor-anel" aria-hidden="true" />
      <div ref={pontoRef} className="cursor-ponto" aria-hidden="true" />
    </>
  );
}
