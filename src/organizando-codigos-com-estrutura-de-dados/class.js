class formaDeBolo {
	constructor(sabor, tamanho, preco) {
		this.sabor = sabor;
		this.tamanho = tamanho;
		this.preco = preco;
	}
    escrever() {
        console.log(`O sabor do bolo é ${this.sabor}, o tamanho é ${this.tamanho} e o preço é R$${this.preco}`);
    }
}