import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { obterTextos } from "@/conteudo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const textos = obterTextos();

export const metadata: Metadata = {
  title: textos.meta.titulo,
  description: textos.meta.descricao,
};

// Aplica o tema salvo antes da primeira pintura, para não piscar
// (node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md).
const scriptTema = `(function(){try{var t=localStorage.getItem("tema");if(t==="claro"||t==="escuro")document.documentElement.setAttribute("data-tema",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
