import type { Case, SecaoCase, Textos } from "@/conteudo/pt";

type T = Textos["cases"];

export function idSecao(titulo: string) {
  return titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function Fatos({ fatos }: { fatos: Case["fatos"] }) {
  return (
    <dl className="fatos">
      {fatos.map((f) => (
        <div key={f.rotulo}>
          <dt>{f.rotulo}</dt>
          <dd>{f.valor}</dd>
        </div>
      ))}
    </dl>
  );
}

// Ilustrações simples, sem nenhum print ou dado de empresa (design 18, item 3).
export function Ilustracao({ tipo, t }: { tipo: Case["ilustracao"]; t: T }) {
  if (tipo === "onboarding") {
    return (
      <figure className="ilustracao" aria-label="Antes: muitas telas soltas e o cliente perdido. Depois: um caminho guiado até o primeiro valor.">
        <div className="ilustracao-lado">
          <p className="ilustracao-rotulo">{t.antes}</p>
          <svg viewBox="0 0 220 150" aria-hidden="true">
            <rect x="12" y="14" width="56" height="38" rx="6" />
            <rect x="96" y="6" width="56" height="38" rx="6" />
            <rect x="150" y="62" width="56" height="38" rx="6" />
            <rect x="30" y="92" width="56" height="38" rx="6" />
            <rect x="96" y="104" width="44" height="30" rx="6" />
            <path className="ilustracao-caminho-perdido" d="M40 60 C 90 40, 60 110, 120 80 S 170 30, 110 60 S 70 140, 130 130" />
            <text x="118" y="76" className="ilustracao-interrogacao">?</text>
          </svg>
        </div>
        <div className="ilustracao-lado ilustracao-depois">
          <p className="ilustracao-rotulo">{t.depois}</p>
          <svg viewBox="0 0 220 150" aria-hidden="true">
            <path className="ilustracao-caminho" d="M24 120 L 74 96 L 124 72 L 174 48" />
            <circle cx="24" cy="120" r="9" />
            <circle cx="74" cy="96" r="9" />
            <circle cx="124" cy="72" r="9" />
            <circle className="ilustracao-alvo" cx="190" cy="40" r="14" />
            <path className="ilustracao-check" d="M183 40 l5 5 l10 -11" />
          </svg>
        </div>
      </figure>
    );
  }
  const passos = ["Spec", "IA", "Código", "Medição"];
  return (
    <figure className="ilustracao ilustracao-fluxo" aria-label="Fluxo: spec, IA, código e medição.">
      {passos.map((p, i) => (
        <div key={p} className="fluxo-passo">
          <span className="fluxo-numero">{String(i + 1).padStart(2, "0")}</span>
          <span>{p}</span>
        </div>
      ))}
    </figure>
  );
}

function Blocos({ secao }: { secao: SecaoCase }) {
  return (
    <>
      {secao.blocos.map((b, i) =>
        b.tipo === "paragrafo" ? (
          <p key={i}>{b.texto}</p>
        ) : (
          <ul key={i} className="lista">
            {b.itens.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ),
      )}
    </>
  );
}

export function Secao({ secao, t }: { secao: SecaoCase; t: T }) {
  const id = idSecao(secao.titulo);

  if (secao.tipo === "versoes") {
    const intro = secao.blocos.filter((b) => b.tipo === "paragrafo");
    const lista = secao.blocos.find((b) => b.tipo === "lista");
    const selos = [t.emProducao, t.proximoPasso, t.visao];
    return (
      <section id={id} className="etapa-case">
        <h2>{secao.titulo}</h2>
        {intro[0] && intro[0].tipo === "paragrafo" && <p>{intro[0].texto}</p>}
        {lista && lista.tipo === "lista" && (
          <div className="versoes">
            {lista.itens.map((item, i) => {
              const [nome, ...resto] = item.split(":");
              return (
                <article key={item} className={`versao ${i === 0 ? "versao-atual" : ""}`}>
                  <span className="versao-selo">{selos[i]}</span>
                  <h3>{nome}</h3>
                  <p>{resto.join(":").trim()}</p>
                </article>
              );
            })}
          </div>
        )}
        {intro.slice(1).map((b, i) => (b.tipo === "paragrafo" ? <p key={i}>{b.texto}</p> : null))}
      </section>
    );
  }

  if (secao.tipo === "metricas") {
    const intro = secao.blocos.find((b) => b.tipo === "paragrafo");
    const lista = secao.blocos.find((b) => b.tipo === "lista");
    return (
      <section id={id} className="etapa-case">
        <h2>
          {secao.titulo} <span className="selo-plano">{t.planoNaoMedido}</span>
        </h2>
        {intro && intro.tipo === "paragrafo" && <p>{intro.texto}</p>}
        {lista && lista.tipo === "lista" && (
          <div className="metricas">
            {lista.itens.map((item, i) => (
              <article key={item} className="metrica">
                <span className="metrica-numero">{String(i + 1).padStart(2, "0")}</span>
                <p>{item.replace(/;$|\.$/, "")}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    );
  }

  if (secao.tipo === "aprendizado") {
    return (
      <section id={id} className="etapa-case">
        <h2>{secao.titulo}</h2>
        {secao.blocos.map((b, i) =>
          b.tipo === "paragrafo" ? (
            <blockquote key={i} className="citacao">
              {b.texto}
            </blockquote>
          ) : null,
        )}
      </section>
    );
  }

  return (
    <section id={id} className="etapa-case">
      <h2>{secao.titulo}</h2>
      <Blocos secao={secao} />
    </section>
  );
}

// Capa ilustrada para o card do case na página inicial (design 19, item 1).
export function CapaCase({ tipo }: { tipo: Case["ilustracao"] }) {
  if (tipo === "onboarding") {
    return (
      <svg className="capa-case" viewBox="0 0 220 110" aria-hidden="true">
        <path className="capa-traco" d="M20 90 L 70 70 L 120 50 L 170 30" />
        <circle cx="20" cy="90" r="8" />
        <circle cx="70" cy="70" r="8" />
        <circle cx="120" cy="50" r="8" />
        <circle className="capa-alvo" cx="186" cy="24" r="13" />
        <path className="capa-check" d="M179 24 l5 5 l10 -11" />
      </svg>
    );
  }
  const passos = ["Spec", "IA", "Código", "Medição"];
  return (
    <svg className="capa-case" viewBox="0 0 220 110" aria-hidden="true">
      {passos.map((p, i) => (
        <g key={p} transform={`translate(${8 + i * 53} 30)`}>
          <rect width="46" height="46" rx="10" className={i === 3 ? "capa-alvo-rect" : undefined} />
          <text x="23" y="28" textAnchor="middle">
            {p}
          </text>
        </g>
      ))}
    </svg>
  );
}
