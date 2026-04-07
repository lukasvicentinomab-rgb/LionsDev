
let notas = [7.5, 9.2, 5.8, 8.0, 10.0, 6.4, 8.5, 4.2, 9.5, 7.0];


const soma = notas.reduce((acc, nota) => acc + nota, 0);
const media = soma / notas.length;
console.log(`Média das notas: ${media.toFixed(2)}`);


const notaMaisAlta = Math.max(...notas);
const notaMaisBaixa = Math.min(...notas);
console.log(`Nota mais alta: ${notaMaisAlta}`);
console.log(`Nota mais baixa: ${notaMaisBaixa}`);


const notasAcimaDaMedia = notas.filter(nota => nota > media).length;
console.log(`Quantidade de notas acima da média: ${notasAcimaDaMedia}`);


let novaNota = 8.8;
notas.push(novaNota);
console.log("Vetor atualizado:", notas);


const reprovados = notas.filter(nota => nota < 8.0).length;
console.log(`Quantidade de alunos reprovados (nota < 8.0): ${reprovados}`);