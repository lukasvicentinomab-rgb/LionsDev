const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite sua frase ", (input) => {
let frase =(input)



console.log("Item: " + frase.length),
rl.close()
})