let invoice = {
	name: "Ribamar",
    age: 34,
    products: {
    	0: ["mouse", 29.90],
        1: ["Teclado", 129.99],
        2: ["Monitor", "899.99"],
        3: ["CPU", "1500.90"]
    },
    taxes: "98.90"
}

generateInvoice(invoice)

function generateInvoice(invoice){
	console.log(`O comprador é ${invoice.name}`)
    console.log(`A idade é ${invoice.age}`)
    console.log("------------")
    
    for(let index in invoice.products){
    	let [productName, productPrice] = invoice.products[index]
        console.log(`- ${productName}: R$ ${productPrice}`)
    } 
}