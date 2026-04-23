const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://product-db:27017/products");

// schema
const Product = mongoose.model("Product", {
  name: String,
  price: Number
});

// routes
app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.send(product);
});

app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.send(products);
});

app.listen(3002, () => {
  console.log("Product Service running on port 3002");
});