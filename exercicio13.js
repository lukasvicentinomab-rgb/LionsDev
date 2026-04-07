const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})

const dados = [] 

rl.question("Digite seu novo livro: ", (input1) => {
 const livro = (input1);
 dados.push(livro);

  let listaLivros = ['princesa', 'enrolados', 'dicionário']
listaLivros.unshift(livro)

console.log(listaLivros)

rl.question("Digite o nome do livro: ", (input2) => {
let resultado = listaLivros.includes(input2)

if ( resultado == true){
    console.log("Possui")
    rl.close()
}else{
    console.log ("Não Possui")
    rl.close()
}})
})