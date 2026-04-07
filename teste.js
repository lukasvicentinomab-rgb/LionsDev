const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})



function inputDados(){
    console.clear()
    rl.question('Digite o nome do aluno: ', (inputNome) => {
        const nome = inputNome.trim().toLocaleLowerCase()
        rl.question('Digite a idade do aluno: ', (inputIdade) => {
            const idade = parseInt(inputIdade)
            rl.question('Digite o curso do aluno: ', (inputCurso) => {
                const curso = inputCurso.trim().toLocaleUpperCase()
                rl.question('Digite a nota do Aluno: ', inputNota => {
                    const nota = inputNota
                    cadastrarAluno(nome, idade, curso, nota)
                })
            })
        })
    });

}

function cadastrarAluno(nome, idade, curso, nota) {

    const objetoCadastro = {
        nome: nome,
        idade: idade,
        curso: curso,
        nota: nota
    }

    cadastrados.push(objetoCadastro)

    console.log('cadastro realizado com sucesso!\n\n\n')
    iniciar()
}

function exibirAlunos() {
    console.log('\n\nAlunos Cadastrados:\n\n');
    cadastrados.forEach((momento, index) => {console.log(`Nome: ${momento.nome.charAt(0).toUpperCase() + momento.nome.slice(1)} | Idade: ${momento.idade} | Curso: ${momento.curso} | Nota: ${momento.nota} -- ID: ${index + 1}\n`)})
    //iniciar()
}

function excluirAluno(nome) {

    cadastrados.forEach((momento, index) => {
        if (momento.nome === nome){
            cadastrados.splice(index,1)
            console.log(`Aluno ${nome} excluído com sucesso!`)
            iniciar()
        } else if (cadastrados[index + 1] === undefined && momento.nome !== nome){
            console.log(`Aluno ${nome} não encontrado!`)
            iniciar()
        }
    })
   
}


function consultando(){
    console.clear()
    rl.question('Digite o Nome do aluno que deseja consultar: ', inputname => {
        const nome = inputname.trim().toLocaleLowerCase()

            cadastrados.forEach((momento, index) => {
                if (momento.nome === nome){
                    quantidadeNomesEncontrados += 1
                    console.log(`\nNome: ${momento.nome.charAt(0).toUpperCase() + momento.nome.slice(1)} | Idade: ${momento.idade} | Curso: ${momento.curso} | Nota: ${momento.nota} -- ID: ${index + 1}\n`)
            } else if (index === cadastrados.length - 1 && quantidadeNomesEncontrados === 0){
                rl.question(`Aluno ${inputname} não encontrado, Deseja cadastrar o aluno? \n[1]Sim\n [2]Não`, input =>{
                    const resposta = Number(input)
                    switch (resposta){
                    case 1:
                    inputDados()
                    break;
                    case 2:
                    iniciar()
                    break;
                    default:
                    console.log('Opção inválida!');
                    iniciar()
                    }
                })
            }
        }) 
iniciar()

})

}