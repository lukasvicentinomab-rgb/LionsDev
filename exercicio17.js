const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})

rl.question("Digite seu usuário: ", (input) => {
const usuario = (input)

rl.question("Digite sua senha: ", (input2) => {
const senha = (input2)

usuarioCorreto = 'admin'
senhaCorreta = 1234


if ( usuarioCorreto == usuario && senhaCorreta == senha){
    console.log("Login realizado com sucesso")
    rl.close()
}else{
    console.log ("Usuário ou senha incorretos")

    rl.close()
}})}
)