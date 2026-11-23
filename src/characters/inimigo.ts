import { Personagem } from "./Personagem";

export function criarInimigos(): Personagem[] {
  return [
    new Personagem(
      "Fiscal de Preços - Rede Alfa",
      100,
      100,
      18,
      5
    ),

    new Personagem(
      "Operador de Ofertas - Rede Ômega",
      140,
      140,
      22,
      8
    ),

    new Personagem(
      "Gerente do Caos",
      180,
      180,
      26,
      12
    ),

    new Personagem(
      "Balrog do Boleto",
      300,
      300,
      35,
      15
    )
  ];
}
