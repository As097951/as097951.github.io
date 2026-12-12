"use client";

import posthog from "posthog-js";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { Textos } from "@/conteudo/pt";

// Medição com PostHog (specs/design.md, seção 6).
// Nada é carregado nem enviado antes de o visitante aceitar os cookies.
// A chave do projeto do PostHog é pública por natureza (vai para o navegador).
const CHAVE_POSTHOG = "phc_wTwhSsRUvGPX25wnPTKmD38Kef3N8DNNuzssKZ7BPLpA";
const HOST_POSTHOG = "https://us.i.posthog.com";
const CHAVE_CONSENTIMENTO = "consentimento";
const EVENTO = "consentimento-mudou";

type Consentimento = "aceito" | "recusado" | null;

function lerConsentimento(): Consentimento {
  try {
    const v = localStorage.getItem(CHAVE_CONSENTIMENTO);
    return v === "aceito" || v === "recusado" ? v : null;
  } catch {
    return null;
  }
}

function assinar(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  return () => window.removeEventListener(EVENTO, avisar);
}

function guardar(valor: Consentimento) {
  try {
    if (valor) localStorage.setItem(CHAVE_CONSENTIMENTO, valor);
    else localStorage.removeItem(CHAVE_CONSENTIMENTO);
  } catch {
    // Sem localStorage, a escolha vale só nesta visita.
  }
  window.dispatchEvent(new Event(EVENTO));
}

let iniciado = false;

function iniciar() {
  if (iniciado) return;
  iniciado = true;
  posthog.init(CHAVE_POSTHOG, {
    api_host: HOST_POSTHOG,
    capture_pageview: "history_change",
    person_profiles: "identified_only",
  });
  // Separa os dados do site dos dados do outro app no mesmo projeto.
  posthog.register({ projeto: "Portfólio" });
}

export function reabrirAvisoDeCookies() {
  guardar(null);
}

export function Medicao({ textos }: { textos: Textos["cookies"] }) {
  // "carregando" no servidor, para o aviso não piscar antes de ler a escolha.
  const consentimento = useSyncExternalStore<Consentimento | "carregando">(
    assinar,
    lerConsentimento,
    () => "carregando",
  );
  const caminho = usePathname();
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    if (consentimento === "aceito") {
      iniciar();
      posthog.opt_in_capturing();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAtivo(true);
    } else if (iniciado) {
      posthog.opt_out_capturing();
      setAtivo(false);
    }
  }, [consentimento]);

  // Abertura de cada case.
  useEffect(() => {
    if (!ativo) return;
    const m = caminho.match(/^\/cases\/([^/]+)/);
    if (m) posthog.capture("case_aberto", { case: m[1] });
  }, [ativo, caminho]);

  // Cliques em links marcados com data-evento (currículo, LinkedIn, GitHub, e-mail).
  useEffect(() => {
    if (!ativo) return;
    function aoClicar(e: MouseEvent) {
      const alvo = (e.target as HTMLElement).closest<HTMLElement>("[data-evento]");
      if (!alvo) return;
      const destino = alvo.dataset.destino;
      posthog.capture(alvo.dataset.evento!, destino ? { destino } : undefined);
    }
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, [ativo]);

  if (consentimento !== null) return null;

  return (
    <div className="aviso-cookies" role="region" aria-label="Cookies">
      <p>{textos.texto}</p>
      <div className="botoes">
        <button type="button" className="botao botao-principal" onClick={() => guardar("aceito")}>
          {textos.aceitar}
        </button>
        <button type="button" className="botao" onClick={() => guardar("recusado")}>
          {textos.recusar}
        </button>
      </div>
    </div>
  );
}

export function BotaoCookies({ rotulo }: { rotulo: string }) {
  return (
    <button type="button" className="link-botao" onClick={reabrirAvisoDeCookies}>
      {rotulo}
    </button>
  );
}
