import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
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
  const c = textos.cases.itens.find((i) => i.slug === slug);
  if (!c) notFound();

  return (
    <main id="conteudo" className="pagina pagina-case" data-case={c.slug}>
      <p>
        <Link href="/" className="link-voltar">
          {textos.cases.voltar}
        </Link>
      </p>
      <article>
        <ViewTransition name={`case-${c.slug}`}>
          <h1>{c.titulo}</h1>
        </ViewTransition>
        {c.secoes.map((s) => (
          <section key={s.titulo}>
            <h2>{s.titulo}</h2>
            {s.blocos.map((b, i) =>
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
          </section>
        ))}
      </article>
    </main>
  );
}
