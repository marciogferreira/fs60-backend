import { DataTypes } from "sequelize";
import conexao from "../config/conexao.js";

const UsuarioProprietarioModel = conexao.define(
    "UsuarioProprietarioModel",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nome: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
        },
        email: {
            type: DataTypes.STRING(200),
            allowNull: false,
            unique: true
        },
        senha: {
            type: DataTypes.STRING(),
            allowNull: false
        },
        tipo_usuario: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        status: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
        }
    },
    {
        tableName: 'usuarios_proprietarios'
    }
)

export default UsuarioProprietarioModel;