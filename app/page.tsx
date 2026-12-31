import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { CursorTrail } from "@/components/cursor-trail";
import { TintaDerretida } from "@/components/tinta-derretida";
import {
  Contadores,
  OdontogramaESimulador,
  PainelPorDentro,
  PlanosInterativos,
} from "@/components/interativo";

const APP_URL = "https://dnt-gold.vercel.app";

const funcoes = [
  {
    titulo: "Agenda",
    texto:
      "Dia e semana por profissional, com os horários de funcionamento da clínica e de cada pessoa da equipe.",
    icone: "M5 4h14v16H5z M5 9h14 M9 2v4 M15 2v4",
  },
  {
    titulo: "Pacientes e prontuário",
    texto:
      "Cadastro, histórico e odontograma do paciente reunidos, para consultar e registrar sem trocar de tela.",
    icone: "M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6a5.4 5.4 0 0 1 9.3 6C19 16.4 12 21 12 21z",
  },
  {
    titulo: "Financeiro",
    texto:
      "Entradas, saídas e pagamentos dos pacientes organizados, com valores protegidos por senha quando você quiser.",
    icone: "M4 7h16v11H4z M4 10h16 M7 15h4",
  },
  {
    titulo: "Estoque e compras",
    texto:
      "Controle de materiais e lista de compras da clínica; o doutor pede o que precisa sem ver valores.",
    icone: "M4 8l8-4 8 4v8l-8 4-8-4z M4 8l8 4 8-4 M12 12v8",
  },
  {
    titulo: "Protético",
    texto:
      "Laboratórios e pedidos de prótese acompanhados num só lugar, com valores visíveis só para o administrador.",
    icone: "M7 4h10v5a5 5 0 0 1-10 0z M9 20h6 M12 14v6",
  },
  {
    titulo: "Documentos",
    texto:
      "Arquivos da clínica e dos colaboradores em divisórias, com controle de quem pode visualizar cada uma.",
    icone: "M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5",
  },
  {
    titulo: "Exames",
    texto:
      "Radiografias panorâmicas com marcações e camadas editáveis, como apoio à sua análise — nunca diagnóstico automático.",
    icone: "M4 5h16v14H4z M4 15l5-5 4 4 3-3 4 4 M9 9h.01",
  },
  {
    titulo: "Permissões por cargo",
    texto:
      "Recepção, doutor, auxiliar, financeiro e protético veem só o que faz parte da função deles, na tela e no servidor.",
    icone: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z M9 12l2 2 4-4",
  },
];


const perguntas = [
  {
    q: "Preciso instalar alguma coisa?",
    a: "Não. O DNT funciona no navegador, no computador e no celular, com a mesma conta.",
  },
  {
    q: "Serve para clínica-escola?",
    a: "Sim. A clínica-escola tem disciplinas, grupos de alunos e visões próprias para professor e aluno, separadas da clínica comum.",
  },
  {
    q: "Os exames fazem diagnóstico por IA?",
    a: "Não. As marcações na panorâmica são apoio à análise do profissional, com contornos editáveis. Quem diagnostica é você.",
  },
  {
    q: "Cada pessoa da equipe vê tudo?",
    a: "Não. As permissões são por cargo e ajustáveis pelo administrador: quem não tem acesso a uma área nem vê a aba dela.",
  },
];

function Icone({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function Page() {
  return (
    <main>
      <CursorTrail />
      <OrbitHero
        brand="DNT"
        titleLine1="Cuide dos pacientes."
        titleLine2="o DNT cuida do resto."
        subtitle={
          "Agenda, prontuário, financeiro e estudos da sua clínica odontológica\nem um só lugar, sem papelada espalhada e sem se perder na gestão."
        }
        primaryCta="Começar agora"
        secondaryCta="Ver funções"
        primaryHref={APP_URL}
        secondaryHref="#funcoes"
        appHref={APP_URL}
        ringSeconds={46}
      />

      <Contadores />

      <section id="funcoes" className="secao">
        <p className="pill">Funções</p>
        <h2>
          Tudo o que a clínica usa, <em>num só lugar.</em>
        </h2>
        <p className="lead">
          Do agendamento ao pedido protético, cada área conversa com as outras e
          respeita o cargo de quem está usando.
        </p>
        <div className="grade">
          {funcoes.map((f) => (
            <article key={f.titulo} className="cartao">
              <span className="icone">
                <Icone d={f.icone} />
              </span>
              <h3>{f.titulo}</h3>
              <p>{f.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <PainelPorDentro />

      <OdontogramaESimulador />

      <section id="escola" className="secao">
        <p className="pill">Clínica-escola e Estudos</p>
        <h2>
          Para ensinar, aprender <em>e atender.</em>
        </h2>
        <div className="dupla">
          <article className="cartao grande">
            <h3>Clínica-escola</h3>
            <p>
              Disciplinas com link e código de entrada, grupos de alunos e agenda
              só nos dias de aula. O aluno vê apenas os pacientes e horários do
              grupo dele; o professor acompanha os boxes e as chamadas da turma.
            </p>
            <ul>
              <li>Disciplinas e grupos formados</li>
              <li>Visões de professor e aluno separadas</li>
              <li>Paciente atendido pelo grupo, com registro</li>
            </ul>
          </article>
          <article className="cartao grande azul">
            <h3>Estudos</h3>
            <p>
              Aulas animadas de odontologia organizadas por semestre e disciplina,
              com materiais de apoio, progresso salvo e flashcards para revisar.
            </p>
            <ul>
              <li>Trilha de aulas por disciplina</li>
              <li>Materiais de apoio para baixar</li>
              <li>Flashcards de revisão</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="planos" className="secao">
        <p className="pill">Planos</p>
        <h2>
          Preço simples, <em>sem surpresa.</em>
        </h2>
        <p className="lead">
          Mensal ou anual, sem taxa extra na cobrança. Os Estudos já vêm
          inclusos no plano Profissional.
        </p>
        <PlanosInterativos />
      </section>

      <section className="secao faq">
        <p className="pill">Perguntas frequentes</p>
        <h2>
          Antes de <em>começar.</em>
        </h2>
        <div className="perguntas">
          {perguntas.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta-final">
        <TintaDerretida />
        <h2>
          Cuide dos pacientes. <em>o DNT cuida do resto.</em>
        </h2>
        <p>Entre, crie sua clínica e organize agenda, pacientes e financeiro hoje.</p>
        <a className="botao claro" href={APP_URL}>
          Começar agora
        </a>
      </section>

      <footer className="rodape">
        <span>DNT — Gestão odontológica</span>
        <span>by Your Company 2.0</span>
      </footer>
    </main>
  );
}
