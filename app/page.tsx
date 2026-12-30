import { OrbitHero } from "@/components/ui/orbit-cards-hero";

const settings = {
  brand: "DNT",
  titleLine1: "Sua clínica",
  titleLine2: "sob controle.",
  subtitle:
    "Agenda, prontuário e financeiro da sua clínica odontológica\nem um só lugar — com confirmações pelo WhatsApp e menos faltas.",
  primaryCta: "Testar grátis",
  secondaryCta: "Ver demonstração",
  ringSeconds: 46,
};

export default function Page() {
  return (
    <main>
      <OrbitHero
        brand={settings.brand}
        titleLine1={settings.titleLine1}
        titleLine2={settings.titleLine2}
        subtitle={settings.subtitle}
        primaryCta={settings.primaryCta}
        secondaryCta={settings.secondaryCta}
        ringSeconds={settings.ringSeconds}
      />
    </main>
  );
}
