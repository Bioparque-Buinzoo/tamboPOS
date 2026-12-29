# Tema y marca de tamboPOS

**Cómo se ve tamboPOS y cómo adaptarlo a otra empresa** · actualizado el 29 de diciembre de 2026 · Uso interno de Desarrollo

La interfaz de tamboPOS mantiene el mismo orden de trabajo al cambiar de empresa. La paleta, las tipografías y los datos se adaptan sin mover el total, las acciones de pago ni los controles de acceso.

| Capa | Responsabilidad | Qué cambia por empresa |
|---|---|---|
| Composición | Distribución, jerarquía, controles del recorrido y ubicación de **Iniciar sesión**. | Se mantiene la estructura. |
| Variables de diseño | Nombres que describen una función, como `--fondo-oscuro`, `--acento` o `--app-primario`. | Se mantienen los nombres y se adaptan los valores. |
| Tema de empresa | Identidad, paleta, tipografía, moneda, impuesto, portada, guion y datos de ejemplo. | Se ajusta al contexto de operación. |

Los componentes toman los colores de las variables de diseño. El tema proporciona nombres de locales, precios y textos comerciales.

## Reglas que se mantienen con cualquier empresa

1. **Composición de la portada.** «Un día» ocupa la pantalla en `/`. Sobre la imagen inicial van la cabecera, el titular y **Reproducir**. Abajo quedan la línea de tiempo y los controles. La despedida ofrece **Explorar el producto** y **Volver a ver**. En `/producto` se recorren las secciones claras de inventario, dinero y tablero, las funciones sobre fondo oscuro, las pestañas por rubro, las preguntas y el cierre.
2. **Portada sin logos.** La portada pública y el inicio de sesión muestran solo la marca de texto del producto y los colores de la empresa. El **logo de la empresa** queda reservado para las pantallas internas, después de iniciar sesión.
3. **Datos de demostración.** Preparar ejemplos por empresa y revisar los permisos de uso de imágenes, voz, nombres y códigos antes de publicar. Las operaciones de la maqueta no se envían a servicios de venta.
4. **Cierre ciego.** El cajero ve lo que contó y los totales de débito y crédito del voucher de Getnet. El efectivo esperado, las diferencias y los acumulados de ventas del sistema quedan reservados a Finanzas.
5. **Iniciar sesión siempre a mano.** En escritorio y celular, el acceso a `/ingresar` permanece en la cabecera. La vista nativa de pantalla completa muestra solo el reproductor.
6. **Movimiento con propósito.** Los botones se reducen al 97 % al presionar en 160 ms. Con «reducir movimiento» la cámara cambia de encuadre de inmediato. El visitante decide cuándo reproducir, pausar o ir a una escena.
7. **Color con texto.** Un estado (en línea, sin conexión, diferencia) siempre se acompaña de texto o símbolo, nunca solo de color.

## Tema de Bioparque Buinzoo

La combinación de fondos oscuros y paneles claros separa la navegación de las tareas de caja. El acento lima destaca las acciones sobre oscuro y el verde selva identifica la acción principal de la caja.

### Paleta y asignación

| Variable de marca | Color | Función en tamboPOS |
|---|---|---|
| `--marca-bosque` | `#003c33` | Fondo oscuro de la portada (`--fondo-oscuro`) y lateral de las cajas (`--app-lateral`). |
| `--marca-selva` | `#19402b` | Botones **Pago** y **Entrar** de la caja (`--app-primario`). |
| `--marca-lima` | `#adc863` | Acento sobre oscuro (`--acento`) y base del acento del reproductor. |
| `--marca-lima-tinta` | `#4a6a12` | Enlaces y etiquetas sobre superficies claras (`--acento-sobre-claro`). |
| `--marca-claro` | `#f7f9ed` | Secciones claras y pantallas de acceso (`--fondo-claro`). |
| `--marca-lima-claro` | `#dbe5b2` | Selección en la caja, paneles destacados y tercera categoría de productos. |
| `--marca-tinta` | `#13261c` | Texto normal (`--texto`) y sobre el acento (`--texto-sobre-acento`). |
| `--marca-musgo` | `#55665b` | Texto secundario (`--texto-suave`). |
| `--marca-amarillo` y `--marca-durazno` | `#f0c263` y `#f8dcb0` | Primera y segunda categoría de productos. La primera mezcla un 55 % de amarillo con blanco. |
| `--marca-azul` | `#478cc9` | Estado informativo y cuarta categoría, con un 30 % de azul y el resto de blanco. |
| `--marca-morado` y `--marca-coral` | `#6f5d9f` y `#dc6f5e` | Quinta y sexta categoría, con un 28 % de morado o un 35 % de coral y el resto de blanco. |
| `--marca-naranjo` | `#e0833a` | Color de reserva sin uso en los controles de tamboPOS. |

