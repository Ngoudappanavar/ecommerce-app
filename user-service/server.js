const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// FIXED MongoDB connection
mongoose.connect("mongodb://user-db:27017/users")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Mongo Error:", err));

// schema
const User = mongoose.model("User", {
  name: String,
  email: String
});

// routes
app.post("/users", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send(user);
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.send(users);
});

// IMPORTANT: keep server alive
app.listen(3001, () => {
  console.log("🚀 User Service running on port 3001");
});