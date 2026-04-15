const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(__dirname));


mongoose.connect("mongodb://127.0.0.1:27017/mydatabase")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  age: Number
});

const User = mongoose.model("User", userSchema);


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "server.html"));
});


app.post("/add-user", async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();

    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome</title>

        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial;
          }

          body {
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(-45deg,#2575fc,#6a11cb,#ff6a00,#ff2e63);
            background-size: 400% 400%;
            animation: bg 10s ease infinite;
            color: white;
            padding: 20px;
          }

          @keyframes bg {
            0% {background-position:0% 50%;}
            50% {background-position:100% 50%;}
            100% {background-position:0% 50%;}
          }

          .box {
            width: 100%;
            max-width: 400px;
            text-align: center;
            padding: 25px;
            background: rgba(255,255,255,0.15);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            animation: pop 0.6s ease;
          }

          @keyframes pop {
            from { transform: scale(0.7); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }

          h1 {
            font-size: 22px;
            margin-bottom: 10px;
          }

          p {
            font-size: 14px;
            opacity: 0.9;
          }

          a {
            display: inline-block;
            margin-top: 15px;
            color: white;
            text-decoration: none;
            font-weight: bold;
          }

          @media (max-width: 500px) {
            h1 {
              font-size: 18px;
            }
          }
        </style>

      </head>

      <body>
        <div class="box">
          <h1>👋 Welcome, ${newUser.name}</h1>
          <p>Signup successful 🎉 Your data is Hacking Azan Azam</p>
          <a href="/">← Go Back</a>
        </div>
      </body>
      </html>
    `);

  } catch (err) {
    console.log(err);
    res.send("Server Error ❌");
  }
});


app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});