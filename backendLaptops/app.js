const express = require("express");
const app = express();
const port = 3000;

let laptops = [
    { id: 1, marca: "HP", procesador: "Intel Core i5", memoria: "8 GB", disco: "512 GB SSD" },
    { id: 2, marca: "Dell", procesador: "Intel Core i7", memoria: "16 GB", disco: "1 TB SSD" },
    { id: 3, marca: "Lenovo", procesador: "AMD Ryzen 5", memoria: "8 GB", disco: "512 GB SSD" },
    { id: 4, marca: "Asus", procesador: "Intel Core i9", memoria: "32 GB", disco: "1 TB SSD" },
    { id: 5, marca: "Acer", procesador: "Intel Core i3", memoria: "8 GB", disco: "256 GB SSD" }
];
let siguienteId = 6;


app.use('/laptops', (req, res, next) => {
    console.log("Ingresa a funcion Middleware para validar tokens y permisos");
    next();
});

app.use(express.json());


app.post('/laptops', (req, res) => {
    console.log("Ingresa a creacion de objeto Laptop");
    console.log("Body recibido: ", req.body);
    if (!req.body?.marca) {
        return res.status(400).send({ error: "Faltan datos requeridos" });
    }
    req.body.id = siguienteId++;
    laptops.push(req.body);
    res.send(req.body);
});


app.get('/laptops/:id', (req, res) => {
    const id = req.params.id;
    console.log("Consultar laptop por id");
    const laptopEncontrada = laptops.find(laptop => laptop.id == id);
    if (laptopEncontrada) {
        console.log("laptop encontrada: ", laptopEncontrada);
        res.send(laptopEncontrada);
    } else {
        return res.status(404).send({ error: "Laptop no encontrada" });
    }
});


app.get('/laptops', (req, res) => {
    console.log("Consultar todas las laptops");
    console.log("laptops encontradas: ", laptops);
    res.send(laptops);
});


app.put('/laptops/:id', (req, res) => {
    const id = req.params.id;
    console.log("Actualizar laptop por id");
    console.log("ID recibido por URL: ", id);
    const laptopEncontrada = laptops.find(laptop => laptop.id == id);
    if (!req.body?.marca) {
        return res.status(400).send({ error: "Faltan datos requeridos" });
    }
    if (laptopEncontrada) {
        laptopEncontrada.marca = req.body.marca;
        laptopEncontrada.procesador = req.body.procesador;
        laptopEncontrada.memoria = req.body.memoria;
        laptopEncontrada.disco = req.body.disco;
        res.send(req.body); // Retorna el mismo JSON recibido
    } else {
        return res.status(404).send({ error: "Laptop no encontrada" });
    }
});


app.delete('/laptops/:id', (req, res) => {
    const id = req.params.id;
    console.log("Eliminar laptop por id: ", id);
    const laptopEncontrada = laptops.find(laptop => laptop.id == id);
    if (laptopEncontrada) {
        laptops = laptops.filter(laptop => laptop.id != id);
        res.status(200).end();
    } else {
        return res.status(404).send({ error: "Laptop no encontrada" });
    }
});


app.listen(port, () => {
    console.log("Servidor escuchando en http://localhost:" + port);
});