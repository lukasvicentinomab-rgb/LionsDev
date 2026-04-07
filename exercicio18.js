const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})

let tarefas = []

rl.question("Digite a primeira tarefa: ", (input1) => {
 const tarefa1 = (input1);
 tarefas.push(input1)

  rl.question("Digite a segunda tarefa: ", (input2) => {
 const tarefa2 = (input2);
  tarefas.push(input2)

  rl.question("Digite a terceira tarefa: ", (input3) => {
 const tarefa3 = (input3);
 tarefas.push(input3)

   rl.question("Digite a quarta tarefa: ", (input4) => {
 const tarefa4 = (input4);
 tarefas.push(input4)

   rl.question("Digite a quinta tarefa: ", (input5) => {
 const tarefa5 = (input5);
  tarefas.push(input5)

// tarefas.forEach((element) => console.log(element))

console.log("tarefa 1: " + tarefa1)
console.log("tarefa 2: " + tarefa2)
console.log("tarefa 3: " + tarefa3)
console.log("tarefa 4: " + tarefa4)
console.log("tarefa 5: " + tarefa5)
 rl.close()
 })
})
})
})
})