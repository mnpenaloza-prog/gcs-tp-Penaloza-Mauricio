Plan de pruebas para las caracteristicas del proyecto gcs-tp-Penaloza-Mauricio

Al ser la unica funcion implementada en el proyecto, solo se testea:

validarTelefono(tel) en script.js

Para testear esta funcion, descrita en manual_tecnico, se le pasan como argumento
multiples (4) cadenas y se evaluan mientras se muestran en consola. El valor esperado
para cada caso es:
validarTelefono(123456)     -> True
validarTelefono(123-456)    -> False
validarTelefono(abc123)     -> False
validarTelefono()           -> False

