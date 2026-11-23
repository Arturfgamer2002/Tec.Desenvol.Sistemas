import { Personagem } from "../characters/Personagem";

export interface Curavel {
  curar(alvo: Personagem, quantidade: number): void;
}

