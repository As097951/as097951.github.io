import Link from "next/link";
import type { Textos } from "@/conteudo/pt";

export function Cases({ textos }: { textos: Textos["cases"] }) {
  return (
    <section className="secao surgir" aria-labelledby="titulo-cases">
      <h2 id="titulo-cases">{textos.titulo}</h2>
      <div className="grade">
        {textos.itens.map((c) => (
          <article key={c.slug} className="cartao">
            <h3>{c.titulo}</h3>
            <p>{c.resumo}</p>
            <Link href={`/cases/${c.slug}/`} className="link-seta">
              {textos.lerCase}
              <span className="sr-only">: {c.titulo}</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Projetos({ textos }: { textos: Textos["projetos"] }) {
  return (
    <section className="secao surgir" aria-labelledby="titulo-projetos">
      <h2 id="titulo-projetos">{textos.titulo}</h2>
      <div className="grade">
        {textos.itens.map((p) => (
          <article key={p.nome} className="cartao">
            <span className="etiqueta-status">{p.selo}</span>
            <h3>{p.nome}</h3>
            <p>{p.descricao}</p>
            <p className="discreto">{p.tecnologias}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Habilidades({ textos }: { textos: Textos["habilidades"] }) {
  return (
    <section className="secao surgir" aria-labelledby="titulo-habilidades">
      <h2 id="titulo-habilidades">{textos.titulo}</h2>
      <div className="acordeao">
        {textos.areas.map((a) => (
          <details key={a.nome}>
            <summary>{a.nome}</summary>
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
  return (
    <section className="secao surgir" aria-labelledby="titulo-ferramentas">
      <h2 id="titulo-ferramentas">{textos.titulo}</h2>
      <dl className="ferramentas">
        {textos.grupos.map((g) => (
          <div key={g.nome}>
            <dt>{g.nome}</dt>
            <dd>
              <ul className="etiquetas">
                {g.itens.map((i) => (
                  <li key={i}>{i}</li>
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
    <section className="secao surgir" aria-labelledby="titulo-aprendizados">
      <h2 id="titulo-aprendizados">{textos.titulo}</h2>
      <div className="grade">
        <div>
          <h3>{textos.concluidos}</h3>
          <ul className="lista">
            {textos.listaConcluidos.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{textos.emAndamento}</h3>
          <ul className="lista">
            {textos.listaEmAndamento.map((i) => (
              <li key={i}>{i}</li>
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
  linkedin,
}: {
  textos: Textos["contato"];
  linkedin: string;
}) {
  return (
    <section className="secao surgir" aria-labelledby="titulo-contato" id="contato">
      <h2 id="titulo-contato">{textos.titulo}</h2>
      <p>{textos.texto}</p>
      <div className="botoes">
        <a
          className="botao botao-principal"
          href={`mailto:${textos.email}`}
          data-evento="link_clicado"
          data-destino="email"
        >
          {textos.email}
        </a>
        <a
          className="botao"
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          data-evento="link_clicado"
          data-destino="linkedin"
        >
          {textos.linkedin}
        </a>
      </div>
    </section>
  );
}
