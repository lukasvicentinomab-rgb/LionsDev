const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


const numeroSecreto = Math.floor(Math.random() * 100) + 1;

console.log("--- Jogo de Adivinhação ---");
console.log("Tente adivinhar o número secreto entre 1 e 100.");


function fazerPalpite() {
  rl.question("Qual o seu palpite? ", (entrada) => {
    const palpite = parseInt(entrada);

    
    if (isNaN(palpite)) {
      console.log("Por favor, digite um número válido.");
      return fazerPalpite();
    }

    
    if (palpite === numeroSecreto) {
      
      console.log(`Parabéns! Você acertou. O número era ${numeroSecreto}.`);
      rl.close();
    } else {
      
      if (palpite > numeroSecreto) {
        console.log("Muito alto! Tente novamente.");
      } else {
        console.log("Muito baixo! Tente novamente.");
      }
      
      
      fazerPalpite();
    }
  });
}

fazerPalpite();