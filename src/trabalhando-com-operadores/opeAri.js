// Usando + para concatenar strings e variávei
console.log("Digite sua idade: ");
let idade = parseInt(prompt("Digite sua idade: "));
console.log("Você tem " + idade + " anos.");

// Usando + para relizar soma de números
idade = idade + 6;
console.log("Daqui a 6 anos você terá " + idade + " anos.");

// Usando - para relizar subtração de números
idade = idade - 2;
console.log("A dois anos atrás você tinha " + idade + " anos.");

// Realizando multiplicação de números 
console.log("Digite o numero de colunas: ");
let numero = parseInt(prompt("Digite um número: "));
console.log("Digite o numero de linhas: ");
let numero2 = parseInt(prompt("Digite outro número: "));
console.log("A sala tem " + (numero * numero2) + " assentos.");

// Realizando divisão de números
console.log("Digite o numero de alunos: ");
let alunos = parseInt(prompt("Digite o número de alunos: "));
console.log("Digite o numero de livros: ");
let livros = parseInt(prompt("Digite o número de livros: "));
console.log("Cada aluno terá " + (livros / alunos) + " livros.");

// Realizando resto da divisão de números
console.log("Digite o numero de fatias de pizza: ");
let fatias = parseInt(prompt("Digite o número de fatias de pizza: "));
console.log("Digite o numero de pessoas: ");
let pessoas = parseInt(prompt("Digite o número de pessoas: "));
console.log("Resto da divisão: " + (fatias % pessoas) + " fatias de pizza sobraram.");

// Realizando incremento de números
let contador1 = 5;
contador1++;
console.log("O contador incrementado é: " + contador1);

// Realizando decremento de números
let contador2 = 10;
contador2--;
console.log("O contador decrementado é: " + contador2);

// Realizando operações de atribuição
let contador3 = 15;
contador3 += 5;
console.log(contador3);
contador3 -= 3;
console.log(contador3);
contador3 *= 2;
console.log(contador3);
contador3 /= 4;
console.log(contador3);
contador3 %= 3;
console.log(contador3);