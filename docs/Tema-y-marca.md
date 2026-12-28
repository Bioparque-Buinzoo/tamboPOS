# Tema y marca de tamboPOS

**Cómo se ve tamboPOS y cómo adaptarlo a otra empresa** · actualizado el 21 de diciembre de 2026 · Uso interno de Desarrollo

La interfaz de tamboPOS mantiene el mismo orden de trabajo al cambiar de empresa. La paleta, las tipografías y los datos se adaptan sin mover el total, las acciones de pago ni los controles de acceso.

| Capa | Responsabilidad | Qué cambia por empresa |
|---|---|---|
| Composición | Distribución, jerarquía, recorrido por desplazamiento y ubicación de **Iniciar sesión**. | Se mantiene la estructura. |
| Variables de diseño | Nombres que describen una función, como `--fondo-oscuro`, `--acento` o `--app-primario`. | Se mantienen los nombres y se adaptan los valores. |
| Tema de empresa | Identidad, paleta, tipografía, moneda, impuesto, portada, textos y datos de ejemplo. | Se ajusta al contexto de operación. |

Los componentes toman los colores de las variables de diseño. El tema proporciona nombres de locales, precios y textos comerciales.

## Reglas que se mantienen con cualquier empresa

1. **Composición de la portada.** La portada integra una cabecera fija y translúcida, titular grande centrado, la caja como protagonista, el recorrido «Un día» que avanza con el desplazamiento, secciones claras de inventario, dinero y tablero, un bloque oscuro de funciones, pestañas por rubro, preguntas frecuentes y un cierre con **Iniciar sesión**.
2. **Portada sin logos.** La portada pública y el inicio de sesión muestran solo la marca de texto del producto y los colores de la empresa. El **logo de la empresa** queda reservado para las pantallas internas, después de iniciar sesión.
3. **Datos ficticios.** Las maquetas usan personas, locales, precios y números inventados.
4. **El cajero nunca ve el efectivo esperado.** Ninguna pantalla de caja muestra cuánto efectivo debería haber. El cierre es ciego. Solo Finanzas ve el monto esperado y la diferencia.
5. **Iniciar sesión siempre a mano.** El botón queda visible al inicio, durante el recorrido y al final, en escritorio y en celular.
6. **Movimiento con propósito.** Los botones se reducen al 97 % en 160 ms al presionarlos. La curva de transición es `cubic-bezier(0.23, 1, 0.32, 1)`. Aplicar el realce del puntero solo en equipos compatibles. Respetar la preferencia de movimiento reducido y ofrecer **Saltar el recorrido**.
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

**Fondo de locales.** En la apertura y al final de la portada se dibuja en Canvas 2D una cuadrícula en perspectiva. Un bloque representa cada local. Al simular una venta, se ilumina y se eleva. El paso de un punto a otro bloque representa la sincronización.

| Elemento | Token que usa |
|---|---|
| Bloques en reposo | `--superficie-oscura` mezclado con `--texto-suave-sobre-oscuro` |
| Venta (la mayoría) | `--acento` |
| Venta clara y líneas de envío | `--texto-suave-sobre-oscuro` |
| Aviso ocasional | `--categoria-1` |
| Sombra de los bloques | `--fondo-oscuro` oscurecido |

Lee los colores del tema al iniciar, así que cambia solo con otra empresa. Se pausa fuera de la pantalla y con la pestaña oculta. Con «reducir movimiento» dibuja un cuadro quieto.

**Cámara del recorrido.** La caja vive dentro de una ventana fija. En cada paso la cámara se acerca al buscador, la cuenta, el botón de pago, el diálogo, la apertura de caja, el voucher, la devolución, el efectivo, el diálogo de bodega o el panel lateral. El inicio de sesión y el plano del restaurante se ven enteros. La zona se elige sola según el paso (`zona()`), y el desplazamiento entre zonas dura 950 ms. Antes de empezar el recorrido, la maqueta muestra `intro.pantalla`. Al abrir la página esa caja se ve entera difuminada. Con el primer desplazamiento la reemplaza el inicio de sesión, que se aclara antes de que aparezca la hora 8:00. La cámara controla el difuminado con la variable `--filtro-difuso`, y `DIFUSO_INICIAL` fija el nivel inicial. El ritmo del recorrido se ajusta con `ALTO_INTRO`, `ALTO_BASE_ESCENA` y `ALTO_POR_PASO`. Se miden en pantallas de desplazamiento. Un valor mayor ralentiza el avance.

## Pantallas de la maqueta

La maqueta representa cada pantalla en un lienzo de 1040 × 660 px, con los datos y los colores del tema activo.

