async function loadOrders(){

const res = await fetch("/api/orders")

const orders = await res.json()

const list = document.getElementById("orders")

if(list){

orders.forEach(o=>{

list.innerHTML += `
<li>
${o.email} - €${o.total}
</li>
`

})

}

}

async function loadStats(){

const res = await fetch("/api/orders")

const orders = await res.json()

if(document.getElementById("orders")){

document.getElementById("orders").innerText =
"Aantal bestellingen: " + orders.length

let revenue = 0

orders.forEach(o=>{
revenue += o.total
})

document.getElementById("revenue").innerText =
"Totale omzet: €" + revenue

}

}

loadOrders()

loadStats()