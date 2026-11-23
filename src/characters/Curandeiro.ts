import { Curavel } from "../interfaces/Curavel";
import { Personagem } from "./Personagem";
import { HabilidadeEspecial } from "../interfaces/HabilidadeEspecial";

export class Curandeiro extends Personagem implements Curavel {
  public protecaoExtra: number;

  constructor(
    nome: string,
    vida: number, 
    vidaMaxima: number,
    ataque: number,
    defesa: number,
    protecaoExtra: number
  ) {
    super(nome, vida, vidaMaxima, ataque, defesa);

    this.protecaoExtra = protecaoExtra;
  }
  
     curar(): void {
    console.log(`${this.nome} restaurou 30 pontos de hp !`);
  }

     especial(): void {
    console.log(`${this.nome} usou seu especial e restaurou 50 pontos de hp e recebeu uma defesa de 25 !`);
  }

}
