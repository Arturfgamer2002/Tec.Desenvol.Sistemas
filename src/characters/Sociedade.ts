import { Personagem } from "./Personagem";
import { Guerreiro } from "./Guerreiro";
import { Arqueiro } from "./Arqueiro";
import { Guardiao } from "./Guardiao";

export function sociedade(): Personagem[] {
  return [
    new Guerreiro("Seu Zé", 100, 100, 12, 10, 15),
    new Guerreiro("Fredo", 90, 90, 15, 7, 10),
    new Guardiao("Samuel", 85, 85, 18, 5, 10),
    new Arqueiro("Diegolas", 110, 110, 10, 14, 25)
  ];
}
