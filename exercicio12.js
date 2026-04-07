const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})

const dados = []


rl.question("Digite seu nome: ", (input1) => {
 const nome = (input1);
 dados.push(nome);

  rl.question("Digite sua idade: ", (input2) => {
 const idade = parseFloat(input2);
 dados.push(idade);

  rl.question("Digite seu curso: ", (input3) => {
 const curso = (input3);
 dados.push(curso);
 
 console.log("Seja muito bem-vindo(a)!");
 
 let listaAlunos = ['Cesar', 'Marcos', 'Jonas']
listaAlunos.unshift(nome)

console.log(listaAlunos)
 rl.close()
 })
})
})