**Contraste.** El blanco sobre selva alcanza una relación de 11,60 a 1. El lima tinta sobre blanco llega a 6,25 a 1. Sobre lima se usa el color tinta, con 8,49 a 1.

### Tipografía y logotipo

Los títulos, la marca y las cifras grandes usan **Grold Rounded Bold** en peso 700, sin negrita sintética. En los titulares, el espaciado entre letras es de −0,025 em. Utilizar esta tipografía solo cuando se disponga de licencia web. La alternativa es **Work Sans**, seguida por la tipografía del sistema.

El texto, los botones y las pantallas de caja usan **Work Sans** en pesos de 400 a 700. Alinear los importes con cifras de ancho uniforme para facilitar la comparación.

El logotipo de Buinzoo conserva una proporción de 437 × 102 px. Su uso está reservado para el área autenticada. La portada y el inicio de sesión muestran la marca de texto tambo**POS**, con las mayúsculas finales en el color de acento.

## Fondo animado y cámara

**Imagen de apertura.** La foto de la caja de Retail deja espacio para el titular y **Reproducir**. Al comenzar el recorrido, la foto baja al 17 % de opacidad y en la despedida al 11 %. El reproductor usa `--acento-reproductor` en el botón, la hora y la barra de avance. Si el tema lo omite, hereda `--acento`.

**Fondo de locales.** El cierre de `/producto` dibuja en Canvas 2D una cuadrícula de bloques en perspectiva. Cada bloque representa un local. Al simular una venta, se ilumina y sube ligeramente. Un punto que viaja de un bloque a otro representa la sincronización.

| Elemento | Token que usa |
|---|---|
| Bloques en reposo | `--superficie-oscura` mezclado con `--texto-suave-sobre-oscuro` |
| Venta (la mayoría) | `--acento` |
| Venta clara y líneas de envío | `--texto-suave-sobre-oscuro` |
| Aviso ocasional | `--categoria-1` |
| Sombra de los bloques | `--fondo-oscuro` oscurecido |

La animación toma los colores del tema al iniciar. Se pausa fuera de la pantalla y con la pestaña oculta. Con «reducir movimiento» dibuja un cuadro quieto.

**Cámara del recorrido.** El reproductor calcula la hora, el relato, la pantalla y el encuadre a partir del tiempo transcurrido. El cambio habitual de encuadre dura 550 ms a velocidad normal. Para presentar el aviso sin conexión o **Descuento**, primero muestra la caja completa y luego se acerca durante un segundo. El ingreso y el plano se ven enteros. Con movimiento reducido la cámara cambia de inmediato.

**Guion y narración.** La jornada de Buinzoo dura 202 s. La voz pregrabada marca el ritmo de los nueve capítulos, incluso al silenciarla. Si falla la carga, el navegador continúa con el relato en pantalla. Al adaptar la jornada, sincronizar los cambios de texto y encuadre con la nueva grabación.

| Campo | Cómo se usa |
|---|---|
| `hora`, `horaFin` y `lugar` | Sitúan la acción en la jornada de trabajo. La duración del video se expresa aparte en `duracion`, en segundos. |
| `capitulo` y `titulo` | La primera escena de cada uno de los 9 capítulos lleva `capitulo`. Cada entrada del índice lleva `titulo`, incluida la despedida. |
| `entrada`, `texto` y `relato` | El titular y el texto inicial aparecen al entrar en la escena. Cada elemento opcional de `relato` reemplaza el texto a partir de `desde`, en segundos desde el inicio de esa escena. |
| `pasos` e `instantes` | Cada paso dibuja una pantalla. Para ajustar los cambios a la voz, asignar un instante por paso, en orden creciente, desde 0 hasta antes del fin de la escena. Si se omite `instantes`, los pasos duran lo mismo. Los cambios de texto pueden ocurrir entre pasos. |
| `despedida` | La entrada 16, «Más de tamboPOS», dura 11 s y cierra el último capítulo. Activar la despedida y dejar la lista de pasos vacía para mostrar solo el mensaje final. **Explorar el producto** abre Inventario y **Volver a ver** reinicia la jornada. |

