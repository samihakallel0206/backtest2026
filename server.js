//1 import express
const express = require("express");
//3require dotenv
require("dotenv").config();
const cors = require('cors')
// ⬇️  PRODUCTION (Render + Netlify) : décommenter les lignes suivantes
// const corsOptions = {
//   origin: 'https://ton-app.netlify.app', // ← remplacer par l'URL Netlify
//   methods: ['GET', 'POST', 'PUT', 'DELETE'],
//   credentials: true
// }
//2 instance du app
const app = express();
// app.use(cors(corsOptions)) // ← PRODUCTION
app.use(cors())             // ← DEV uniquement (tous domaines autorisés)
//middleware
app.use(express.json()); //bodyparser
//require de la BD et l'appel de la fonction
const connectDB = require("./config/connectDB");
connectDB();

//route test: les serveur est à l'écoute
// app.get("/test", (req, res) => {
//   res.send("c'est juste un test de la route 'test'");
// });
//route principale de la collection User
app.use("/api/auth", require("./routes/auth.route"));
//route pour l'admin (ce que l'admin peut faire)
app.use("/api/users", require("./routes/users.route"));
//route pour gérer les produits
app.use("/api/products", require("./routes/products.route"));

app.use((req, res) => {
  res.send("Api is running")
})

//Port
const PORT = process.env.PORT || 5600;
//serverDB_URI
app.listen(PORT, () => {
  console.log(`Le serveur est à l'écoute sur le port : http://localhost:${PORT}`);
}).on('error', (err) => console.log(err));
