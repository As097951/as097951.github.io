export default function Home() {
  return (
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
        <h1 style={{ fontSize: "2rem", fontWeight: 500 }}>Gustavo Idalgo</h1>
        <p style={{ color: "var(--texto-secundario)", marginTop: "0.5rem" }}>
          Product Manager de SaaS financeiro B2B
        </p>
        <p style={{ marginTop: "1.5rem" }}>Site em construção.</p>
        <p style={{ marginTop: "0.5rem" }}>
          <a href="https://www.linkedin.com/in/gustavo-idalgo">
            Fale comigo no LinkedIn
          </a>
        </p>
      </div>
    </main>
  );
}
