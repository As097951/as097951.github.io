import { Apresentacao } from "@/componentes/Apresentacao";
import {
  Aprendizados,
  Cases,
  Contato,
  Ferramentas,
  Fotos,
  Habilidades,
  Historia,
} from "@/componentes/Secoes";
import { links, obterTextos } from "@/conteudo";

export default function Home() {
  const textos = obterTextos();

  return (
    <main id="conteudo" className="pagina">
      <Apresentacao textos={textos} />
      <Cases textos={textos.cases} projetos={textos.projetos} />
      <Historia textos={textos.historia} />
      <Habilidades textos={textos.habilidades} />
      <Ferramentas textos={textos.ferramentas} />
      <Fotos textos={textos.fotos} />
      <Aprendizados textos={textos.aprendizados} />
      <Contato textos={textos.contato} linkedin={links.linkedin} />
    </main>
  );
}
