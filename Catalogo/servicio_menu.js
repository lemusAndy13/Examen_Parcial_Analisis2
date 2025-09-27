// src/negocio/servicio_menu.js
// Capa de Negocio: reglas para Menú (valida y delega a repositorio).
const repoMenu = require('../datos/repo_menu');
// Listar menú (delegación directa a datos)
function listar() {
 return repoMenu.listar();
}
// Crear ítem con validación básica
function crear(item) {
 const nombreOk = item && typeof item.nombre === 'string' && item.nombre.trim() !== '';
 const precioOk = item && typeof item.precio === 'number';
 if (!nombreOk || !precioOk) {
 throw new Error('Item inválido: requiere nombre y precio numérico');
 }
 return repoMenu.crear({ nombre: item.nombre.trim(), precio: item.precio });
}
module.exports = { listar, crear };