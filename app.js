const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.json({ mensaje: "Hola soy Dayana desde Express en Docker!", status: "ok" });
});

app.get("/about", (req, res) => {
    res.json({ app: "Express + Docker", version: "1.0.0" });
});

app.get("/api/mensaje", (req, res) => {
    res.json({ mensaje: "Este es un taller básico de Docker" });
});

// NUEVA RUTA SOLICITADA POR EL PROFESOR
app.get("/api/fecha", (req, res) => {
    res.json({ 
        fecha: new Date().toLocaleDateString(),
        hora: new Date().toLocaleTimeString() 
    });
});

// ESTO ES LO QUE MANTIENE EL CONTENEDOR VIVO
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});