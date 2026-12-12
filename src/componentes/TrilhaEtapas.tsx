"use client";

import { useEffect, useState } from "react";

// Trilha fixa no topo do case que marca a etapa visível (design 18, item 2).
export function TrilhaEtapas({
  etapas,
  rotulo,
}: {
  etapas: { id: string; titulo: string }[];
  rotulo: string;
}) {
  const [ativa, setAtiva] = useState(etapas[0]?.id);

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visivel) setAtiva(visivel.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    etapas.forEach((e) => {
      const el = document.getElementById(e.id);
      if (el) observador.observe(el);
    });
    return () => observador.disconnect();
  }, [etapas]);

  return (
    <nav className="trilha" aria-label={rotulo}>
      <ol>
        {etapas.map((e, i) => (
          <li key={e.id}>
            <a href={`#${e.id}`} aria-current={ativa === e.id ? "step" : undefined}>
              <span className="trilha-numero">{String(i + 1).padStart(2, "0")}</span>
              {e.titulo}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
