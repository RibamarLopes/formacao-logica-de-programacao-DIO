// Atribuindo valores a variáveis
let numero = "1";
console.log(numero);
console.log(numero == 1);
console.log(numero === 1);
console.log(numero !== 1);

// Comparando valores de variáveis
let marca = "Adidas";
console.log(marca == "Nike");
console.log(marca != "Nike");

// Comparando valores de variáveis com operadores de igualdade e desigualdade
let bloqueado = "123.456.789-00";
let cpf = "987.654.321-00";
let permitido = cpf !== bloqueado;
console.log(permitido);

// Comparando valores de variáveis com operadores de maior e menor
let idadeMinima = 18;
let idadeUsuario = 20;
let permitidoAcesso = idadeUsuario >= idadeMinima;
console.log(permitidoAcesso);

let idadeMaxima = 65;
let idadeUsuario2 = 70;
let permitidoAcesso2 = idadeUsuario2 <= idadeMaxima;
console.log(permitidoAcesso2);
