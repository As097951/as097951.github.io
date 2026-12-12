import Link from "next/link";
import type { Textos } from "@/conteudo/pt";
import { BotaoTema } from "./BotaoTema";
import { PainelAcessibilidade } from "./PainelAcessibilidade";

export function Topo({ textos }: { textos: Textos }) {
  return (
    <>
      <a className="pular" href="#conteudo">
        {textos.pularParaConteudo}
      </a>
      <Link href="/#contato" className="selo">
        <span className="selo-ponto" aria-hidden="true" />
        {textos.selo}
      </Link>
      <div className="controles">
        <PainelAcessibilidade textos={textos.acessibilidade} />
        <BotaoTema textos={textos.tema} />
      </div>
    </>
  );
}
