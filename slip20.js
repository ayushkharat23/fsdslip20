const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const app = express();
// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/userdb");
// Schema
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});
// Model
const User = mongoose.model("User", userSchema);
// Home Route (Form)
app.get("/", (req, res) => {
    res.send(`
        <h2>Login Form</h2>
        <form action="/login" method="POST">
            Email: <input type="text" name="email"><br><br>
            Password: <input type="password" name="password"><br><br>
            <button type="submit">Login</button>
        </form>

        <h2>Register Form</h2>
        <form action="/register" method="POST">
            Name: <input type="text" name="name"><br><br>
            Email: <input type="text" name="email"><br><br>
            Password: <input type="password" name="password"><br><br>
            <button type="submit">Register</button>
        </form>
    `);
});
// Register Route
app.post("/register", async (req, res) => {
    const data = { name, email, password } = req.body;
    await User.insertOne(data)

    res.send("User Registered Successfully");
});

// Login Route
app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });

    if(user) {
        res.send("Login Successful");
    } else {
        res.send("Unauthorized User");
    }
});
// Start Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});