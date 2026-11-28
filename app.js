import path from "node:path"
import "./src/config/env.config.js"
import ServiceManager from "./src/managers/ServiceManager.js"

const DATABASE_NAME = "services.json"
const databasePath = path.join(import.meta.dirname,"src", "data", DATABASE_NAME)
const manager = new ServiceManager(databasePath)

//pruebas de ejecución
console.log({"services": await manager.getServices()})
//console.log(await manager.getServiceById(5))
// const newService = {
//   name: "Desparasitación",
//   description: "Tratamiento para prevenir y eliminar parásitos en la mascota.",
//   duration: 20,
//   price: 800,
//   category: "Veterinaria",
//   available: true
// }

// console.log({"New Service": await manager.addService(newService)})

//console.log({"Deleted": await manager.deleteService(7)})