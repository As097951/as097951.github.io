import type React from "react";
import { CodeXml, Sheet, ToggleRight } from "lucide-react";
import coloridos from "./logosColoridos.json";
import {
  siClaude,
  siExpo,
  siGooglegemini,
  siGooglesheets,
  siGoogleslides,
  siHubspot,
  siIntercom,
  siMiro,
  siN8n,
  siNextdotjs,
  siSupabase,
  siTypescript,
  siConfluence,
  siDocker,
  siFigma,
  siGit,
  siGithub,
  siJira,
  siLinear,
  siNewrelic,
  siNotion,
  siPosthog,
  siPostman,
} from "simple-icons";

// Logos do Simple Icons (CC0). Ferramentas sem logo no pacote ficam só com o nome
// (specs/design.md, seção 13).
const logos: Record<string, { path: string; hex: string }> = {
  Linear: siLinear,
  Jira: siJira,
  Confluence: siConfluence,
  Notion: siNotion,
  Figma: siFigma,
  PostHog: siPosthog,
  Postman: siPostman,
  "Git e GitHub": siGit,
  Docker: siDocker,
  "New Relic": siNewrelic,
  "Claude Code": siClaude,
  Miro: siMiro,
  HubSpot: siHubspot,
  Intercom: siIntercom,
  "Google Sheets": siGooglesheets,
  "Google Slides": siGoogleslides,
  Gemini: siGooglegemini,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  Expo: siExpo,
  Supabase: siSupabase,
  n8n: siN8n,
};

// Logos coloridos do pacote "logos" do Iconify (CC0), para marcas que o Simple Icons não tem.
const logosColoridos: Record<string, keyof typeof coloridos> = {
  Slack: "slack-icon",
  Amplitude: "amplitude-icon",
  RudderStack: "rudderstack-icon",
  "Looker Studio": "google-data-studio",
  Antigravity: "antigravity",
  Lovable: "lovable-icon",
  Intercom: "intercom-icon",
  n8n: "n8n-icon",
  Gemini: "google-gemini-icon",
};

// Sem logo em nenhum pacote: ícone de traço com a cor da marca.
const iconesTraco: Record<string, { Icone: typeof Sheet; cor: string }> = {
  Excel: { Icone: Sheet, cor: "#217346" },
  ConfigCat: { Icone: ToggleRight, cor: "#e3584b" },
  Codex: { Icone: CodeXml, cor: "#10a37f" },
};

export function LogoFerramenta({ nome }: { nome: string }) {
  const colorido = logosColoridos[nome];
  if (colorido) {
    const l = coloridos[colorido];
    return (
      <svg
        viewBox={`0 0 ${l.w} ${l.h}`}
        width="16"
        height="16"
        aria-hidden="true"
        focusable="false"
        className="logo-colorido"
        dangerouslySetInnerHTML={{ __html: l.body }}
      />
    );
  }
  const traco = iconesTraco[nome];
  if (traco) {
    const { Icone, cor } = traco;
    return <Icone size={16} aria-hidden="true" color={cor} className="logo-traco" />;
  }
  const logo = logos[nome];
  // Sem logo no pacote: a inicial num quadradinho, para manter o alinhamento.
  if (!logo) {
    return (
      <span className="logo-inicial" aria-hidden="true">
        {nome.charAt(0)}
      </span>
    );
  }
  // Cor da marca (design 20). Marcas muito escuras usam a cor do texto no tema escuro.
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(logo.hex.slice(i, i + 2), 16));
  const escura = 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      focusable="false"
      className={`logo-marca ${escura ? "logo-escura" : ""}`}
      style={{ "--cor-marca": `#${logo.hex}` } as React.CSSProperties}
    >
      <path d={logo.path} fill="currentColor" />
    </svg>
  );
}

export function IconeGithub() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path d={siGithub.path} fill="currentColor" />
    </svg>
  );
}

// O Simple Icons e o Lucide não trazem o logo do LinkedIn; aqui fica um "in" simples.
export function IconeLinkedin() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <text
        x="12"
        y="16.5"
        textAnchor="middle"
        fontSize="11"
        fontWeight="500"
        fontFamily="Inter, system-ui, sans-serif"
        fill="currentColor"
      >
        in
      </text>
    </svg>
  );
}
