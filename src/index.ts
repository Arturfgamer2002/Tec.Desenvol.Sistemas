/*
https://leosouzasenac.github.io/UC4-26-1M/senhor-dos-mercados-ii/
*/

import { sociedade } from "./characters/Sociedade";
import { Guerreiro } from "./characters/Guerreiro";
import { Arqueiro } from "./characters/Arqueiro";
import { Guardiao } from "./characters/Guardiao";
import * as rl from "readline-sync"
import { Personagem } from "./characters/Personagem";
import { Curavel } from "./interfaces/Curavel";
import { Equipavel } from "./interfaces/Equipavel";


// function aplicarCura(
//   personagem: Curavel,
//   quantidade: number
// ): void {
//   personagem.curar(quantidade);
// }

function equiparItem(
  personagem: Equipavel,
  item: string
): void {
  console.log("\n===== TESTANDO EQUIPAMENTO =====");

  personagem.equipar(item);
}

// let jogarNovamente = true;

//   while (jogarNovamente) {
//     console.clear();

//     console.log("======================================");
//     console.log("          A SOCIEDADE");
//     console.log("       O SERVIDOR DA PERDIÇÃO");
//     console.log("======================================");

//     // Cada aventura recebe personagens novos.
//     const sociedade = criarSociedade();
//     const inimigos = criarInimigos();
//   }

  console.log("\n==================================");
  console.log("       A SOCIEDADE - RPG");
  console.log("    Senhor dos Mercados II");
  console.log("==================================");

  console.log("\n========== MENU PRINCIPAL ==========");
  console.log("1 - Ver membros da Sociedade");
  console.log("2 - Consultar personagem");
  console.log("3 - Atacar inimigo");
  console.log("0 - Sair do jogo");
  console.log("====================================");

      const opcao = rl.question("Escolha uma opção: 1,2,3 ou 0");

      switch (opcao) {
        case "1":
          listarPersonagens
          break;
        case "2":
          consultarPersonagem
        case "0":
          console.log("\nSeu Zé: A Sociedade nunca será esquecida!");
          break;

        default:
          console.log("\nOpção inválida! Tente novamente.");
      }

console.log("\n===== CONSELHO DO CÓDIGO =====");

  const ze = sociedade[0] as Guerreiro;
  
  equiparItem(ze, "Facão de Cortar Salame");

  ze.usarHabilidadeEspecial();

  console.log("\nGolpe poderoso de Seu Zé:");
  console.log(ze.golpePoderoso());

  const diegolas = sociedade[2] as Arqueiro;

  console.log("\nChance de acerto de Diegolas:");
  console.log(`${diegolas.calcularChanceAcerto()}%`);

  const samuel = sociedade[3] as Guardiao;

  console.log("\nSamuel recebe 30 de dano:");
  samuel.receberDanoProtegido(30);
  
  samuel.receberDano(30);

  // aplicarCura( "Samuel", 20);
  samuel.usarHabilidadeEspecial();
 
  samuel.exibirStatus();

  console.log("\n===== STATUS FINAL =====");

  ze.exibirStatus();
  samuel.exibirStatus();

  console.log("\n===== INICIANDO O RPG =====");

function consultarPersonagem(personagem: Personagem[]): void{
  
  listarPersonagens(personagem)

  const resposta = rl.question(
    "\nDigite o número do personagem (0 para voltar): "
  );

  if (resposta.trim() === "0") return;

  const i = Number(resposta) - 1;

  if (!Number.isInteger(i) || i < 0 || i >= personagem.length) {
    console.log("\nPersonagem não encontrado!");
    return;
  }

  personagem[i].exibirStatus();
}

function realizarAtaque(personagens: Personagem[]): void{

  console.log("\n====== ESCOLHA SEU HERÓI ======");

  personagens.forEach((personagem, i) => {
    console.log(
      `${i + 1} - ${personagem.nome} (${personagem.estaVivo() ? "Vivo" : "Derrotado"})`
    );
  });

  const escolha = rl.question("\nQuem vai atacar? ");

  const i = Number(escolha) - 1;

  if (!Number.isInteger(i) || i < 0 || i >= personagens.length) {
    console.log("\nHerói não encontrado!");
    return;
  }

  console.log("\n====== INIMIGOS ======");

   const fiscal = new Personagem(
    "Fiscal de Preços",
    200,
    200,
    8,
    4
  );
  
  const inimigos: Personagem[] = [fiscal];

  console.log("\n==================================");
  console.log("  A SOCIEDADE ESTÁ EM PERIGO!");
  console.log("==================================");

  console.log("\nUm Fiscal de Preços bloqueou a passagem!"); 

  inimigos.forEach((inimigo, i) => {
    console.log(
      `${i + 1} - ${inimigo.nome} | Vida: ${inimigo.getvida}/${inimigo.getvidaMaxima}`
    );
  });

  const escolhaInimigo = rl.question("\nQuem será atacado? ");

  const indiceInimigo = Number(escolhaInimigo) - 1;

  if (
    !Number.isInteger(indiceInimigo) ||
    indiceInimigo < 0 ||
    indiceInimigo >= inimigos.length
  ) {
    console.log("\nInimigo não encontrado!");
    return;
  }

  const heroi = personagens[i];
  const inimigo = inimigos[indiceInimigo];

  console.log("\n===== INÍCIO DO ATAQUE =====");

  heroi.atacar(inimigo);

  console.log("\n===== STATUS DO INIMIGO =====");
  inimigo.exibirStatus();
}

