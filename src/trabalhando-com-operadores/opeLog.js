// AND (&&) - Retorna true se ambos os operandos forem verdadeiros
let idade = 18;
let possuiCarteira = true;
let podeDirigir = idade >= 18 && possuiCarteira;
console.log(podeDirigir);

// OR (||) - Retorna true se pelo menos um dos operandos for verdadeiro
let idade2 = 16;
let possuiCarteira2 = false;
let podeDirigir2 = idade2 >= 18 || possuiCarteira2;
console.log(podeDirigir2);

// NOT (!) - Inverte o valor lógico do operando
let idade3 = 20;
let possuiCarteira3 = false;
let podeDirigir3 = !(idade3 >= 18 && possuiCarteira3);
console.log(podeDirigir3);