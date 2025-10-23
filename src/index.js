import express from "express"
import cors from "cors"
import { persons } from "./persons"         

const app = express()
const port = 3333

app.use(cors())


app.get("/", (request, response) => {
  response.json({ message: "As aftas ardem e doem, e as feridas idem." });
})

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}!`)
})