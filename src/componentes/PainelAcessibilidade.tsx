"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { Textos } from "@/conteudo/pt";

// Painel de acessibilidade (specs/design.md, seção 5.4).
// As escolhas ficam no <html> (data-fonte, data-espaco) e no localStorage.

type Fonte = "normal" | "grande" | "muito-grande";
const EVENTO = "acessibilidade-mudou";

function ler() {
  const html = document.documentElement;
  const fonte = (html.getAttribute("data-fonte") as Fonte) || "normal";
  const espaco = html.getAttribute("data-espaco") === "amplo";
  return `${fonte}|${espaco}`;
}

function assinar(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  return () => window.removeEventListener(EVENTO, avisar);
}

function salvar(chave: string, valor: string | null, atributo: string) {
  const html = document.documentElement;
  if (valor) html.setAttribute(atributo, valor);
  else html.removeAttribute(atributo);
  try {
    if (valor) localStorage.setItem(chave, valor);
    else localStorage.removeItem(chave);
  } catch {
    // Sem localStorage, a escolha vale só nesta visita.
  }
  window.dispatchEvent(new Event(EVENTO));
}

export function PainelAcessibilidade({
  textos,
}: {
  textos: Textos["acessibilidade"];
}) {
  const [aberto, setAberto] = useState(false);
  const idPainel = useId();
  const botao = useRef<HTMLButtonElement>(null);
  const estado = useSyncExternalStore(assinar, ler, () => "normal|false");
  const [fonte, espacoTexto] = estado.split("|") as [Fonte, string];
  const espaco = espacoTexto === "true";

  useEffect(() => {
    if (!aberto) return;
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setAberto(false);
        botao.current?.focus();
      }
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  const opcoes: { valor: Fonte; rotulo: string }[] = [
    { valor: "normal", rotulo: textos.fonteNormal },
    { valor: "grande", rotulo: textos.fonteGrande },
    { valor: "muito-grande", rotulo: textos.fonteMuitoGrande },
  ];

  return (
    <div className="acessibilidade">
      <button
        ref={botao}
        type="button"
        className="botao-redondo"
        aria-expanded={aberto}
        aria-controls={idPainel}
        aria-label={textos.abrir}
        title={textos.abrir}
        onClick={() => setAberto((v) => !v)}
      >
        <span aria-hidden="true">Aa</span>
      </button>
      {aberto && (
        <div id={idPainel} className="painel" role="group" aria-label={textos.titulo}>
          <p className="painel-titulo">{textos.titulo}</p>
          <fieldset>
            <legend>{textos.tamanhoFonte}</legend>
            {opcoes.map((o) => (
              <label key={o.valor}>
                <input
                  type="radio"
                  name="fonte"
                  value={o.valor}
                  checked={fonte === o.valor}
                  onChange={() =>
                    salvar("fonte", o.valor === "normal" ? null : o.valor, "data-fonte")
                  }
                />
                {o.rotulo}
              </label>
            ))}
          </fieldset>
          <label className="painel-opcao">
            <input
              type="checkbox"
              checked={espaco}
              onChange={(e) =>
                salvar("espaco", e.target.checked ? "amplo" : null, "data-espaco")
              }
            />
            {textos.espacoLinhas}
          </label>
        </div>
      )}
    </div>
  );
}
