import { Personagem } from "./Personagem";

export class Arqueiro extends Personagem {
  public precisao: number;

  constructor(
    nome: string,
    vida: number,
    vidaMaxima: number,
    ataque: number,
    defesa: number,
    precisao: number
  ) {
    super(nome, vida, vidaMaxima, ataque, defesa);

    this.precisao = precisao;
  }

  public calcularChanceAcerto(): number {
    return Math.min(100, 70 + this.precisao);
  }

  
  public override atacar(alvo: Personagem): void {
  if (!this.podeAtacar(alvo)) {
    return;
  }

  const bonusPrecisao = Math.floor(this.precisao / 10);
  const poderAtaque = this.ataque + bonusPrecisao;
  const dano = Math.max(0, poderAtaque - alvo.defesa);

  console.log(`\n${this.nome} dispara uma BAGUETE ÉLFICA!`);
  console.log(`Poder de ataque: ${poderAtaque}`);
  console.log(`Defesa do alvo: ${alvo.defesa}`);
  console.log(`Dano causado: ${dano}`);

  alvo.receberDano(dano);
}

  public override getatacar(alvo: Personagem): void {
  if (!this.podeAtacar(alvo)) {
    return;
  }

  const bonusPrecisao = Math.floor(this.precisao / 10);
  const dano = this.ataque + bonusPrecisao;

  console.log(`\n${this.nome} dispara uma BAGUETE ÉLFICA!`);
  console.log(`Precisão: ${this.precisao}`);
  console.log(`Dano causado: ${dano}`);

  alvo.receberDano(dano);
}

  public override exibirStatus(): void {
    super.exibirStatus();

    console.log(`Precisão: ${this.precisao}`);
    console.log(
      `Chance de acerto: ${this.calcularChanceAcerto()}%`
    );
  }

       equipar(): void {
    console.log(`${this.nome} equipou sua aljava com uma flecha mágica !`);
  }
}
