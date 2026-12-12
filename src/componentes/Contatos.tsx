import { FileDown, Mail } from "lucide-react";
import { IconeGithub, IconeLinkedin } from "./Icones";

type Props = {
  linkedin: string;
  github: string;
  email?: string;
  curriculo?: boolean;
  rotulos: { linkedin: string; github: string; email: string; curriculo: string; novaAba: string };
};

// Contatos como ícones redondos, com nome para o leitor de tela e dica no mouse.
export function Contatos({ linkedin, github, email, curriculo, rotulos }: Props) {
  return (
    <ul className="icones-contato">
      <li>
        <a
          className="icone-botao icone-principal"
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${rotulos.linkedin} ${rotulos.novaAba}`}
          title={rotulos.linkedin}
          data-evento="link_clicado"
          data-destino="linkedin"
        >
          <IconeLinkedin />
        </a>
      </li>
      <li>
        <a
          className="icone-botao"
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${rotulos.github} ${rotulos.novaAba}`}
          title={rotulos.github}
          data-evento="link_clicado"
          data-destino="github"
        >
          <IconeGithub />
        </a>
      </li>
      {email && (
        <li>
          <a
            className="icone-botao"
            href={`mailto:${email}`}
            aria-label={`${rotulos.email}: ${email}`}
            title={email}
            data-evento="link_clicado"
            data-destino="email"
          >
            <Mail size={20} aria-hidden="true" />
          </a>
        </li>
      )}
      {curriculo && (
        <li>
          <a
            className="icone-botao"
            href="/curriculo.pdf"
            download="Curriculo - Gustavo Idalgo.pdf"
            aria-label={rotulos.curriculo}
            title={rotulos.curriculo}
            data-evento="curriculo_baixado"
          >
            <FileDown size={20} aria-hidden="true" />
          </a>
        </li>
      )}
    </ul>
  );
}
