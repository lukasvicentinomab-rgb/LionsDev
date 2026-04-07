
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


let prova1 = []
let prova2 = [] 



rl.question("Digite a primeira notas: "), (input) => {

    notas1 = parseFloat(input)
    prova1.push(nota1)

rl.question("Digite a segunda nota: "), (input2) => {

    notas2 = parseFloat(input2)
    prova2.push(nota2)
    
    const media = (prova1[0] + prova2[0]) / 2
    console.log(media)
    media.forEach((element) => console.log(element))
     rl.close()
}}

