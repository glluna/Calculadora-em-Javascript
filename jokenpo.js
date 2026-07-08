//Array para a lista de opcoes
const opcoes = ['pedra', 'papel', 'tesoura']

//Jogada do computador Aleatório
function jogadaComputador(){
    return opcoes[Math.floor(Math.random() * opcoes.length)];
}

//Resultado do jogo
function Resultado(jogador, computador){
    if(jogador === computador) return 'empate';

    const jogadorGanha =
      (jogador === 'pedra'&& computador === 'tesoura') ||
      (jogador === 'papel' && computador === 'pedra') ||
      (jogador === 'tesoura' && computador === 'papel');

    return jogadorGanha ? 'jogador' : 'computador';
}

//Exemplo
const jogador = 'tesoura'; 
const computador = jogadaComputador();
const venceu = Resultado(jogador, computador)

console.log({jogador, computador, venceu})