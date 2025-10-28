Manual tecnico del proyecto gcs-tp-Penaloza-Mauricio

index.html:
    Contiene una <form> con 4 campos <input>, uno de ellos es telefono.
    cada campo tambien posee su propio <label> para el nombre

script.js:
    Contiene la funcion: validarTelefono(tel).
    Esta funcion retorna un valor booleano dependiendo del valor pasado
    a la misma como argumento tel.
    Para hacer esto, la funcion evalua el contenido de tel a traves de 
    la expresion regular ^[0-9]+$ con .test(tel) que evalua que tel 
    contenga 1 o más DIGITOS, de 0 a 9.
    Si alguna de estas caracteristicas no se cumple, devuelve false,
    en cualquier otro caso, devuelve true
    (tambien usa module.exports = {validarTelefono}; para exportar
    un objeto con la funcion validar telefono para publicarla)

test_validacion.js:
    Utiliza {validarTelefono} = require(../src/script.js); para poder
    capturar la funcion publicada por script.js
    despues la usa en una secuencia de console.logs para mostrarlo en
    la consola cuando se testea la funcion.  