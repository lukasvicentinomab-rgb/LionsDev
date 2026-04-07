
const vetorInicial = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


const vetorImpares = [];


for (let i = 0; i < vetorInicial.length; i++) {
    let numero = vetorInicial[i];

    if (numero % 2 !== 0) {
        
        vetorImpares.push(numero);
    }
}

// 5. Imprimir o vetor resultante no console
console.log("Números ímpares encontrados:", vetorImpares);