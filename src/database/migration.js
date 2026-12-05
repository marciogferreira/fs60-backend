import conexao from "../config/conexao.js";

// TODO MODEL DEVE SER IMPORTADO ABAIXO
import UsuarioProprietarioModel from "../models/UsuarioProprietarioModel.js";

conexao.sync({ force: false })