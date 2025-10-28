Registro de cambios del trabajo practico gcs


Versión	    Fecha	         Ticket	    Descripción	                Responsable
v1.0	    (línea base)	    -	    Versión inicial 	        Peñaloza Mauricio
v1.1	    27/10/2025	    #101	   Validación de teléfono      Peñaloza Mauricio

----------------------------------------------------------------
v1.0
"Versión inicial - Línea base v1.0"
27/10/2025
Peñaloza Mauricio

Elementos de configuración (ECS):
    src/            - Directorio para los archivos fuente.
    src/index.html  - Archivo html para el proyecto, contiene form
    src/script.js   - Archivo js para el proyecto, contiene scripts y está destinado a un cambio


    docs/                       - Directorio para los archivos de documentación
    docs/manual_tecnico.md      - Manual técnico que registra la forma y técnica del funcionamiento del proyecto (cómo funciona)
    docs/manual_usuario.md      - Manual para el usuario sobre el uso de la aplicación del proyecto (como se usa)
    docs/plan_pruebas.md        - Agrega los casos de prueba para el proyecto (como probarlo)
    docs/registro_cambios.md    - "Estás aquí", registra los cambios a lo largo del proyecto, este siendo el n°1 (como evolucionó)
    docs/README.md              - Leeme, en el caso de este proyecto seria una versión recortada de manual_usuario.


    tests/                      - Directorio para las pruebas para el proyecto
    tests/test_validacion.js    - Archivo con las validaciones para el proyecto


    .gitignore  - Archivo de git, agrega los archivos a ignorar en los commits.


Cambios de esta versión:
    Se crearon todos los archivos mencionados en ECS (más arriba).
    Se commiteo hacia el repositorio.
    Se pusheo el tag v1.0.

----------------------------------------------------------------
v1.1
"Version 1.1 - Validacion del campo telefono (ticket #101)"
27/10/2025
Peñaloza Mauricio

Elementos de Configuracion (ECS):
    No se agregaron ni eliminaron ECS.

Cambios de esta versión:
    Se agregó la funcion validarTelefono() a script.js
    Se agrego la validacion de validarTelefono a test_validacion.js
    Se actualizaron:    manual_tecnico.md
                        manual_usuario.md
                        plan_pruebas.md
                        registro_cambios.md
    para reflejar estos cambios.

----------------------------------------------------------------
