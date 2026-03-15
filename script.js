async function loadProducts(){
  const res = await fetch("/api/products");
  const products = await res.json();
  const container = document.getElementById("products");

  products.forEach(p=>{
    container.innerHTML += `
    <div class="product" data-category="${p.category}">
      <img src="${p.image}">
      <h3>${p.name}</h3>
      <p>€${p.price}</p>
      <div class="stars">⭐⭐⭐⭐☆</div>
      <button onclick="addToCart('${p.name}',${p.price})">Toevoegen</button>
    </div>
    `;
  });
}

function addToCart(name,price){
  let cart = JSON.parse(localStorage.getItem("cart")||"[]");
  cart.push({name,price});
  localStorage.setItem("cart",JSON.stringify(cart));
  alert("Toegevoegd");
}

function searchProducts(){
  let input = document.getElementById("search").value.toLowerCase();
  const products = document.querySelectorAll(".product");
  products.forEach(p=>{
    let name = p.querySelector("h3").innerText.toLowerCase();
    p.style.display = name.includes(input) ? "block" : "none";
  });
}

function filterProducts(cat){
  const products = document.querySelectorAll(".product");
  products.forEach(p=>{
    if(cat=="all"){p.style.display="block";return;}
    p.style.display = p.dataset.category==cat ? "block" : "none";
  });
}

loadProducts();