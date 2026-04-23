const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://order-db:27017/orders");

// schema
const Order = mongoose.model("Order", {
  userId: String,
  productId: String
});

// routes
app.post("/orders", async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.send(order);
});

app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.send(orders);
});

app.listen(3003, () => {
  console.log("Order Service running on port 3003");
});