import type { Metadata } from "next";
import { Caveat, Inter, JetBrains_Mono } from "next/font/google";
import { BotaoCookies, Medicao } from "@/componentes/Medicao";
import { Topo } from "@/componentes/Topo";
import { obterTextos } from "@/conteudo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Fonte manuscrita só para a assinatura "Idalgo" (design 14).
const caveat = Caveat({
  variable: "--font-assinatura",
  subsets: ["latin"],
  weight: ["500"],
});

// Fonte mono só nos detalhes: datas, números e etiquetas (design 19).
const mono = JetBrains_Mono({
  variable: "--font-mono",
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
// O mesmo vale para as escolhas do painel de acessibilidade.
const scriptPreferencias = `(function(){try{var h=document.documentElement,t=localStorage.getItem("tema"),f=localStorage.getItem("fonte"),e=localStorage.getItem("espaco");if(t==="claro"||t==="escuro")h.setAttribute("data-tema",t);if(f==="grande"||f==="muito-grande")h.setAttribute("data-fonte",f);if(e==="amplo")h.setAttribute("data-espaco",e)}catch(x){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${caveat.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptPreferencias }} />
      </head>
      <body>
        <Topo textos={textos} />
        {children}
        <footer className="rodape">
          <p>{textos.rodape}</p>
          <BotaoCookies rotulo={textos.cookies.preferencias} />
        </footer>
        <Medicao textos={textos.cookies} />
      </body>
    </html>
  );
}
