const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})
rl.question("Qual número você deseja?",(input) =>{
    let numero = parseInt(input)


if (numero % 5 === 0) {
    console.log(`O número ${numero} é divisível por 5.`);
} else {
    console.log(`O número ${numero} não é divisível por 5.`);
}
})
