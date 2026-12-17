const express = require("express");
const app = express();
const PUERTO = 3000;

app.use(express.json());

app.listen(PUERTO, () => {
  console.log("Servidor listo en el puerto: " + PUERTO);
});