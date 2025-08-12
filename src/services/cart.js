//quais ações meu carrinho pode fazer?

//CASOS DE USO
//1. Adicionar item ao carrinho
async function addItem(userCart, item) {
    userCart.push(item);

}


//2. Remover item do carrinho (diminui um item)
async function removeItem(userCart, index) {
    if (index >= 0 && index < userCart.length) {
        userCart.splice(index, 1);
        console.log(`Item ${index + 1} removido do carrinho.`);
        }
    }


//3. Listar itens do carrinho
async function name(userCart) {
    //retorna os nomes dos itens do carrinho
    return userCart.map(item => item.name);
    
}

//4. Deletar item do carrinho
async function deleteItem(userCart, name) {
    const index = userCart.findIndex(item => item.name === name);
    if (index !== -1) {
        userCart.splice(index, 1);
    }

}
//5. Calcular total do carrinho
async function calculateTotal(userCart) {
    console.log("\n Shopee Cart TOTAL IS:");

    const result = userCart.reduce((total, item) => total + item.subtotal(),
    0);
    console.log(`🛒 Total: ${result}`);
}

//6. Mostrar itens do carrinho
async function displayCart(userCart) {
    console.log("\n Shopee Cart Items:");
    userCart.forEach((item, index) => {
           console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${
            item.quantity
        }x | Subtotal = ${item.subtotal()}`);  
    });

}


export {
    addItem,
    removeItem,
    name,
    deleteItem,
    calculateTotal,
    displayCart
}