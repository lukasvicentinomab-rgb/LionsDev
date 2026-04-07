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

//cinemando()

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

//notando()

function salgadinhando(){
    rl.question('Digite um dos códigos para selecionar um salgadinho "A1", "B2" ou "C3": ', input => {
        const resposta = input.toLocaleUpperCase()
    
        switch(resposta){
            case 'A1':
                console.log("Você escolheu: Batata Chips");
                break;
            
            case 'B2':
                console.log("Você escolheu: Amendoim");
                break;
            
            case 'C3':
                console.log("Você escolheu: Biscoito de Chocolate");
                break;
    
            default:
                console.log('Código inválido. Tente novamente.');
        }
    
    })
    }

//salgadinhando()

//function forma tradicional
/* function nomeDaFunção (parametros ou não) {
    bloco de Código
} */

//function forma moderna
//arrow function
/* const somar = (a,b) => {
    
} */

//ex

//chamar a função
//nomeDaFunção()

function somando (a,b) {
    return a + b
}

const somar = (a,b) => {
    return a + b
}


/* console.log(somar(10,5))

console.log(somando(1,2))
 */
///////////////////////////////////



const readline = require('readline')
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})


const pessoa1 = {
    nome: 'bruno',
    idade: 22,
    curso: 'TI'
}
const pessoa2 = {
    nome: 'carlos',
    idade: 24,
    curso: 'ADM'
}
const pessoa3 = {
    nome: 'eduarda',
    idade: 50,
    curso: 'Enfermagem'
}

const cadastrados = [pessoa1,pessoa2,pessoa3]


const alunosNomes = ['bruno', 'carlos', 'eduarda']

let tentativa = 0


function inputDados(){
    console.clear()
    rl.question('Digite o nome do aluno: ', (inputNome) => {
        const nome = inputNome.trim().toLocaleLowerCase()
        rl.question('Digite a idade do aluno: ', (inputIdade) => {
            const idade = parseInt(inputIdade)
            rl.question('Digite o curso do aluno: ', (inputCurso) => {
                const curso = inputCurso.trim().toLocaleUpperCase()
                cadastrarAluno(nome, idade, curso)
            })
        })
    });

}
function exibirAlunos() {
    console.log('\n\nAlunos Cadastrados:\n\n');
    cadastrados.forEach((momento, index) => {console.log(`Nome: ${momento.nome.charAt(0).toUpperCase() + momento.nome.slice(1)} | Idade: ${momento.idade} | Curso: ${momento.curso} -- ID: ${index + 1}\n`)})
    iniciar()
}

function excluirAluno(nome) {

    cadastrados.forEach((momento, index) => {
        if (momento.nome === nome){
            cadastrados.splice(index,1)
            iniciar()
        }
    })
   
}

function consultando(){
    console.clear()
    rl.question('Digite o Nome do aluno que deseja consultar: ', inputname => {
    const localizacao = alunosNomes.indexOf(inputname)
    if (localizacao !== -1) {
        //arrumar
        console.log(`Aluno ${inputname} encontrado seu numero de cadastro é ${localizacao + 1}\n Deseja Editar? \n [1]Sim\n [2]Não\n.`)
        iniciar()
    } else {
        rl.question(`Aluno ${inputname} não encontrado, Deseja cadastrar o aluno? \n[1]Sim\n [2]Não`, input =>{
            const resposta = Number(input)
            if(resposta === 1){
                inputDados()
            } else if(resposta === 2){
                iniciar()
            } else {
                console.log('Opção inválida!');
                iniciar()
            }
        })

    }

})
}


function iniciar() {
    rl.question('\nDigite o opção desejada:\n "cadastrar"\n "relatorio"\n "excluir"\n "exit"\n "consultar"\n', (input) => {
        switch (input.toLowerCase()) {
        case 'cadastrar':  
            inputDados()
            break;
        case 'relatorio':
            exibirAlunos();
            break;
        case 'excluir':
            rl.question('Digite o nome do aluno a ser excluído: ', (inputNome) => {
                const nome = inputNome.trim().toLocaleLowerCase()
                excluirAluno(nome)
            });
            break;
        case 'consultar':
            consultando();
            break;
        case 'exit':
            rl.close();
            break;
        default:
            if (tentativa < 3) {
            tentativa++
            console.log('Opção inválida. Por favor, escolha "cadastrar", "relatorio" ou "excluir".')
            iniciar()
            } else {
            console.log('Número de tentativas excedido. Encerrando o programa.')
            rl.close()
            }
        }})
}


iniciar()
