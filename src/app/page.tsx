import { Apresentacao } from "@/componentes/Apresentacao";
import {
  Aprendizados,
  Cases,
  Contato,
  Experiencia,
  Ferramentas,
  Fotos,
  Habilidades,
  Projetos,
} from "@/componentes/Secoes";
import { links, obterTextos } from "@/conteudo";

export default function Home() {
  const textos = obterTextos();

  return (
    <main id="conteudo" className="pagina">
      <Apresentacao textos={textos} />
      <Cases textos={textos.cases} />
      <Habilidades textos={textos.habilidades} />
      <Ferramentas textos={textos.ferramentas} />
      <Fotos textos={textos.fotos} />
      <Projetos textos={textos.projetos} />
      <Aprendizados textos={textos.aprendizados} />
      <Experiencia textos={textos.experiencia} />
      <Contato textos={textos.contato} linkedin={links.linkedin} />
    </main>
  );
}
