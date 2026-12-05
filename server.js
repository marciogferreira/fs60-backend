import express from 'express'
import UsuarioProprietarioModel from './src/models/UsuarioProprietarioModel.js'
const app = express()

app.get('/', async (request, response) => {

    const dados = await UsuarioProprietarioModel.findAll()
    // UsuarioProprietarioModel.findByPk(1)
    // UsuarioProprietarioModel.findOne({
    //     where: {
    //         email: 'max@gmail.com'
    //     }
    // })
    // UsuarioProprietarioModel.create({
    //     nome: 'Max',
    //     email: 'max@gmail.com'
    // })
    // UsuarioProprietarioModel.update({
    //     nome: 'Max'
    // }, 
    // {
    //     where: {
    //         name: "Max"
    //     }
    // }
    // UsuarioProprietarioModel.destroy(1)
)
    
    return response.json(dados)
})

app.listen(3000, () => {
    console.log("Servidor executando....")
})