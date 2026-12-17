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

app.get("/laptops/:id", (req, res) => {
    console.log("Segundo Ingresa a metodo get por id");
    const id = req.params.id;
    const laptop = { id: Number(id), marca: "Lenovo", procesador: "Intel core i5", memoria: "16 GB", disco: "1 TB" };
    res.send(laptop);
});

app.get("/laptops", (req, res) => {
    console.log("Segundo Ingresa a metodo get");
    const laptops = [
        { id: 1, marca: "Lenovo", procesador: "Intel core i5", memoria: "16 GB", disco: "1 TB" },
        { id: 2, marca: "HP", procesador: "Intel core i7", memoria: "8 GB", disco: "512 GB" },
        { id: 3, marca: "Dell", procesador: "AMD Ryzen 5", memoria: "16 GB", disco: "256 GB" },
        { id: 4, marca: "Asus", procesador: "AMD Ryzen 7", memoria: "32 GB", disco: "1 TB" },
        { id: 5, marca: "Apple", procesador: "Apple M2", memoria: "8 GB", disco: "256 GB" },
    ];
    res.send(laptops);
});

app.put("/laptops/:idParam", (req, res) => {
    const id = req.params.idParam;
    console.log("Id recuperado de url: ", id);
    res.send(req.body);
});

app.delete("/laptops/:id", (req, res) => {
    const id = req.params.id;
    console.log("Objeto eliminado con id: ", id);
    res.status(200).send();
});

app.listen(PUERTO, () => {
    console.log("Servidor listo en el puerto: " + PUERTO);
});