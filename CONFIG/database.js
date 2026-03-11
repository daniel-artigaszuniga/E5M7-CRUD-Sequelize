require('dotenv').config()
const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres'
  }
)

async function conectarDB() {
  try {
    await sequelize.authenticate()
    console.log("Conexión a PostgreSQL exitosa")
  } catch (error) {
    console.error("Error conectando a la base de datos:", error)
  }
}

module.exports = { sequelize, conectarDB }