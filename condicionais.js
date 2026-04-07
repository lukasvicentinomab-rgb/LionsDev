//Exercicio 1

let padrao1 = 10
let padrao2 = 50
const number = 99

if (number > padrao1 && number < padrao2){
    console.log("está no intervalo")
}else{
    console.log ("não está no intervalo")
}

//----------------------------------------------------------------------------------------
//Exercicio 2

const produtoEstoque = true
const precoPao = 50
const saldoConta = 60

if (saldoConta >= precoPao && produtoEstoque == true){
    console.log("Compra Aprovada")
}else{
    console.log ("Saldo Insuficiente")
}

//-----------------------------------------------------------------------
//Exercicio
const idade = 15
const titulo = true

if (idade >= 16 && titulo == true){
    console.log("Pode votar")
}else{
    console.log ("Faz o L")
}
//----------------------------------------------------------------------

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.setPrompt('Seu Nome: ');
rl.prompt()

let entradaUsuario = ''

rl.on('line', (input) => {
    entradaUsuario = input.toString()
    console.log("Seu nome é " + entradaUsuario) 
})