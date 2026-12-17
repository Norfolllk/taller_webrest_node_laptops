const express = require("express");
const app = express();
const PUERTO = 3000;

app.use(express.json());

app.use("/laptops", (req, res, next) => {
    console.log("Headers: ", req.headers);
    console.log("Body: ", req.body);
    console.log("Primero Ingresa a middleware");
    next();
});

app.post("/laptops", (req, res) => {
    console.log("Segundo Ingresa a metodo post");
    console.log("Objeto recibido en el body: ", req.body);
    req.body.id = 100;
    res.send(req.body);
});

app.listen(PUERTO, () => {
    console.log("Servidor listo en el puerto: " + PUERTO);
});