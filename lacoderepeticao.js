for (let i = 0; i < 5; i++){
console.log(i)
;}

//-------------------------------------------------
//while significa enquanto

let horas = 11
while (horas < 12){
    console.log("bom dia")
    horas++
}
//-------------------------------------------------
do{
    console.log("bom dia")
    horas++  // ou horas = horas + 1
}while (horas < 12)
//-------------------------------------------------
// forEach cita os elementos um por um dentro dos []
let horasArr = [11, 12, 13]
horasArr.forEach((element) => console.log(element))



//Exercicio calculadora
const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output : process.stdout
})


rl.question("Digite o número que você deseja ver a tabuada: ", (input1) => {

let number = (input1)
// (inicialização, condição, atualização)
for (let i = 0; i <= 10; i++){
let resultado = number*i
console.log(i+ " x " +number +" = " +resultado)
;}
rl.close()
})

//Exercico Compras
let listaDeCompras = ['Arroz', 'Feijão', 'Macarrão', 'Carne']

for(let i = 0; i < listaDeCompras.length; i++){
console.log("Item: " + listaDeCompras[i])
}
rl.close()
