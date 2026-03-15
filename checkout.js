async function checkout(){

let cart = JSON.parse(localStorage.getItem("cart") || "[]")

let email = document.getElementById("email").value

let total = 0

cart.forEach(i=>{
total += i.price
})

await fetch("/api/order",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email:email,
items:cart,
total:total
})

})

alert("Bestelling geplaatst")

localStorage.removeItem("cart")

window.location.href="index.html"

}