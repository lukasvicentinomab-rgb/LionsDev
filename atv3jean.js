
let numeros = [27, 10, 3, 0, 20, 5, 6, 3];


let idade = 22;
numeros.push(idade);


let pares = [];
let impares = [];


for (let num of numeros) {
    if (num % 2 === 0) {

        pares.push(num);
    } else {

        impares.push(num);
    }
}


console.log("Vetor Original (com idade):", numeros);
console.log("Vetor de Pares:", pares);
console.log("Vetor de Ímpares:", impares);