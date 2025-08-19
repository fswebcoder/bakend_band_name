const express = require("express");
const http = require("http");              // ← Añadir import
const { Server } = require("socket.io");   // ← Añadir import correcto
const path = require("path");
require("dotenv").config();

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on("connection", (client) => {
    console.log(`Nuevo cliente conectado ${client.id}`);
    client.on("disconnect", () => {
        console.log(`Cliente desconectado ${client.id}`);
    });
});

const publicPath = path.resolve(__dirname, "public");
app.use(express.static(publicPath));

server.listen(process.env.PORT, (err) => {  // ← Cambiar app.listen por server.listen
    if (err) throw err;
    console.log(`Server is running on port: ${process.env.PORT}`);
});