interface ProgressoAventura {
  combatesIniciados: number;
  vitorias: number;
  derrotas: number;
  heroiFinal: string | null;
} 

type ResultadoCombate = "vitoria" | "derrota" | "retirada";

function lerOpcao(mensagem: string): number {
  const resposta = rl.question(mensagem);
  const opcao = Number(resposta);

  return Number.isInteger(opcao) ? opcao : -1;
}

function listarPersonagens(personagens: Personagem[]): void {
  console.log("\n========== SOCIEDADE ==========");

  personagens.forEach((personagem, indice) => {
    console.log(
      `${indice + 1} - ${personagem.nome} | ` +
      `Vida: ${personagem.getvida}/${personagem.getvidaMaxima} | ` +
      `Estado: ${personagem.estaVivo() ? "Vivo" : "Derrotado"}`
    );
  });

  console.log("===============================");
}

function escolherHeroi(
  personagens: Personagem[]
): Personagem | null {
  listarPersonagens(personagens);
  console.log("0 - Voltar");

  const opcao = lerOpcao("\nEscolha seu herói: ");

  if (opcao === 0) return null;

  if (opcao < 1 || opcao > personagens.length) {
    console.log("Opção inválida!");
    return null;
  }

  const heroi = personagens[opcao - 1];

  if (!heroi) {
    console.log("Personagem não encontrado!");
    return null;
  }

  if (!heroi.estaVivo()) {
    console.log(`${heroi.nome} está derrotado e não pode lutar!`);
    return null;
  }

  console.log(`\n${heroi.nome} foi escolhido!`);
  return heroi;
}

function possuiHabilidadeEspecial(
  personagem: Personagem
): personagem is Personagem & {
  usarHabilidadeEspecial: () => void;
} {
  return (
    "usarHabilidadeEspecial" in personagem &&
    typeof personagem.usarHabilidadeEspecial === "function"
  );
}

function combater(
  heroi: Personagem,
  inimigo: Personagem
): ResultadoCombate {
  console.log("\n==================================");
  console.log(`          ${inimigo.nome}`);
  console.log("==================================");

  while (heroi.estaVivo() && inimigo.estaVivo()) {
    console.log(`\n${heroi.nome}: ${heroi.getvida} de vida`);
    console.log(`${inimigo.nome}: ${inimigo.getvida} de vida`);

    console.log("\n1 - Atacar");
    console.log("2 - Habilidade especial");
    console.log("3 - Ver status");
    console.log("0 - Voltar ao menu");

    const opcao = lerOpcao("\nEscolha uma ação: ");

    let realizouAcao = false;

    switch (opcao) {
      case 1:
        heroi.atacar(inimigo);
        realizouAcao = true;
        break;

      case 2:
        if (possuiHabilidadeEspecial(heroi)) {
          heroi.usarHabilidadeEspecial();
          realizouAcao = true;
        } else {
          console.log("Este herói não possui habilidade especial.");
        }
        break;

      case 3:
        console.log("\n========== HERÓI ==========");
        heroi.exibirStatus();

        console.log("\n========== INIMIGO ==========");
        inimigo.exibirStatus();
        break;

      case 0:
        console.log("\nVocê recuou do combate.");
        return "retirada";

      default:
        console.log("Opção inválida!");
    }

    if (
      realizouAcao &&
      heroi.estaVivo() &&
      inimigo.estaVivo()
    ) {
      console.log(`\n${inimigo.nome} está contra-atacando!`);
      inimigo.atacar(heroi);
    }
  }

  if (!heroi.estaVivo()) {
    console.log(`\n${heroi.nome} foi derrotado!`);
    return "derrota";
  }

  console.log(`\n${inimigo.nome} foi derrotado!`);
  return "vitoria";
}

function exibirJornada(
  progresso: ProgressoAventura,
  proximoInimigo: number,
  totalInimigos: number
): void {
  console.log("\n========== JORNADA ==========");
  console.log(`Herói utilizado: ${progresso.heroiFinal ?? "Nenhum"}`);
  console.log(`Combates iniciados: ${progresso.combatesIniciados}`);
  console.log(`Vitórias: ${progresso.vitorias}`);
  console.log(`Derrotas: ${progresso.derrotas}`);
  console.log(`Inimigos restantes: ${totalInimigos - proximoInimigo}`);
  console.log("=============================");
}

