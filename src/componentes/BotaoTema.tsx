"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import type { Textos } from "@/conteudo/pt";

type Tema = "claro" | "escuro";

const EVENTO = "tema-mudou";
const consultaEscuro = "(prefers-color-scheme: dark)";

function temaAtual(): Tema {
  const salvo = document.documentElement.getAttribute("data-tema");
  if (salvo === "claro" || salvo === "escuro") return salvo;
  return window.matchMedia(consultaEscuro).matches ? "escuro" : "claro";
}

function assinar(avisar: () => void) {
  const midia = window.matchMedia(consultaEscuro);
  midia.addEventListener("change", avisar);
  window.addEventListener(EVENTO, avisar);
  return () => {
    midia.removeEventListener("change", avisar);
    window.removeEventListener(EVENTO, avisar);
  };
}

export function BotaoTema({ textos }: { textos: Textos["tema"] }) {
  // No servidor o tema é desconhecido; no navegador, vem do <html> ou do aparelho.
  const tema = useSyncExternalStore<Tema | null>(assinar, temaAtual, () => null);

  function alternar() {
    const proximo: Tema = temaAtual() === "escuro" ? "claro" : "escuro";
    document.documentElement.setAttribute("data-tema", proximo);
    try {
      localStorage.setItem("tema", proximo);
    } catch {
      // Sem localStorage, o tema muda só nesta visita.
    }
    window.dispatchEvent(new Event(EVENTO));
  }

  const rotulo =
    tema === "escuro" ? textos.mudarParaClaro : textos.mudarParaEscuro;

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={rotulo}
      title={rotulo}
      className="botao-tema"
    >
      <span className="tema-icones" data-tema-atual={tema ?? "claro"} aria-hidden="true">
        <Sun size={18} className="tema-sol" />
        <Moon size={18} className="tema-lua" />
      </span>
    </button>
  );
}
