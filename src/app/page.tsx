import { BotaoTema } from "@/componentes/BotaoTema";
import { links, obterTextos } from "@/conteudo";

export default function Home() {
  const textos = obterTextos();
  const t = textos.emConstrucao;

  return (
    <>
      <BotaoTema textos={textos.tema} />
      <main
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <div>
          <h1 style={{ fontSize: "2rem" }}>{t.nome}</h1>
          <p style={{ color: "var(--texto-secundario)", marginTop: "0.5rem" }}>
            {t.cargo}
          </p>
          <p style={{ marginTop: "1.5rem" }}>{t.aviso}</p>
          <p style={{ marginTop: "0.5rem" }}>
            <a href={links.linkedin}>{t.linkedin}</a>
          </p>
        </div>
      </main>
    </>
  );
}
