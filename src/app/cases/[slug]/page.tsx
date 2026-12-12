import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Fatos, Ilustracao, Secao, idSecao } from "@/componentes/Case";
import { TrilhaEtapas } from "@/componentes/TrilhaEtapas";
import { obterTextos } from "@/conteudo";

const textos = obterTextos();

export const dynamicParams = false;

export function generateStaticParams() {
  return textos.cases.itens.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/cases/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = textos.cases.itens.find((i) => i.slug === slug);
  return c ? { title: `${c.titulo} | Gustavo Idalgo`, description: c.resumo } : {};
}

export default async function PaginaCase({ params }: PageProps<"/cases/[slug]">) {
  const { slug } = await params;
  const t = textos.cases;
  const indice = t.itens.findIndex((i) => i.slug === slug);
  const c = t.itens[indice];
  if (!c) notFound();
  const proximo = t.itens[(indice + 1) % t.itens.length];
  const etapas = c.secoes.map((s) => ({ id: idSecao(s.titulo), titulo: s.titulo }));

  return (
    <main id="conteudo" className="pagina pagina-case" data-case={c.slug}>
      <p>
        <Link href="/" className="link-voltar">
          {t.voltar}
        </Link>
      </p>
      <ViewTransition name={`case-${c.slug}`}>
        <article>
          <header className="case-topo">
            <h1>{c.titulo}</h1>
            <p className="case-resumo">{c.resumo}</p>
            <Fatos fatos={c.fatos} />
          </header>
          <Ilustracao tipo={c.ilustracao} t={t} />
          <TrilhaEtapas etapas={etapas} rotulo={t.etapasDoCase} />
          {c.secoes.map((s) => (
            <Secao key={s.titulo} secao={s} t={t} />
          ))}
        </article>
      </ViewTransition>
      <Link href={`/cases/${proximo.slug}/`} className="proximo-case">
        <span className="proximo-rotulo">{t.proximoCase}</span>
        <span className="proximo-titulo">{proximo.titulo}</span>
        <span className="proximo-resumo">{proximo.resumo}</span>
      </Link>
    </main>
  );
}
