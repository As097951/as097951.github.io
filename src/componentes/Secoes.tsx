import Link from "next/link";
import { ViewTransition } from "react";
import {
  Backpack,
  ChartColumn,
  ClipboardList,
  Compass,
  ListChecks,
  Plane,
  Route,
  Search,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";
import { CapaCase } from "./Case";
import { CopiarEmail } from "./CopiarEmail";
import { existsSync } from "node:fs";
import path from "node:path";
import { links } from "@/conteudo";
import { Contatos } from "./Contatos";
import { LogoFerramenta } from "./Icones";

const iconesArea = { Search, Route, ListChecks, ChartColumn, Users, Terminal };
const logosEmpresa: Record<string, string> = {
  Omie: "/logos/omie.png",
  Kamino: "/logos/kamino.png",
};
const iconesEtapa = { Backpack, Trophy, Plane, ClipboardList, Compass };
const temCurriculo = existsSync(path.join(process.cwd(), "public", "curriculo.pdf"));
import type { Textos } from "@/conteudo/pt";

export function Cases({
  textos,
  projetos,
}: {
  textos: Textos["cases"];
  projetos: Textos["projetos"];
}) {
  return (
    <section className="secao" aria-labelledby="titulo-cases" id="cases">
      <h2 id="titulo-cases">{textos.titulo}</h2>
      <div className="rabisco-seta" aria-hidden="true">
        <span>{textos.comecePorAqui}</span>
        <svg viewBox="0 0 120 60">
          <path d="M8 10 C 40 6, 80 14, 96 44" pathLength={1} />
          <path d="M84 40 L 97 46 L 100 32" pathLength={1} />
        </svg>
      </div>
      <div className="bento">
        {textos.itens.map((c, i) => (
          <ViewTransition key={c.slug} name={`case-${c.slug}`}>
          <Link
            href={`/cases/${c.slug}/`}
            className={`bento-card surgir ${i === 0 ? "bento-principal" : ""}`}
          >
            {i === 0 && <span className="bento-rotulo">{textos.destaque}</span>}
            <CapaCase tipo={c.ilustracao} />
            <h3>{c.titulo}</h3>
            <p>{c.resumo}</p>
            <ul className="previa" aria-label="Etapas do case">
              {c.etapas.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            <span className="link-seta" aria-hidden="true">
              {textos.lerCase}
            </span>
          </Link>
          </ViewTransition>
        ))}
        {projetos.itens.map((p) => (
          <article key={p.nome} className="bento-card bento-projeto surgir">
            <span className="bento-rotulo">
              {textos.rotuloProjeto} · {p.selo}
            </span>
            <h3>{p.nome}</h3>
            <p>{p.descricao}</p>
            <p className="discreto">{p.tecnologias}</p>
            <ul className="galeria" aria-label={`Telas do ${p.nome}`}>
              {p.imagens.map((img) => (
                <li key={img.arquivo}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.arquivo} alt={img.descricao} loading="lazy" />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Historia({ textos }: { textos: Textos["historia"] }) {
  return (
    <section className="secao historia secao-dupla" aria-labelledby="titulo-historia">
      <div className="secao-cabecalho">
        <h2 id="titulo-historia">{textos.titulo}</h2>
        <p className="secao-subtitulo">{textos.subtitulo}</p>
      </div>
      <ol className="linha-tempo">
        {textos.etapas.map((e) => (
          <li key={e.ano + e.papel} className="etapa">
            <p className="etapa-ano">
              <IconeEtapa nome={e.icone} />
              <span className="ano-texto">
                {e.ano}
                {e.ano === "Hoje" && (
                  <svg className="rabisco-circulo" viewBox="0 0 200 90" aria-hidden="true">
                    <path d="M30 18 C 90 2, 190 12, 188 46 C 186 82, 40 90, 14 58 C -4 36, 40 12, 120 10" pathLength={1} />
                  </svg>
                )}
              </span>
            </p>
            <div>
              <h3>
                {e.papel}
                {e.onde && (
                  <span className="discreto empresa-nome">
                    {" · "}
                    {logosEmpresa[e.onde] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={logosEmpresa[e.onde]} alt="" width={20} height={20} className="logo-empresa" />
                    )}
                    {e.onde}
                  </span>
                )}
              </h3>
              <p>{e.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function IconeArea({ nome }: { nome: string }) {
  const Icone = iconesArea[nome as keyof typeof iconesArea];
  return Icone ? <Icone size={20} aria-hidden="true" className="icone-area desenho-ao-abrir" /> : null;
}

function IconeEtapa({ nome }: { nome: string }) {
  const Icone = iconesEtapa[nome as keyof typeof iconesEtapa];
  return Icone ? <Icone size={32} strokeWidth={1.5} aria-hidden="true" className="desenho" /> : null;
}

export function Habilidades({ textos }: { textos: Textos["habilidades"] }) {
  return (
    <section className="secao secao-dupla" aria-labelledby="titulo-habilidades">
      <div className="secao-cabecalho">
        <h2 id="titulo-habilidades">{textos.titulo}</h2>
        <p className="secao-subtitulo">{textos.subtitulo}</p>
      </div>
      <div className="acordeao">
        {textos.areas.map((a) => (
          <details key={a.nome}>
            <summary>
              <span className="area-nome">
                <IconeArea nome={a.icone} />
                {a.nome}
              </span>
              <span className="area-destaques" aria-hidden="true">
                {a.destaques}
              </span>
            </summary>
            <ul>
              {a.itens.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Ferramentas({ textos }: { textos: Textos["ferramentas"] }) {
  const todas = textos.grupos.flatMap((g) => g.itens);
  return (
    <section className="secao" aria-labelledby="titulo-ferramentas">
      <h2 id="titulo-ferramentas">{textos.titulo}</h2>
      {/* Faixa decorativa em loop; a lista abaixo é a versão lida pelo leitor de tela. */}
      <div className="faixa" aria-hidden="true">
        <div className="faixa-trilho">
          {[...todas, ...todas].map((f, i) => (
            <span key={i} className="faixa-item">
              <LogoFerramenta nome={f} />
              {f}
            </span>
          ))}
        </div>
      </div>
      <dl className="ferramentas">
        {textos.grupos.map((g) => (
          <div key={g.nome} className="grupo-ferramentas surgir">
            <dt>{g.nome}</dt>
            <dd>
              <ul className="etiquetas">
                {g.itens.map((i) => (
                  <li key={i}>
                    <LogoFerramenta nome={i} />
                    {i}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Fotos({ textos }: { textos: Textos["fotos"] }) {
  // Sem fotos escolhidas, a seção não aparece (specs/requisitos.md 5.4e).
  if (textos.itens.length === 0) return null;
  return (
    <section className="secao surgir" aria-labelledby="titulo-fotos">
      <h2 id="titulo-fotos">{textos.titulo}</h2>
      <div className="grade">
        {textos.itens.map((f) => (
          <figure key={f.arquivo} className="foto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.arquivo} alt={f.descricao} loading="lazy" />
            <figcaption>{f.legenda}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Aprendizados({ textos }: { textos: Textos["aprendizados"] }) {
  return (
    <section className="secao secao-dupla" aria-labelledby="titulo-aprendizados">
      <div className="secao-cabecalho">
        <h2 id="titulo-aprendizados">{textos.titulo}</h2>
        <p className="secao-subtitulo">{textos.subtitulo}</p>
      </div>
      <div className="aprendizados">
        <div className="grupo-cursos">
          <h3 className="rotulo-grupo">{textos.emAndamento}</h3>
          <ul>
            {textos.listaEmAndamento.map((i) => (
              <li key={i} className="cartao-curso cartao-andamento">
                <span className="ponto-andamento" aria-hidden="true" />
                {i}
              </li>
            ))}
          </ul>
        </div>
        <div className="grupo-cursos">
          <h3 className="rotulo-grupo">{textos.concluidos}</h3>
          <ul className="cursos-concluidos">
            {textos.listaConcluidos.map((i) => (
              <li key={i} className="cartao-curso cartao-concluido">
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Experiencia({ textos }: { textos: Textos["experiencia"] }) {
  return (
    <section className="secao surgir" aria-labelledby="titulo-experiencia">
      <h2 id="titulo-experiencia">{textos.titulo}</h2>
      <div className="linha-do-tempo">
        {textos.empresas.map((e) => (
          <div key={e.empresa} className="empresa">
            <h3>
              {e.empresa} <span className="discreto">· {e.descricao}</span>
            </h3>
            {e.cargos.map((c) => (
              <div key={c.cargo} className="cargo">
                <p className="cargo-titulo">
                  <strong>{c.cargo}</strong>
                  <span className="discreto">{c.periodo}</span>
                </p>
                <ul className="lista">
                  {c.itens.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contato({
  textos,
  rotulos,
}: {
  textos: Textos["contato"];
  rotulos: Textos["apresentacao"]["botoes"];
}) {
  return (
    <section className="secao" aria-labelledby="titulo-contato" id="contato">
      <h2 id="titulo-contato">{textos.titulo}</h2>
      <p className="surgir">{textos.texto}</p>
      <div className="surgir" style={{ marginTop: "1.5rem" }}>
        <Contatos
          linkedin={links.linkedin}
          github={links.github}
          email={textos.email}
          curriculo={temCurriculo}
          rotulos={rotulos}
        />
        <CopiarEmail email={textos.email} rotulo={textos.copiar} confirmacao={textos.copiado} />
      </div>
    </section>
  );
}
