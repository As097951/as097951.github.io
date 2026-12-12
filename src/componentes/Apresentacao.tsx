import type React from "react";
import { existsSync } from "node:fs";
import path from "node:path";
import { links } from "@/conteudo";
import type { Textos } from "@/conteudo/pt";

// O botão "Currículo" só aparece quando public/curriculo.pdf existe.
const temCurriculo = existsSync(path.join(process.cwd(), "public", "curriculo.pdf"));

export function Apresentacao({ textos }: { textos: Textos }) {
  const t = textos.apresentacao;
  const foto = textos.fotoPerfil;

  return (
    <section className="apresentacao" aria-labelledby="titulo-apresentacao">
      <div className="apresentacao-texto">
        <p className="apresentacao-nome entrada" style={{ "--ordem": 0 } as React.CSSProperties}>
          {t.saudacao}
        </p>
        <h1 id="titulo-apresentacao" className="apresentacao-cargo">
          <span className="sr-only">{t.nome}, </span>
          <span className="linha entrada" style={{ "--ordem": 1 } as React.CSSProperties}>
            {t.cargoLinha1}
          </span>{" "}
          <span className="linha linha-destaque entrada" style={{ "--ordem": 2 } as React.CSSProperties}>
            {t.cargoLinha2}
          </span>
        </h1>
        <p className="apresentacao-area entrada" style={{ "--ordem": 3 } as React.CSSProperties}>{t.area}</p>
        <p className="apresentacao-vaga entrada" style={{ "--ordem": 3 } as React.CSSProperties}>{t.vaga}</p>
        <p className="apresentacao-resumo entrada" style={{ "--ordem": 4 } as React.CSSProperties}>{t.resumo}</p>
        <div className="botoes entrada" style={{ "--ordem": 5 } as React.CSSProperties}>
          <a
            className="botao botao-principal"
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-evento="link_clicado"
            data-destino="linkedin"
          >
            {t.botoes.linkedin}
            <span className="sr-only"> {t.botoes.novaAba}</span>
          </a>
          {temCurriculo && (
            <a
              className="botao"
              href="/curriculo.pdf"
              download="Curriculo - Gustavo Idalgo.pdf"
              data-evento="curriculo_baixado"
            >
              {t.botoes.curriculo}
            </a>
          )}
          <a
            className="botao"
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            data-evento="link_clicado"
            data-destino="github"
          >
            {t.botoes.github}
            <span className="sr-only"> {t.botoes.novaAba}</span>
          </a>
        </div>
      </div>
      <div className="apresentacao-foto">
        {foto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={foto} alt={t.nome} width={320} height={400} />
        ) : (
          <div className="foto-reservada" aria-hidden="true">
            {t.iniciais}
          </div>
        )}
      </div>
    </section>
  );
}
