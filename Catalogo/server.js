// src/server.js
/**
 * Punto de ARRANQUE del servidor HTTP.
 * Mantener este archivo pequeño: solo importa la app
(Express) y la levanta en un puerto.
 */
const app = require('./app');
// Toma el puerto desde variables de entorno (ej. producción)o usa 3000 por defecto en local.
const PORT = process.env.PORT || 3000;
/**
 * app.listen(puerto, callback)
 * - Empieza a escuchar peticiones HTTP en el puerto
indicado.
 * - El callback se ejecuta una vez que el servidor quedó listo.
 */
app.listen(PORT, () => {
 console.log(`Cafeteria API listening on port ${PORT}`);
});