## Pantallas de la maqueta

La maqueta dibuja las pantallas en un lienzo de 1040 × 660 px. Cada paso selecciona la vista, recibe los datos de la operación y aplica los colores de la empresa. Una escena puede pasar del plano del salón a la cuenta de una mesa y luego volver al plano.

| Pantalla | Qué muestra | Datos configurables |
|---|---|---|
| Inicio de sesión | Ingreso a la caja con RUT y clave, seguido de la elección de tienda y caja. | `rut`, `clave` (puntos escritos), `entrando`, `eleccion` |
| Caja (`Fotograma`) | Catálogo, cuenta, apertura, cobro, comprobante, sincronización en el encabezado, devolución con motivo, consulta de beneficio, retiro, cierre de mesa por garzón y cierre de turno por denominaciones y voucher de Getnet. | `modo`, `lineas`, `modal`, `colaborador`, `descuento`, `pendientes`, `totalEnvios` |
| Plano del restaurante | Terraza con árboles, salón, barra y mesas numeradas. Las mesas servidas llevan un reloj que avanza en vivo y cambia de color a los 15 minutos. La mesa seleccionada muestra su ficha («Abrir mesa» si está libre). | `zonas`, `arboles`, `plantas`, `barra`, `mesas` (coordenadas en un área de 836 × 528) |
| Pantalla de cocina | Pedidos de una estación en tres columnas. | `modal.pedidos` |
| Comandas impresas | Papeles colgados en el riel, uno por estación, y la impresora sacando la siguiente (por ejemplo la de Armado, que junta todo). | `comandas`, `imprimiendo` |
| Gestión | Menú lateral según el perfil, encabezado y una vista de productos, movimientos de bodega, kardex con mínimo sugerido, qué reponer, tablero por categorías, puesta en marcha de una caja o revisión de Finanzas. Encima puede llevar un diálogo de traspaso, conteo de traspaso o merma. | `area`, `menu`, `activo`, `vista`, `dialogo` |
| En el celular | Dos teléfonos de 390 × 844 px muestran la autorización de una nota de crédito y el tablero. | `telefonos` |
| Máquina Getnet | La app de tamboPOS en la máquina, con pantalla de 360 × 700 dentro de una carcasa roja con impresora. Las vistas incluyen identificación del garzón con su ID, mis mesas en lista, catálogo (con «Enviar ronda» y su aviso), cuenta, cobro en espera, pago aprobado con la boleta saliendo por arriba, o mesas del salón. Con una sola máquina se muestra al lado lo que pasa en el sistema. | `maquinas`, `flujo` |

En `/producto#rubros`, cada rubro puede tener una sola `pantalla` o varias `vistas`. En ese caso se muestra un selector que vuelve a la primera vista al cambiar de rubro. Retail y AABB muestran caja y venta en POS Pago. Restaurante incluye salón, comandas y precuenta en POS Pago. Cocina ofrece pantalla y comandas impresas. Bodega presenta merma, kardex, reposición y transferencia. Administración incluye tablero, productos, puesta en marcha y celular.

Para mantener cada conjunto de estilos bajo el límite de 24 kB, separar los estilos del encabezado, los diálogos, el cierre de turno, la gestión, el tablero, el celular, la máquina Getnet y las solicitudes de inventario.

Un `Fotograma` puede traer `ciclo` con dos listas de estados, una para la píldora de conexión y otra para la de folios, que avanzan juntas cada 2,6 segundos y se repiten. Cada estado tiene `texto`, `tono` (`ok`, `aviso` o `error`) y `alerta`, que cambia el punto por un signo de exclamación que pulsa. En «Un día» los estados de conexión se definen en los pasos de la venta sin internet y la sincronización.

El encabezado de la caja y el del plano muestran a la persona con su botón «Ver perfil».

Los vouchers de Pago offline y de tarjeta del garzón destacan el **N° de operación**. Una flecha une el número con el campo de texto para conservar los ceros iniciales. Hasta completar el campo, la acción de guardar o cerrar se ve deshabilitada.

El resultado muestra la boleta, el pedido cuando corresponde, el medio de pago, el vuelto si hubo efectivo y las impresiones realizadas. La cuenta del restaurante se cierra una sola vez con el medio elegido.

