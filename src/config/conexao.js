import { Sequelize } from 'sequelize'

const conexao = new Sequelize({
    dialect: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: '1234',
    database: 'lojas_integradas'
})
export default conexao