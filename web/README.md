# tamboPOS · sitio web

La web pública presenta una jornada de trabajo en tamboPOS y permite explorar el producto por rubro. Angular 22 genera una versión HTML estática de cada ruta. El diseño de publicación contempla S3 y CloudFront.

**Estado de la demostración.** El recorrido simula ventas, cobros, boletas y movimientos de inventario. El ingreso público todavía no autentica. Al pulsar **Entrar** con un correo válido y una contraseña, la maqueta borra la clave y responde «Este usuario no existe en el sistema.». No envía las credenciales ni conserva la contraseña.

## Trabajo local

Usa Node 24 o superior. Ejecuta los comandos desde el proyecto web.

| Tarea | Comando | Resultado |
|---|---|---|
| Instalar dependencias | `npm ci` | Prepara el entorno con las versiones del proyecto. |
| Desarrollar | `npm start` | Inicia el servidor en el puerto 4200 con recarga automática. |
| Compilar | `npm run build` | Genera HTML estático para las tres rutas. |
| Revisar la compilación | `npm run preview` | Sirve la versión estática en el puerto 4300. |

## Comportamiento por ruta

| Ruta | Qué comprobar |
|---|---|
| `/` | «Un día» ocupa la pantalla. El visitante elige **Reproducir** o una escena. La marca y **Un día** restablecen la imagen inicial. |
| `/producto` | La vista empieza en Inventario. Siguen Dinero, Tablero, funciones, rubros, preguntas y cierre. **Lo que hace** y **Explorar el producto** llevan a Inventario. **Rubros** y **Preguntas** abren las secciones correspondientes. |
| `/ingresar` | **Iniciar sesión** pide correo y contraseña en dos pasos. **Cambiar** permite corregir el correo. El ingreso con RUT y clave del recorrido pertenece a la caja de demostración. |

Para comprobar el prerenderizado, inicia la vista previa después de compilar. Abre cada ruta directamente en una pestaña y recárgala. Verifica que desde el primer momento aparezca el contenido de esa ruta y que la navegación funcione tanto con teclado como en pantalla táctil.

## Cómo funciona el recorrido

La jornada de Buinzoo va de las 08:00 a las 20:12. Dura **3 min 22 s (202 s)** a velocidad normal. La barra tiene **9 capítulos**. El índice **Escenas** incluye las **15 escenas de operación y la despedida**. En la última entrada, **Más de tamboPOS**, puedes explorar el producto o volver a ver la jornada. Al terminar, las dos opciones quedan visibles.

Puedes elegir una escena, arrastrar la línea de tiempo o cambiar la velocidad entre 0,75× y 2×. Al soltar la barra se reanuda la reproducción si estaba en marcha. Al ocultar la pestaña se pausa.

En **Cambios** → **Devolución** (00:53), puedes elegir el motivo antes de la autorización. Comprueba que la nota de crédito conserve tu elección y que el ejemplo se restablezca al salir de la escena. Las demás acciones de la caja siguen el guion.

| Atajo | Acción |
|---|---|
| Espacio o K | Reproducir o pausar. |
| J o ← · L o → | Retroceder o avanzar 10 segundos. |
| Inicio · Fin | Ir al principio o al final. |
| M | Activar o silenciar la narración. |
| F | Alternar pantalla completa si el navegador lo permite. |
| Esc | Cerrar el panel abierto. |

La portada muestra una caja de Retail. Al reproducir se escucha la narración pregrabada en español de Chile. El reloj de la pista guía la imagen y el texto incluso al silenciarla. Si falla el audio, la jornada sigue con el reloj del navegador y el relato en pantalla. El botón de sonido permite reintentar.

La versión para compartir incluye la narración, los capítulos y tres segundos de portada antes del inicio de la jornada. Su duración total es de **3 min 25 s**.

## Contenido y presentación

La maqueta representa las pantallas de ingreso, caja, cierre de turno, salón, cocina, comandas, gestión, teléfonos y terminal Getnet. El lienzo de 1040 × 660 px se adapta al espacio disponible. El fondo animado del cierre representa los locales como bloques en perspectiva que intercambian señales al sincronizarse.

Cada empresa configura su paleta, tipografías, logotipo, moneda, impuesto, datos de ejemplo, imagen de apertura y narración. Al cambiar de empresa, activa la presentación y los datos del mismo tema. Comprueba el contraste, el encuadre en celular y los nombres de locales y operadores.

El guion define la duración de cada escena en segundos, el inicio de cada capítulo y los instantes de cambio de pantalla y texto. Al editarlo, ajusta la voz y la cámara, actualiza la versión para compartir y verifica la sincronización al saltar desde el índice.