En Retail y AABB el botón principal es **Pago** y abajo van Propina, Descuento y Cobrar con QR. Sin conexión aparece **Pago offline**. En Restaurante se ofrecen Dividir cuenta, Transferir mesa, Descuento y Pago. El menú lateral incluye Salón, Mesas, Cierre de garzones y Cierre de cajas.

## Tokens semánticos

Cada variable de diseño, o token semántico, indica para qué se usa un valor. El tema puede redefinirlo. Cuando no lo hace, el componente conserva un valor neutro de respaldo.

| Grupo | Tokens |
|---|---|
| Superficies oscuras | `--fondo-oscuro`, `--fondo-oscuro-profundo`, `--superficie-oscura`, `--borde-oscuro`, `--texto-sobre-oscuro`, `--texto-suave-sobre-oscuro` |
| Acento | `--acento`, `--acento-hover`, `--texto-sobre-acento`, `--acento-sobre-claro` |
| Superficies claras | `--fondo-claro`, `--fondo-blanco`, `--fondo-destacado-claro`, `--borde-claro`, `--texto`, `--texto-suave` |
| Pantallas de la caja | `--app-lateral`, `--app-primario`, `--texto-sobre-app-primario`, `--app-seleccion` |
| Estados | `--estado-ok`, `--estado-aviso`, `--estado-error` (cada uno con `-fondo`), `--estado-info` |
| Categorías | `--categoria-1` a `--categoria-6` |
| Letras | `--fuente-titulo`, `--fuente-texto`, `--peso-titulo`, `--tracking-titulo` |
| Forma y movimiento | `--radio-chico`, `--radio`, `--radio-panel`, `--radio-grande`, `--ease-out`, `--ancho-max` |

En la maqueta de caja, los paneles tienen 16 px de radio y los botones de pago 12 px. El total usa 30 px y peso 700. El botón de pago mide 50 px de alto.

## Cómo adaptar tamboPOS a otra empresa

1. **Identidad.** Crear un tema independiente. Configurar producto, empresa, dominio, moneda, impuesto y color del navegador.
2. **Paleta.** Asignar el color de cada superficie, control y estado. Reservar el acento para las acciones y selecciones que deben destacar. Comprobar el texto sobre cada fondo.
3. **Tipografías.** Configurar las familias y los pesos de títulos y cuerpo, su carga inicial y las alternativas del sistema. Confirmar que la licencia permite el uso web.
4. **Imagen y voz.** Conservar la proporción real del logotipo y comprobar el encuadre de la portada en escritorio y móvil. Ajustar la grabación, el guion, las escenas y las transiciones como una unidad.
5. **Operación.** Adaptar locales, productos, precios, rubros, preguntas frecuentes y perfiles de prueba. Revisar los importes y los permisos de los ejemplos de cada empresa.
6. **Activación.** Seleccionar el tema, sus datos y su tipografía de títulos para la misma empresa. Compilar y probar la versión estática en los tamaños de pantalla previstos.

## Lista de revisión de un tema nuevo

| Comprobar | Cómo |
|---|---|
| Texto sobre `--fondo-oscuro` y sobre `--app-primario` | Contraste de 4,5 a 1 o más |
| Texto `--texto-sobre-acento` sobre `--acento` | Contraste de 4,5 a 1 o más en **Iniciar sesión** |
| `--acento-sobre-claro` sobre `--fondo-claro` y blanco | Contraste de 4,5 a 1 o más en enlaces y etiquetas |
| El sitio público no muestra el logo de la empresa | Revisar cabecera, recorrido y pie de `/producto` |
| Fondos de la empresa activa | Revisar el encuadre de la imagen de apertura y los colores del fondo animado al final de `/producto` |
| Voz, texto y cámara | Comparar la duración de la voz con la suma de las escenas. Saltar desde el índice al aviso sin conexión, al beneficio, al cierre y a la despedida. Repetir con la voz silenciada. |
| Navegación | Probar el salto a Inventario, el cambio de rubro, el acceso a `/ingresar` y el regreso a `/` con la marca o **Un día**. |
| Ningún dato de la empresa anterior | Revisar nombres, locales, productos y mensajes de ingreso en todas las vistas. |
| Celular de 320 a 412 px sin desborde horizontal | Probar en 320, 360, 390 y 412 px |
| Reducir movimiento | Activarlo en el sistema y recorrer la portada |
