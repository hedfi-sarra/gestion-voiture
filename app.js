// 1. N-importiw el Modules el lezmin
const http = require("http");           // Bej nasn3ou el server el fizik
const express = require("express");     // El framework mte3 el web
const mongoose = require("mongoose");    // El wassit m3a MongoDB
const path = require("path");           // Bej na3rfou el folders win jeyin

// 2. N-importiw el Config wel Routes
const dbconnection = require("./config/db.json"); // El URL mte3 el base (ex: mongodb://127.0.0.1:27017/...)
const voitureRout = require("./routes/voitureRoutes"); // El files mte3 el URLs mte3 el krahb

// 3. Connection lel Database (MongoDB)

  // Nesta3mlou el URL elli f el file JSON bech n-connectiw
 mongoose.connect("mongodb://127.0.0.1:27017/gestionvoiture") 
    .then(() => {
        console.log("✅ Database connected successfully!");
    })
    .catch((err) => {
        console.log("❌ Database connection error:", err);
    });

// 4. Initialisation mte3 Express
const app = express();

// 5. Configuration mte3 el Views (Twig)
app.set("views", path.join(__dirname, "views")); // Folder el views win n-7ottou el .twig
app.set("view engine", "twig");                  // N9oulou l-express nesta3mlou Twig

// 6. Middlewares
app.use(express.json());       // Bej el server ya9ra el JSON data (req.body)
app.use("/voiture", voitureRout); // Kol ma el user yokteb /voiture f el URL, n-hezouh lel routes mte3na

// 7. Création mte3 el Server HTTP w Socket.io
const server = http.createServer(app); 
const io = require('socket.io')(server); // N-connectiw Socket.io b el server mte3na

// 8. Logic mte3 Socket.io (Real-time)
io.on("connection", (socket) => {
  console.log('A user connected via Socket');

  // Nab3thou msg lel client (Frontend) awel ma y-connecti
  socket.emit('msg', "Bienvenue dans le gestionnaire de voitures !");

  // Nestannaw msg mel client (ex: ki yzid karhba jdida)
  socket.on('new_voiture', (data) => {
    // N-ba3thou el data l-enness el kol (Broadcast)
    io.emit('notification', "Une nouvelle voiture a été ajoutée : " + data.marque);
  });

  // Ki el user y-sakker el page
  socket.on("disconnect", () => {
    console.log('User disconnected');
  });
});

// 9. Start el Server 3la Port 3000
server.listen(3000, () => {
    console.log("🚀 Server is running on http://localhost:3000");
});