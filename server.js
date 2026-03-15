const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

function read(file) {
  return JSON.parse(fs.readFileSync(file));
}

function write(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// API endpoints
app.get("/api/products", (req, res) => {
  res.json(read("./database/products.json"));
});

app.get("/api/orders", (req, res) => {
  res.json(read("./database/orders.json"));
});

app.post("/api/order", (req, res) => {
  let orders = read("./database/orders.json");
  orders.push(req.body);
  write("./database/orders.json", orders);
  res.json({ status: "ok" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});