| Pantalla | Qué muestra | Datos configurables |
|---|---|---|
| Inicio de sesión | La pantalla de ingreso de la caja muestra local, correo, contraseña y botón Entrar. | `local`, `caja`, `correo`, `clave` (puntos escritos), `entrando` |
| Caja (`Fotograma`) | Catálogo, cuenta, total y diálogos de apertura de caja, pago, voucher del Pago offline, pago aceptado, venta registrada, envíos, cocina, devolución con autorización de Supervisor y nota de crédito, retiros de efectivo con autorización del Supervisor y del cajero, cierre de mesa con el voucher del garzón que emite la boleta y cierre ciego con confirmación. | `modo`, `lineas`, `modal`, `colaborador`… |
| Plano del restaurante | Terraza con árboles, salón, barra y mesas numeradas. Las mesas servidas llevan un reloj que avanza en vivo y cambia de color a los 15 minutos. La mesa seleccionada muestra su ficha («Abrir mesa» si está libre). | `zonas`, `arboles`, `plantas`, `barra`, `mesas` (coordenadas en un área de 836 × 528) |
| Pantalla de cocina | Pedidos de una estación en tres columnas. | `modal.pedidos` |
| Comandas impresas | Papeles colgados en el riel, uno por estación, y la impresora sacando la siguiente (por ejemplo la de Armado, que junta todo). | `comandas`, `imprimiendo` |
| Gestión | Menú lateral según el perfil, encabezado y una vista de productos, movimientos de bodega, kardex con mínimo sugerido, qué reponer, tablero por categorías, puesta en marcha de una caja o revisión de Finanzas. Encima puede llevar un diálogo de traspaso, conteo de traspaso o merma. | `area`, `menu`, `activo`, `vista`, `dialogo` |
| En el celular | Teléfonos de 390 × 844 lado a lado para autorización de nota de crédito y tablero. | `telefonos` |
| Máquina Getnet | La app de tamboPOS en la máquina, con pantalla de 360 × 700 dentro de una carcasa roja con impresora. Incluye identificación del garzón con su ID, mis mesas en lista, catálogo (con «Enviar ronda» y su aviso), cuenta, cobro en espera, pago aprobado con la boleta saliendo por arriba, o mesas del salón. Con una sola máquina se muestra al lado lo que pasa en el sistema. | `maquinas`, `flujo` |

Un rubro puede tener una sola `pantalla` o varias `vistas`. Con `vistas`, la portada muestra un selector. Retail elige entre la caja y Venta en POS Pago, AABB entre el pedido y Venta en POS Pago, Restaurante entre el salón y Comandar y Precuenta en POS Pago (mesas, ronda enviada y pre cuenta), Cocina entre pantalla de cocina (en una TV) y comandas impresas, Bodega entre merma en local, kardex, qué reponer y transferencia, y Administración entre tablero, productos, puesta en marcha y celular.

Los estilos específicos se agrupan por pantalla para mantener cada conjunto bajo el límite de 24 kB.

Un `Fotograma` puede traer `ciclo` con dos listas de estados, una para la píldora de conexión y otra para la de folios, que avanzan juntas cada 2,6 segundos y se repiten. Cada estado tiene `texto`, `tono` (`ok`, `aviso` o `error`) y `alerta`, que cambia el punto por un signo de exclamación que pulsa. La caja de portada lo usa (bajo el difuminado se ven los cambios de color) para mostrar la caja sin conexión, sin conexión hace 3 horas y de nuevo en línea, mientras los folios bajan y se reponen.

El encabezado de la caja y el del plano muestran a la persona con su botón «Ver perfil».

Los pasos de una escena del recorrido pueden ser cualquier `Pantalla`. La escena del restaurante pasa del plano a la cuenta de la mesa y vuelve al plano.

El voucher del Pago offline es un ejemplo inventado y sin marca. Destaca el **N° de operación**, que es lo que el cajero anota, y una flecha animada lo une con el campo donde se escribe. La flecha se mide en la página, así que sigue al número aunque cambien los textos.

Toda venta registrada muestra boleta, pedido, medio de pago, vuelto (solo con efectivo) y las impresiones hechas de cada documento, por ejemplo «Impresión de comandas 2/2».

**Botones de la caja.** En Retail y AABB el botón principal es **Pago** y abajo van Propina, Descuento y Cobrar con QR. En el restaurante van Dividir cuenta, Transferir mesa, Descuento y Pago, y el menú lateral es Salón, Mesas, Cierre de garzones y Cierre de cajas.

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
4. **Logotipo y recorrido.** Conservar las proporciones de la imagen corporativa. Comprobar el encuadre y el avance al desplazarse en escritorio y móvil.
5. **Operación.** Adaptar locales, productos, precios, rubros, preguntas frecuentes y perfiles de prueba. Revisar los importes y los permisos de los ejemplos de cada empresa.
6. **Activación.** Seleccionar el tema, sus datos y su tipografía de títulos para la misma empresa. Compilar y probar la versión estática en los tamaños de pantalla previstos.

## Lista de revisión de un tema nuevo

| Comprobar | Cómo |
|---|---|
| Texto sobre `--fondo-oscuro` y sobre `--app-primario` | Contraste de 4,5 a 1 o más |
| Texto `--texto-sobre-acento` sobre `--acento` | Contraste de 4,5 a 1 o más en **Iniciar sesión** |
| `--acento-sobre-claro` sobre `--fondo-claro` y blanco | Contraste de 4,5 a 1 o más en enlaces y etiquetas |
| La portada no muestra el logo de la empresa | Revisar cabecera, recorrido y pie |
| El fondo animado usa los colores nuevos | Mirar la apertura y el cierre de la portada |
| Ningún dato de la empresa anterior | Revisar nombres y locales en todas las vistas. |
| Celular de 320 a 412 px sin desborde horizontal | Probar en 320, 360, 390 y 412 px |
| Reducir movimiento | Activarlo en el sistema y recorrer la portada |