function exibirDesfecho(
  progresso: ProgressoAventura
): void {
  console.log("\n");
  console.log("==========================================");
  console.log("          SERVIDOR DA PERDIÇÃO");
  console.log("==========================================");

  console.log("\nO Balrog do Boleto caiu!");
  console.log("O Servidor da Perdição foi desativado.");
  console.log("O Cupom Único está protegido!");

  console.log("\n========== RESULTADO FINAL ==========");
  console.log(`Herói da batalha final: ${progresso.heroiFinal}`);
  console.log(`Combates iniciados: ${progresso.combatesIniciados}`);
  console.log(`Vitórias: ${progresso.vitorias}`);
  console.log(`Derrotas: ${progresso.derrotas}`);
  console.log("Resultado: VITÓRIA DA SOCIEDADE!");
  console.log("=====================================");

  console.log("\nA Terra dos Mercados está salva!");
}

export function iniciarMenu(
  personagens: Personagem[],
  inimigos: Personagem[]
): boolean {
  let continuar = true;
  let heroiEscolhido: Personagem | null = null;
  let proximoInimigo = 0;

  const progresso: ProgressoAventura = {
    combatesIniciados: 0,
    vitorias: 0,
    derrotas: 0,
    heroiFinal: null
  };

  while (continuar) {
    console.log("\n==================================");
    console.log("      A BATALHA PELAS DUAS REDES");
    console.log("==================================");
    console.log("1 - Ver Sociedade");
    console.log("2 - Escolher herói");
    console.log("3 - Enfrentar próximo inimigo");
    console.log("4 - Ver jornada");
    console.log("0 - Sair");

    const opcao = lerOpcao("\nEscolha seu destino: ");

    switch (opcao) {
      case 1:
        listarPersonagens(personagens);
        break;

      case 2:
        heroiEscolhido = escolherHeroi(personagens);
        break;

      case 3: {
        if (!heroiEscolhido) {
          console.log("\nEscolha um herói antes de lutar!");
          break;
        }

        if (!heroiEscolhido.estaVivo()) {
          console.log("\nEste herói foi derrotado. Escolha outro!");
          heroiEscolhido = null;
          break;
        }

        const inimigo = inimigos[proximoInimigo];

        if (!inimigo) {
          console.log("\nTodos os inimigos foram derrotados!");
          break;
        }

        if (!inimigo.estaVivo()) {
          console.log("\nEste inimigo já foi derrotado.");
          break;
        }

        progresso.combatesIniciados++;
        progresso.heroiFinal = heroiEscolhido.nome;

        const resultado = combater(heroiEscolhido, inimigo);

        if (resultado === "vitoria") {
          progresso.vitorias++;
          proximoInimigo++;

          console.log("\nPróximo confronto desbloqueado!");
     } else if (resultado === "derrota") {
  progresso.derrotas++;
  heroiEscolhido = null;

  const existemHeroisVivos = personagens.some(
    personagem => personagem.estaVivo()
  );

  if (!existemHeroisVivos) {
    console.log("\n==================================");
    console.log("          FIM DE JOGO");
    console.log("==================================");

    console.log("Toda a Sociedade foi derrotada.");
    console.log("O Servidor da Perdição permanece ativo.");

    console.log("\n========== RESULTADO ==========");
    console.log(`Combates iniciados: ${progresso.combatesIniciados}`);
    console.log(`Vitórias: ${progresso.vitorias}`);
    console.log(`Derrotas: ${progresso.derrotas}`);
    console.log("===============================");

    console.log("\n1 - Tentar novamente");
    console.log("0 - Encerrar o jogo");

    const opcaoDerrota = lerOpcao("\nEscolha: ");

    return opcaoDerrota === 1;
  }

  console.log("\nEscolha outro herói para continuar a aventura.");
}
      }

      case 4:
        exibirJornada(
          progresso,
          proximoInimigo,
          inimigos.length
        );
        break;

      case 0:
        console.log("\nA Sociedade agradece sua jornada!");
        continuar = false;
        break;

      default:
        console.log("\nOpção inválida! Tente novamente.");
    }

    // Todos os inimigos foram derrotados: encerra a aventura.
    if (proximoInimigo === inimigos.length) {
      exibirDesfecho(progresso);

      console.log("\n1 - Iniciar uma nova aventura");
      console.log("0 - Encerrar o jogo");

      const opcaoFinal = lerOpcao("\nQual será seu destino? ");

      if (opcaoFinal === 1) {
        console.log("\nPreparando uma nova jornada...");
        return true;
      }

      console.log("\nObrigado por jogar A Sociedade!");
      return false;
    }
  }

  return false;
}