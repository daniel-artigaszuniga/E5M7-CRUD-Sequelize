const { sequelize, conectarDB } = require('./config/database')
const Producto = require('./models/producto')

async function main() {

  await conectarDB()

  // Sincronizar modelo con la base de datos
  await sequelize.sync()

  console.log("Tabla sincronizada")

  // -------------------------
  // CREATE
  // -------------------------
  const nuevoProducto = await Producto.create({
    nombre: "Laptop",
    precio: 1200.50
  })

  console.log("Producto creado:", nuevoProducto.toJSON())

  // -------------------------
  // READ (todos)
  // -------------------------
  const productos = await Producto.findAll()

  console.log("Lista de productos:")
  productos.forEach(p => console.log(p.toJSON()))

  // -------------------------
  // READ (por ID)
  // -------------------------
  const producto = await Producto.findByPk(1)

  console.log("Producto con ID 1:", producto.toJSON())

  // -------------------------
  // UPDATE
  // -------------------------
  await Producto.update(
    { precio: 1150 },
    { where: { id: 1 } }
  )

  console.log("Producto actualizado")

  // -------------------------
  // DELETE
  // -------------------------
  await Producto.destroy({
    where: { id: 2 }
  })

  console.log("Producto eliminado")

}

main()