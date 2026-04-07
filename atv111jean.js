const { ClientRequest } = require("http");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout

})

function cinemando(){

rl.question('Digite o gênero do filme escolhido ("ação", "comedia", "terror" ou "animação".): ', input =>{
    const genero = input.trim().toLowerCase()

    switch (genero) {
        case 'ação': 
        console.log(`O Gênero desejado está na sala 1, BOM FILME!`)
        rl.close()
        break;
        case 'comedia': 
        console.log(`O Gênero desejado está na sala 2, BOM FILME!`)
        rl.close()
        break;
        case 'terror': 
        console.log(`O Gênero desejado está na sala 3, BOM FILME!`)
        rl.close()
        break;
        case 'animação': 
        console.log(`O Gênero desejado está na sala 4, BOM FILME!`)
        rl.close()
        break;
        default:
            console.log(`Gênero não encontrado. Verifique as opções válidas`);
            cinemando()
    }
})
}

cinemando()

