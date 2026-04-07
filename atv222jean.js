const { ClientRequest } = require("http");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout

})


function notando(){
rl.question('Digite uma nota para ser classificada: ', input => {
    const nota = parseInt(input)

    switch(true){
        case (nota >= 90):
            console.log("A");
            break;
        
        case (nota < 90 && nota >= 80):
            console.log("B");
            break;
        
        case (nota <= 79 && nota >= 70):
            console.log("C");
            break;
        
        case (nota < 69 && nota >= 60):
            console.log("D");
            break;
        
        case (nota < 59):
            console.log("F");
            break;

        default:
            console.log(`Nota Inválida!`);
    }

})
}

notando()