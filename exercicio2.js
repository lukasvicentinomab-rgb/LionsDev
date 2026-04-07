
const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const dados = []


rl.question("Digite seu nome: ", (input1) => {
 const nome = parseFloat(input1);
 dados.push(nome);

  rl.question("Digite sua idade ", (input2) => {
 const idade = parseFloat(input2);
 dados.push(idade);
 console.log("Seja muito bem-vindo(a)!");

 const cnh = true

if (cnh == true){
  console.log("Permissão")
}else{
  console.log ("Sem premissão") 
}
rl.close()
})
})