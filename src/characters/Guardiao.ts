import { Personagem } from "./Personagem";
import { Curavel } from "../interfaces/Curavel";
import { HabilidadeEspecial } from "../interfaces/HabilidadeEspecial";

export class Guardiao extends Personagem
  implements Curavel, HabilidadeEspecial {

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

  public receberDanoProtegido(valor: number): void {
    if (!Number.isFinite(valor) || valor < 0) {
      console.log("Valor de dano inválido!");
      return;
    }

    const danoFinal = Math.max(
      0,
      valor - this.protecaoExtra
    );

    console.log(`Proteção extra: ${this.protecaoExtra}`);
    console.log(`Dano recebido: ${danoFinal}`);

    super.receberDano(danoFinal);
  }

  public usarHabilidadeEspecial(): void {
    if (!this.estaVivo()) {
      console.log(`${this.nome} não pode usar habilidades!`);
      return;
    }

    console.log(
      `${this.nome} utilizou ESCUDO DO RANCHO!`
    );

    // this.curar( "Samuel", 20 );
  }

  
  public override atacar(alvo: Personagem): void {
  if (!this.podeAtacar(alvo)) {
    return;
  }

  const bonusProtecao = Math.floor(this.protecaoExtra / 2);
  const poderAtaque = this.ataque + bonusProtecao;
  const dano = Math.max(0, poderAtaque - alvo.defesa);

  console.log(`\n${this.nome} utiliza GOLPE DO ESCUDO!`);
  console.log(`Poder de ataque: ${poderAtaque}`);
  console.log(`Defesa do alvo: ${alvo.defesa}`);
  console.log(`Dano causado: ${dano}`);

  alvo.receberDano(dano);
}

  public override exibirStatus(): void {
    super.exibirStatus();

    console.log(`Proteção extra: ${this.protecaoExtra}`);
  }


     curar(): void {
    console.log(`${this.nome} restaurou 30 pontos de hp !`);
  }
  
  }
