import "dotenv/config"

const requiredVariables = ["PORT", "NODE_ENV"]

for (const variable of requiredVariables) {
    if (!process.env[variable]?.trim()) {
        throw new Error(`Falta la variable de entorno requerida: ${variable}`)
    }
}