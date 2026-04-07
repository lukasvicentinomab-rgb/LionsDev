
const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})

const dados =[]
rl.question("Digite seu primeiro produto: ", (input1) => {
        rl.question("Digite o preço do primeiro produto: ", (input2) => {
        const preco1 = parseFloat(input2)
             rl.question("Digite a quantidade do primeiro produto: ", (input3) => {
             const quantidade1 = parseInt(input3)
            
                const produto1 = {
                    nome: input1,
                    qnt: quantidade1,
                    valor: preco1
                }
                dados.push(produto1)
                console.log(dados)

                const dados2 =[]
rl.question("Digite seu segundo produto: ", (input4) => {
        rl.question("Digite o preço do segundo produto: ", (input5) => {
        const preco2 = parseFloat(input5)
             rl.question("Digite a quantidade do segundo produto: ", (input6) => {
             const quantidade2 = parseInt(input6)
            
                const produto2 = {
                    nome: input4,
                    qnt: quantidade2,
                    valor: preco2
                }
                dados.push(produto2)
                console.log(produto2)

                                const dados3 =[]
rl.question("Digite seu terceiro produto: ", (input7) => {
        rl.question("Digite o preço do terceiro produto: ", (input8) => {
        const preco3 = parseFloat(input8)
             rl.question("Digite a quantidade do terceiro produto: ", (input9) => {
             const quantidade3 = parseInt(input9)
            
                const produto3 = {
                    nome: input7,
                    qnt: quantidade3,
                    valor: preco3
                }
                dados.push(produto3)
                console.log(produto3)

                 rl.close()
})
})
})
})
})
})
})
})
})