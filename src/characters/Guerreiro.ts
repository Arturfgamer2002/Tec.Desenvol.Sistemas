import { Personagem } from "./Personagem";
import { Equipavel } from "../interfaces/Equipavel";
import { HabilidadeEspecial } from "../interfaces/HabilidadeEspecial";

export class Guerreiro extends Personagem
  implements Equipavel, HabilidadeEspecial {

  public forcaExtra: number;
  public equipamento: string = "Nenhum";

  constructor(
    nome: string,
    vida: number,
    vidaMaxima: number,
    ataque: number,
    defesa: number,
    forcaExtra: number
  ) {
    super(nome, vida, vidaMaxima, ataque, defesa);

    this.forcaExtra = forcaExtra;
  }

  public golpePoderoso(): number {
    return this.ataque + this.forcaExtra;
  }

  public equipar(item: string): void {
    if (!item.trim()) {
      console.log("Equipamento inválido!");
      return;
    }

    this.equipamento = item;

    console.log(`${this.nome} equipou: ${item}`);
  }

  public usarHabilidadeEspecial(): void {
    if (!this.estaVivo()) {
      console.log(`${this.nome} não pode usar habilidades!`);
      return;
    }

    console.log(
      `${this.nome} utilizou FÚRIA DO GUERREIRO!`
    );

    console.log(
      `Força de ataque: ${this.golpePoderoso() * 2}`
    );
  }

  public override atacar(alvo: Personagem): void {
  if (!this.podeAtacar(alvo)) {
    return;
  }

  const poderAtaque = this.golpePoderoso();
  const dano = Math.max(0, poderAtaque - alvo.defesa);

  console.log(`\n${this.nome} utiliza GOLPE PODEROSO!`);
  console.log(`Poder de ataque: ${poderAtaque}`);
  console.log(`Defesa do alvo: ${alvo.defesa}`);
  console.log(`Dano causado: ${dano}`);

  alvo.receberDano(dano);
}

  public override exibirStatus(): void {
    super.exibirStatus();

    console.log(`Força extra: ${this.forcaExtra}`);
    console.log(`Equipamento: ${this.equipamento}`);
  }
}


