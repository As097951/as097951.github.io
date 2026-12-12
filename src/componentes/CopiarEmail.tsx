"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

// Microinteração: copiar o e-mail com confirmação (design 14, item 6).
export function CopiarEmail({
  email,
  rotulo,
  confirmacao,
}: {
  email: string;
  rotulo: string;
  confirmacao: string;
}) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Sem acesso à área de transferência, o link de e-mail continua funcionando.
    }
  }

  return (
    <button type="button" className="copiar-email" onClick={copiar} data-copiado={copiado}>
      <span className="copiar-icone" aria-hidden="true">
        {copiado ? <Check size={16} /> : <Copy size={16} />}
      </span>
      <span>{email}</span>
      <span className="copiar-status" aria-live="polite">
        {copiado ? confirmacao : <span className="sr-only">{rotulo}</span>}
      </span>
    </button>
  );
}
