const arr=[
    {name : "flour", unit : "2 kg", price : 90, stock : {shelf: 10 , godown: 12}},
    {name : "suger", unit : "1 kg", price : 65, stock : {shelf: 8 , godown: 7}},
    {name : "groundnut oil", unit : "500 ml", price : 70, stock : {shelf: 10 , godown: 10}},
    {name : " coconut", unit : "1 pc", price : 40, stock : {shelf: 3 , godown: 15}},
    {name : "ghee", unit : "100 g", price : 50, stock : {shelf: 18 , godown: 10}},
    {name : "rice", unit : "5 kg", price : 300, stock : {shelf: 2 , godown: 3}},
]
const pricelist=document.getElementById("pricelist");
for(const item of arr){
    const al =document.createElement("div");
    al.className="card";
    al.innerHTML=`<h3>${item.name}</h3>
    <p class="price">₹${item.price}</p>`;
    pricelist.appendChild(al);  
}