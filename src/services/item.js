//CASOS DE USO DOS ITENS
//1. Criar item com subtotal calculado
async function createItem(name, price, quantity) {
 return {
        name,
        price,
        quantity,
        subtotal:(MyCart) => price * quantity,
    };
}

export default createItem;