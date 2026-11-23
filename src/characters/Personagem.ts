export class Personagem {
  public nome: string;
  protected vida: number;
  protected vidaMaxima: number;
  public ataque: number;
  public defesa: number;

  constructor(
    nome: string,
    vida: number,
    vidaMaxima: number,
    ataque: number,
    defesa: number
  ) {
    
    if (
      vidaMaxima <= 0 ||
      vida < 0 ||
      vida > vidaMaxima ||
      ataque < 0 ||
      defesa < 0
    ) 
    
    this.nome = nome;
    this.vida = vida;
    this.vidaMaxima = vidaMaxima;
    this.ataque = ataque;
    this.defesa = defesa;
  }

  public getvida(): number {
    return this.vida;
  }

  public getvidaMaxima(): number {
    return this.vidaMaxima;
  }
  

public atacar(alvo: Personagem): void {
  if (!this.podeAtacar(alvo)) {
    return;
  }

  const dano = Math.max(0, this.ataque - alvo.defesa);

  console.log(`\n${this.nome} realizou um ataque!`);
  console.log(`Ataque: ${this.ataque}`);
  console.log(`Defesa do alvo: ${alvo.defesa}`);
  console.log(`Dano causado: ${dano}`);

  alvo.receberDano(dano);
}

protected podeAtacar(alvo: Personagem): boolean {

  if (!this.estaVivo()) {
    console.log(`${this.nome} está derrotado e não pode atacar!`);
    return false;
  }

  if (!(alvo instanceof Personagem)) {
    console.log("Alvo inválido!");
    return false;
  }

  if (alvo === this) {
    console.log("Um personagem não pode atacar a si mesmo!");
    return false;
  }

  if (!alvo.estaVivo()) {
    console.log("Este inimigo já foi derrotado!");
    return false;
  }

  return true;
}

public getatacar(alvo: Personagem): void {

  if (!this.podeAtacar(alvo)) {
    return;
  }

  console.log(`\n${this.nome} realizou um ataque comum!`);

  alvo.receberDano(this.ataque);
}

  public receberDano(valor: number): void {
    if (!Number.isFinite(valor) || valor < 0) {
      console.log("Valor de dano inválido!");
      return;
    }

    this.vida = Math.max(0, this.vida - valor);

    console.log(
      `${this.nome} recebeu ${valor} de dano!`
    );

    if (!this.estaVivo()) {
      console.log(`${this.nome} foi derrotado!`);
    }
  }

  public curar(valor: number): void {
    if (!Number.isFinite(valor) || valor < 0) {
      console.log("Valor de cura inválido!");
      return;
    }

    const vidaAnterior = this.vida;

    this.vida = Math.min(
      this.vidaMaxima,
      this.vida + valor
    );

    const vidaRecuperada = this.vida - vidaAnterior;

    console.log(
      `${this.nome} recuperou ${vidaRecuperada} pontos de vida!`
    );
  }

  public estaVivo(): boolean {
    return this.vida > 0;
  }

  public exibirStatus(): void {
    console.log("\n========== STATUS ==========");
    console.log(`Nome: ${this.nome}`);
    console.log(`Vida: ${this.vida}/${this.vidaMaxima}`);
    console.log(`Ataque: ${this.ataque}`);
    console.log(`Defesa: ${this.defesa}`);
    console.log(`Estado: ${this.estaVivo() ? "Vivo" : "Derrotado"}`);
    console.log("============================");
  }
     cura(): void {
    console.log(`${this.nome} restaurou 25 pontos de hp !`);
  }
}
