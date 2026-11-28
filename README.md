# Master of Puppies Vet

Administrador de servicios veterinarios desarrollado con Node.js. Permite consultar, agregar, actualizar y eliminar servicios, que se guardan en el archivo `src/data/services.json`.

## Instalación

1. Instala Node.js y npm.
2. Desde la carpeta del proyecto, instala las dependencias:

   ```bash
   npm install
   ```

3. Crea un archivo `.env` a partir de `.env.example`:

   ```bash
   cp .env.example .env
   ```

4. Completa el archivo `.env` con las variables indicadas a continuación.

## Variables de entorno

```env
PORT=8080
NODE_ENV=development
```

- `PORT`: puerto configurado para la aplicación.
- `NODE_ENV`: entorno de ejecución.

Ambas variables son obligatorias. La aplicación valida que tengan un valor al iniciarse. El archivo `.env` es local y no debe subirse al repositorio; `.env.example` muestra las variables necesarias sin sus valores.

## Ejecución

Para ejecutar la aplicación:

```bash
npm start
```

Para ejecutarla en modo desarrollo y reiniciarla cuando cambien los archivos:

```bash
npm run dev
```

Actualmente, `app.js` imprime la lista de servicios. El proyecto todavía no inicia un servidor HTTP.

## Recurso: servicios

Cada servicio tiene los siguientes campos:

| Campo | Descripción |
| --- | --- |
| `id` | Identificador numérico generado automáticamente. |
| `name` | Nombre del servicio. |
| `description` | Descripción del servicio. |
| `duration` | Duración en minutos. |
| `price` | Precio en pesos uruguayos. |
| `category` | Categoría, por ejemplo, Veterinaria o Peluquería. |
| `available` | Disponibilidad: `true` o `false`. |

## Ejemplos de uso

Los métodos son asíncronos, por eso se usa `await`. Los siguientes ejemplos pueden escribirse en `app.js`, después de crear `manager`. Los métodos que modifican servicios guardan los cambios en el archivo JSON.

### Obtener todos los servicios

```js
console.log(await manager.getServices())
```

### Buscar un servicio por ID

```js
console.log(await manager.getServiceById(1))
```

Si no existe, devuelve `null`. El ID debe ser un número.

### Agregar un servicio

```js
const nuevoServicio = {
  name: "Control de salud",
  description: "Revisión general de la mascota.",
  duration: 30,
  price: 1400,
  category: "Veterinaria",
  available: true
}

console.log(await manager.addService(nuevoServicio))
```

Todos esos campos son obligatorios; el ID se genera automáticamente. El resultado contiene el servicio creado en `payload` y el estado en `status`.

### Actualizar un servicio

```js
console.log(await manager.updateService(1, {
  price: 1500,
  available: false
}))
```

Solo se actualizan los campos indicados y no se modifica el ID. Si no existe el servicio, el resultado tiene `payload: null` y `status: "NotOk"`.

### Eliminar un servicio

```js
console.log(await manager.deleteService(1))
```

Si no existe el servicio, el resultado tiene `status: "notOk"` y el mensaje `notFoundService`.

**Importante:** si dejas las llamadas de agregar, actualizar o eliminar en `app.js`, se ejecutarán cada vez que reinicie la aplicación. Coméntalas o elimínalas después de probarlas, especialmente al usar `npm run dev`.
