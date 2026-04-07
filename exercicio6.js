const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})

rl.question("Você gosta de café? ", (input) => {
const resposta = (input).trim()


if ( resposta == "sim"){
    console.log("Toma um cafezinho")
    rl.close()
}else{
    console.log ("Toma um chazinho")
    rl.close()
}})