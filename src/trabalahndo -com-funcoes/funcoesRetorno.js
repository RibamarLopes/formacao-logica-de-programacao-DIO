// Funções com retorno
let resultado = soma (5,5);

function soma (num1, num2) {
  let resultado = num1 + num2;
  return resultado;
}

console.log("O resultado é: " + resultado);

function getFirstName(name) {
  return name.split(" ")[0];
}

let firstName = getFirstName("Pablo Henrique Santos");
console.log("O primeiro nome é: " + firstName);