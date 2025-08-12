import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const MyCart = []
const MyWishlist = []

console.log("Bem-vindo ao carrinho de compras!");

//Itens da Loja
const item1 = await createItem("hotwheels monza", 17.99, 2);
const item2 = await createItem("hotwheels scort", 19.99, 2);

//Adicionei itens ao carrinho
await cartService.addItem(MyCart, item1);
await cartService.addItem(MyCart, item2);

//Removi um item do carrinho
await cartService.removeItem(MyCart, 1);

//Mostrei os itens do carrinho
await cartService.displayCart(MyCart);

//Deletei itens do carrinho
//await cartService.deleteItem(MyCart, item1.name);


await cartService.calculateTotal(MyCart);