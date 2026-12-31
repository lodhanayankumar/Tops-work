
let addbtn = document.getElementById("add");
let removebtn = document.getElementById("remove");
let rtext = document.getElementById("delete");
let dbtn = document.getElementById("delbtn");

let itemName = document.getElementById("itemname");
let shelfquantity = document.getElementById("shelfq");

let stockForm = document.getElementById("stock");
let message = document.getElementById("message");

const arr = [
    {name: "flour", unit: "2 kg", price: 90, stock: {shelf: 10, godown: 12}},
    {name: "suger", unit: "1 kg", price: 65, stock: {shelf: 8, godown: 7}},
    {name: "groundnut oil", unit: "500 ml", price: 70, stock: {shelf: 10, godown: 10}},
    {name: "coconut", unit: "1 pc", price: 40, stock: {shelf: 3, godown: 15}},
    {name: "ghee", unit: "100 g", price: 50, stock: {shelf: 18, godown: 10}},
    {name: "rice", unit: "5 kg", price: 300, stock: {shelf: 2, godown: 3}}
];
const pricelist = document.getElementById("pricelist");
render();

function render() {
    pricelist.innerHTML = "";
    if (arr.length === 0) {
        pricelist.innerHTML = "<p>no item left</p>";
        return;
    }

    for (const item of arr) {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>Unit: ${item.unit}</p>
            <p>Shelf Stock: ${item.stock.shelf}</p>
            <p>Godown Stock: ${item.stock.godown}</p>
            <p class="price">₹${item.price}</p>
            ${item.stock.shelf < 5 ? '<span class="low-stock">Low stock</span>':''}`;
        pricelist.appendChild(card);
    }
}
addbtn.addEventListener("click", function () {
    arr.push({
        name: "Sunflower Oil",
        unit: "1 L",
        price: 155,
        stock: {shelf: 5, godown: 15}
    });
    render();
});

removebtn.addEventListener("click", function () {
    arr.pop();
    render();
});

dbtn.addEventListener("click", function () {
    let name = rtext.value.trim().toLowerCase();
    let index = -1;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].name.trim().toLowerCase() === name) {
            index = i;
            break;
        }
    }
    if (index !== -1) {
        arr.splice(index, 1);
        message.textContent = "Item deleted succes";
        render();
    } else {
        message.textContent = "Item not found";
    }
});


stockForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let name = itemName.value.trim().toLowerCase();
    let quantity = Number(shelfquantity.value);

    const item = arr.find(function (product) {
        return product.name.trim().toLowerCase() === name;
    });

    if (item) {
        item.stock.shelf = quantity;
        message.textContent = "Stock updated succes";
        render();
    } else {
        message.textContent = "Item not found!";
    }
    stockForm.reset();
});
