// npm init
// npm i express
// instalar extensão RapidAPI Client
// http://localhost:3000/rota
const express = require('express')
const app = express()
const port = 3000
app.use(express.json())
const fs = require('fs')

//CRUD

app.post("/clientes", (req,res) => {
    const cliente = req.body
    if (!cliente || Object.keys(cliente).length === 0) {
        res.status(400).json({resposta: "Body não preenchido"})
    } else {
        try {
            const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
            bd.push(cliente)
            fs.writeFileSync('bd.json', JSON.stringify(bd), 'utf8')
            res.status(201).json({resposta: "Cliente cadastrado com sucesso!"})
        } catch(error) {
            res.status(500).json({resposta: error.message})
        }
    }    
})

app.get("/clientes", (req, res)=>{
    try{
        const clientes = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
        res.status(200).json(clientes) 
    } catch(error){
        res.status(500).json({resposta: error.message})
    }
})

// Define o parâmetro :id na URL
app.get('/clientes/:id', (req, res) => {
    const { id } = req.params; // Captura o valor do parâmetro
    const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
    const cliente = bd.find((cliente)=> cliente.cpf == id)
    console.log("O cliente foi encontrado!");
    
    res.status(200).json(cliente);
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});


app.listen(port, ()=>{
    console.log("API rodando na porta " + port)
})

