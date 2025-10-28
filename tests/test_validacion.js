// Importar la función desde el archivo en src/
const { validarTelefono } = require('../src/script.js');

// Probar distintos valores
console.log("validarTelefono('123456')  " + validarTelefono("123456"));
console.log("validarTelefono('123-456')  " + validarTelefono("123-456"));
console.log("validarTelefono('abc123')  " + validarTelefono("abc123"));
console.log("validarTelefono('')(vacio)  " + validarTelefono(""));
