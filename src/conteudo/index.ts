import { pt, type Textos } from "./pt";

export type Idioma = "pt";

const textos: Record<Idioma, Textos> = { pt };

export function obterTextos(idioma: Idioma = "pt"): Textos {
  return textos[idioma];
}

export const links = {
  linkedin: "https://www.linkedin.com/in/gustavo-idalgo",
  github: "https://github.com/gustavo-idalgo",
};
