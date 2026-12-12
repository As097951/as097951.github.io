import type React from "react";
import { existsSync } from "node:fs";
import path from "node:path";
import { links } from "@/conteudo";
import { ArrowDown, FileDown } from "lucide-react";
import { IconeGithub, IconeLinkedin } from "./Icones";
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
          <span className="sr-only">
            {t.nome}, {t.cargoLinha1} {t.cargoLinha2}
          </span>
          <span className="linha" aria-hidden="true">
            <Letras texto={t.cargoLinha1} inicio={0} />
          </span>
          <span className="linha linha-destaque" aria-hidden="true">
            <Letras texto={t.cargoLinha2} inicio={t.cargoLinha1.length} />
            <svg className="sublinhado" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M4 14 C 60 4, 120 18, 180 9 S 270 6, 296 12" pathLength={1} />
            </svg>
          </span>
        </h1>
        <svg className="assinatura" viewBox="0 0 220 70" role="img" aria-label="Idalgo">
          <text x="6" y="52">
            Idalgo
          </text>
        </svg>
        <p className="apresentacao-area entrada" style={{ "--ordem": 3 } as React.CSSProperties}>{t.area}</p>
        <p className="apresentacao-vaga entrada" style={{ "--ordem": 3 } as React.CSSProperties}>{t.vaga}</p>
        <p className="apresentacao-resumo entrada" style={{ "--ordem": 4 } as React.CSSProperties}>{t.resumo}</p>
        <div className="entrada" style={{ "--ordem": 5 } as React.CSSProperties}>
          <div className="acoes">
            <a href="#cases" className="botao botao-principal">
              {t.botoes.verCases}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            {temCurriculo && (
              <a
                className="botao"
                href="/curriculo.pdf"
                download="Curriculo - Gustavo Idalgo.pdf"
                data-evento="curriculo_baixado"
              >
                <FileDown size={16} aria-hidden="true" />
                {t.botoes.curriculoPdf}
              </a>
            )}
            <span className="acoes-divisor" aria-hidden="true" />
            <a
              className="icone-botao"
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.botoes.linkedin} ${t.botoes.novaAba}`}
              title={t.botoes.linkedin}
              data-evento="link_clicado"
              data-destino="linkedin"
            >
              <IconeLinkedin />
            </a>
            <a
              className="icone-botao"
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.botoes.github} ${t.botoes.novaAba}`}
              title={t.botoes.github}
              data-evento="link_clicado"
              data-destino="github"
            >
              <IconeGithub />
            </a>
          </div>
        </div>
      </div>
      <div className="apresentacao-foto">
        {foto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={foto} alt={t.nome} width={320} height={400} />
        ) : (
          <div className="foto-reservada" aria-hidden="true">
            <svg className="monograma" viewBox="0 0 120 80">
              <text x="60" y="60" textAnchor="middle">
                {t.iniciais}
              </text>
            </svg>
          </div>
        )}
      </div>
    </section>
  );
}

// Cada letra entra em sequência (design 14, item 2). O texto lido pelo leitor
// de tela fica no span sr-only do título.
function Letras({ texto, inicio }: { texto: string; inicio: number }) {
  return (
    <>
      {texto.split("").map((letra, i) => (
        <span key={i} className="letra" style={{ "--i": inicio + i } as React.CSSProperties}>
          {letra}
        </span>
      ))}
    </>
  );
}
