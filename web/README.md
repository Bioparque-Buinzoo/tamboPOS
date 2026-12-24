# tamboPOS · sitio web

La portada de tamboPOS y el ingreso se desarrollan en Angular 22. El proyecto genera HTML estático para su publicación en S3 y CloudFront.

> **Inicio de sesión sin conectar.** Todavía no hay proveedor de identidad. El formulario pide correo y contraseña y, al presionar **Entrar**, siempre responde «Este usuario no existe en el sistema.». No envía nada y no guarda la contraseña. Los datos de las pantallas de la portada son ficticios.

## Trabajo local

Usa Node 24 o superior. Ejecuta los comandos desde el proyecto web.

| Tarea | Comando | Resultado |
|---|---|---|
| Instalar dependencias | `npm ci` | Prepara el entorno con las versiones del proyecto. |
| Desarrollar | `npm start` | Inicia el servidor en el puerto 4200 con recarga automática. |
| Compilar | `npm run build` | Genera HTML estático para la portada y el ingreso. |
| Revisar la compilación | `npm run preview` | Sirve la versión estática en el puerto 4300. |

## Comportamiento por ruta

| Ruta | Qué muestra |
|---|---|
| `/` | Portada sin logotipos con el recorrido «Un día de todo el negocio», inventario, dinero, tablero, funciones, rubros, preguntas y cierre. |
| `/ingresar` | El inicio de sesión solicita primero correo y después contraseña. La demostración responde que el usuario no existe. |

## Presentación y recorrido

La maqueta se dibuja en un lienzo de 1040 × 660 px que se adapta al espacio disponible. Simula inicio de sesión, caja, plano del restaurante, cocina, comandas impresas y administración, además de bodega, Finanzas, teléfonos y la aplicación de la máquina Getnet. El fondo de locales se dibuja en Canvas 2D.

En «Un día», la escena permanece fija mientras el visitante se desplaza. El desplazamiento determina la hora, el lugar, el texto y el paso visible en la caja. La altura de cada escena depende del número de pasos. La cámara encuadra la búsqueda, la cuenta, el cobro, el diálogo o el panel lateral según la operación.

## Cambiar de empresa

Configura la paleta, las tipografías, el logotipo y los datos de la empresa en un tema independiente. Activa el diseño y los datos del mismo tema. Comprueba el contraste, los precios y los nombres de los locales en la portada y el ingreso.
