import express from "express"

const app = express()
const port = 3333

// Get (informações que o Backend envia para o Frontend), Post (gravação do banco de dados), Put (auteração de informções), Patch (auteração de informções), Delete (deletar né ;-;)

app.get("/", (request, response) => {
    response.send("<h1>Olá, mundo! Sou o backend.</h1>")
})

//Podemos escolher as nossa prorpia porta do computador dentre a 3000, 3333, 5555 e 8080

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}!`)
})