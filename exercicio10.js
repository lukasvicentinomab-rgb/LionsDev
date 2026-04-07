const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


rl.question("Digite o item de verificação: ", (input) => {


let listaConfere = ['azul', 'verde', 'rosa']

let resultado = listaConfere.includes(input)

if ( resultado == true){
    console.log("Possui")
    rl.close()
}else{
    console.log ("Não Possui")
    rl.close()
}})