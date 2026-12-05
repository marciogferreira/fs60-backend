import express from 'express'
import UsuarioProprietarioModel from './src/models/UsuarioProprietarioModel.js'
const app = express()
app.use(express.json())

// http://localhost:3000/
app.get('/', async (request, response) => {
    const dados = await UsuarioProprietarioModel.findAll()    
    return response.json(dados)
})
app.get('/usuarios-proprietarios', async (request, response) => {
    const dados = await UsuarioProprietarioModel.findAll()    
    return response.json(dados)
})
app.post('/usuarios-proprietarios', async (request, response) => {
    const dados = request.body;
    const retorno = await UsuarioProprietarioModel.create(dados);
    return response.json(retorno)
})

app.put('/usuarios-proprietarios/:id', async (request, response) => {
    const dados = request.body;
    const id = request.params.id
    const retorno = await UsuarioProprietarioModel.update(dados, {
        where: {
            id: id
        }
    });
    return response.json(retorno)
})

app.delete('/usuarios-proprietarios/:id', async (request, response) => {
    const id = request.params.id
    const retorno = await UsuarioProprietarioModel.destroy({
        where: {
            id: id
        }
    });
    return response.json(retorno)
})

app.listen(3000, () => {
    console.log("Servidor executando http://localhost:3000")
})