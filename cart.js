let cart = JSON.parse(localStorage.getItem("cart") || "[]")

const list = document.getElementById("cart")

let total = 0

cart.forEach((item,index)=>{

total += item.price

list.innerHTML += `
<li>
${item.name} - €${item.price}
<button onclick="removeItem(${index})">Verwijder</button>
</li>
`

})

list.innerHTML += `<h3>Totaal: €${total.toFixed(2)}</h3>`

function removeItem(i){

cart.splice(i,1)

localStorage.setItem("cart",JSON.stringify(cart))

location.reload()

}