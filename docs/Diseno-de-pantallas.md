# Diseño de pantallas de tamboPOS

**Especificación visual de cada pantalla** · actualizada el 29 de diciembre de 2026 · Uso interno de Desarrollo

tamboPOS mantiene los productos, el total y la acción principal a la vista mientras el operador trabaja. Este diseño cubre la venta en tiendas, el mesón de Alimentos y Bebidas (AABB), el restaurante, la cocina, el inventario y la gestión del dinero.

La demostración «Un día» simula operaciones de una jornada en Buinzoo. El prototipo de caja deberá responder a la lectura de productos, las decisiones de cada perfil y las confirmaciones del terminal y del facturador.

Los montos de ejemplo están en CLP. El **color de acción** indica selección, botón principal o foco. El **ámbar** señala una advertencia o algo pendiente. El **verde** confirma un resultado o destaca el vuelto. El **rojo** destaca faltantes, stock bajo, errores y acciones de eliminación. Acompañar cada estado de texto y símbolo.

## Lenguaje visual

**Retícula de la caja.** Lienzo de escritorio de 1040 × 660 px. El menú lateral mide 176 px, el catálogo ocupa el centro flexible y la cuenta fija usa 330 px a la derecha. Entre las zonas hay 14 px de separación y 14 px de margen exterior. El encabezado va sobre el catálogo y la cuenta, no sobre el lateral. Catálogo y cuenta se desplazan por separado. El total y el botón de cobro no se mueven.

**Tipografía.** Los títulos y las cifras grandes usan Grold Rounded Bold. El texto usa Work Sans. Los montos usan cifras de ancho uniforme.

| Elemento | Tamaño |
|---|---|
| Total de la cuenta | 30 px, peso 700, espaciado apretado |
| Total en diálogos | 34 px |
| Título de diálogo · título de la cuenta | 16 a 17 px · 15 px |
| Texto de línea y botones | 12,5 a 15 px |
| Etiquetas de campo | 11 px, color suave |
| Rótulos de grupo | 10 a 11 px, mayúsculas, espaciado amplio |
| Apoyo y subtítulos | 11 a 12 px, color suave |

**Espaciado, radios y sombras.** Base de 4 px. Tarjetas y filas con 8 a 10 px de relleno. Diálogos con 18 px. Radios de 18 px para el marco y los diálogos, 16 px para la cuenta, 12 px para productos, botón de cobro y campos grandes, y 9 a 11 px para controles pequeños. Chips y píldoras son totalmente redondos. Los paneles blancos llevan borde de 1 px y no tienen sombra. Solo diálogos y globos de ayuda llevan sombra profunda y difusa.

**Componentes de la caja.**

- **Menú lateral.** Fondo oscuro. Marca y rol arriba. Grupos con rótulo en mayúsculas. Ítems de 8 px de relleno con icono. El activo va relleno con el color de acción y texto en negrita. Abajo, «Contraer menú».
- **Encabezado.** Título a la izquierda y, debajo, local y caja en texto suave. A la derecha, píldoras de estado (conexión y folios), el operador con avatar de iniciales y «Ver perfil».
- **Buscador.** Campo de 40 px de alto y radio de 11 px con icono de lector. Al lado, botón cuadrado de 40 px con «+» en el color de acción.
- **Chips de categoría.** Fila de píldoras. La activa va oscura con texto claro. Las demás, blancas con borde fino.
- **Tarjeta de producto.** Rejilla de 3 columnas con 10 px de separación. Arriba, un bloque de color pastel de 78 px con la inicial grande. Una píldora de existencias en la esquina superior derecha, que pasa a rojo suave con stock bajo. Abajo, nombre, precio en negrita y categoría en texto suave.
- **Línea de la cuenta.** Ficha con la inicial a la izquierda. Al centro, nombre y precio unitario en suave. A la derecha, el importe en negrita y, debajo, el control de cantidad («−», cifra y «+» en un recuadro de borde fino). Junto a él, una papelera de 26 px con fondo rojo muy suave.
- **Bloque del total.** IVA incluido, «Total» en 14 px y monto en 30 px. Cuando hay descuento, se agregan el subtotal y la rebaja. Debajo, botón principal de 50 px de alto, importe y «F9». En Retail y AABB, **Pago** va sobre Propina, Descuento y Cobrar con QR. Sin conexión queda **Pago offline**. En Restaurante, la acción principal depende de la ronda y la mesa. Abajo van Dividir cuenta, Transferir mesa, Descuento y Pago.
- **Globos de ayuda.** Fondo oscuro, radio de 10 px, ancho máximo de 270 px y texto de 12 px. La flecha es un rombo de 12 px sobre el borde. El globo se coloca bajo el buscador o sobre el botón de pago.
- **Diálogos.** Velo oscuro sobre la caja y panel blanco centrado. El ancho base es 360 px. El resultado usa 380 px, la apertura 400 px y el comprobante con su formulario 650 px. En un pago se ve el total, los medios disponibles, el campo de importe o de comprobante, el resultado y la acción de confirmación.
- **Avisos.** Franja bajo el encabezado, de ancho completo y con texto de 12 px en negrita. El ámbar indica advertencia y el verde confirma el resultado. Dentro de un diálogo, el mensaje va como línea de texto verde bajo el botón.
- **Estados vacíos.** Icono grande y tenue, centrado en la zona. Título corto y una línea de instrucción en suave. La cuenta indica «Cuenta vacía · Escanea o toca un producto para comenzar».

**Microinteracciones.**

- **Línea nueva.** Entra desde 8 px arriba con aparición gradual en 320 ms. Nace con el fondo teñido del color de acción, que se aclara en unos segundos. El foco vuelve al lector.
- **Total.** Cambia de valor sin saltos. El botón de cobro pasa de apagado (35 % de opacidad) a activo.
- **Diálogo.** El velo aparece en 220 ms. El panel sube 10 px y escala de 0,97 a 1 en 280 ms. Al cerrar, el velo se desvanece en 160 ms.
- **Éxito.** Círculo verde con un visto que se dibuja y un pequeño rebote. Las líneas de resultado entran una tras otra con 140 ms de desfase.
- **Espera de Getnet.** Círculo giratorio mientras se espera el terminal.
- **Movimiento reducido.** Se omiten desplazamientos, giros y rebotes. Los cambios de estado se muestran de inmediato.

## Portada de tambopos.app

En `/`, la portada dedica una pantalla al recorrido «Un día». La demostración cubre la jornada de las 08:00 a las 20:12 en **3 min 22 s (202 s)**.

| Bloque | Diseño |
|---|---|
| Barra superior | Marca a la izquierda, **Un día** y enlaces de producto en el centro e **Iniciar sesión** a la derecha. Hasta 820 px de ancho aparece el botón de menú. La marca y **Un día** vuelven a la apertura. El acceso abre `/ingresar`. |
| Apertura | Foto de la caja de Retail, titular «Ponle play a un día completo en tamboPOS» y **Reproducir**. La jornada espera la decisión del visitante. Al empezar, la foto se atenúa. |
| Recorrido | A la izquierda, hora y lugar en color de acento, titular y relato. A la derecha, maqueta en un marco de proporción 1040 × 660. En vertical, el texto se centra sobre la maqueta. El texto puede cambiar varias veces durante una escena. |
| Navegación | La línea de tiempo tiene 9 capítulos. El índice **Escenas** lista 15 escenas de operación y una despedida, cada una con hora, título y posición. Hasta 960 px de ancho o 520 px de alto, la hora y el título actuales abren el índice. |
| Controles | Reproducir o pausar, saltar diez segundos en ambos sentidos, silenciar o reactivar la voz, arrastrar la barra, cambiar la velocidad de 0,75× a 2× y ampliar a pantalla completa si el navegador lo permite. |
| Narración | La narración pregrabada marca el tiempo incluso silenciada. Ante un error de carga, el relato continúa en pantalla y un aviso ofrece reintentar desde el altavoz. Ocultar la pestaña pausa la reproducción. |
| Cámara | El encuadre cambia en 550 ms a velocidad normal. El aviso sin conexión y **Descuento** se presentan primero en la caja completa, con un acercamiento de un segundo. El ingreso y el plano se ven enteros. Con movimiento reducido, la cámara cambia de inmediato. |
| Despedida | A los 03:11 la maqueta da paso a «Eso fue un día en la caja.» y un resumen de bodega, efectivo, permisos y cifras por local. A los 03:22 siguen visibles **Explorar el producto** y **Volver a ver**. |

### Página de producto (`/producto`)

La vista de producto comienza en Inventario. **Explorar el producto** y **Lo que hace** llevan a `/producto#inventario`. El visitante puede seguir leyendo al desplazarse o saltar a `/producto#rubros` y `/producto#preguntas`.

| Bloque | Diseño |
|---|---|
| Cabecera | Barra fija translúcida de 64 px con marca, enlaces e **Iniciar sesión**. Hasta 759 px de ancho, los enlaces ocupan una segunda fila. |
| Inventario (`#inventario`) | El contador sube a 47 peluches de jaguar en Retail. Se recibieron 60, se vendieron 11 y se registraron 2 mermas. Al entrar en pantalla, la bandeja destaca la solicitud 6629 tras 1,6 s y muestra su detalle 1,1 s después. **Avanzar** abre la solicitud y **Retroceder** vuelve a la bandeja. Con movimiento reducido aparece el detalle directamente. |
| Dinero (`#dinero`) | Alterna cada 5 s entre **Cierre ciego** y **Revisión de Finanzas** mientras el panel está visible. Seleccionar una pestaña detiene el avance. Hay controles de pausa y reanudación. Con movimiento reducido empieza en pausa. |
| Tablero (`#tablero`) | Cuatro tarjetas sobre fondo claro para ventas, folios, pendientes de envío y ticket promedio. |
| Funciones (`#que-hace`) | Fondo oscuro. Titular grande centrado y grupos Caja, Bodega, Cocina y Control con sus funciones. |
| Rubros (`#rubros`) | Pestañas navegables con clic o flechas del teclado. Cada rubro abre su primera vista. Retail y AABB muestran caja y venta en POS Pago. Restaurante incluye salón, comandas y precuenta. Cocina permite comparar pantalla y comandas impresas. Bodega incluye merma, kardex, reposición y transferencia. Administración ofrece tablero, productos, puesta en marcha y celular. |
| Preguntas (`#preguntas`) | En escritorio, título fijo a la izquierda y preguntas desplegables a la derecha. |
| Cierre | Fondo animado de bloques. Titular centrado y dos tarjetas en columnas (máximo 52 rem) que llevan a **Iniciar sesión** y **Ver preguntas**. Pie al final. |

Titulares de sección de 2,1 a 3,9 rem con interlineado de 1,02. Bajo 1024 px, el tablero y los grupos de funciones pasan de cuatro a dos columnas. Bajo 768 px, las secciones se apilan en una columna.

## Venta guiada y pago

**Apertura, 08:00.** En la maqueta, Camila entra con RUT y clave, ve su acceso a Retail y elige Tienda Acceso principal y Caja 1. Cada caja indica si está abierta o cerrada. El recuento inicial deja un fondo de $20.000. Este ingreso de caja es independiente del formulario web en `/ingresar`.

**Primera venta, 08:01.** El encabezado identifica Retail y Caja 1. La ayuda señala el buscador. El peluche jaguar agrega $12.990 a la cuenta y la botella reutilizable suma $8.990. Al ingresar la segunda línea, el total y **Pago $21.980** siguen visibles. La ayuda se desplaza sobre el botón.

**Pago en efectivo, 08:02.** El diálogo muestra el total y tres medios, Efectivo, Getnet y Pago offline. En Efectivo, el campo «Recibido» tiene accesos rápidos de $10.000, $20.000, $30.000 y «Exacto».

1. Con $20.000 se indica «Faltan $1.980» en ámbar y **Confirmar pago** queda deshabilitado.
2. Con $30.000 se destaca el vuelto de $8.020 en verde y se habilita la confirmación.
3. «Venta registrada» identifica la boleta `000124`, el pedido 1032, el medio, el vuelto y la impresión de boleta 1/1. **Nueva venta** permite continuar.

**Mesón y cocina, 13:05 y 13:20.** En la primera escena, la caja envía el monto a Getnet por C2C. Durante «Confirmando el pago con el banco» ofrece **Revisar el intento**. «Pago aceptado» da paso al pedido 47 y la boleta `000318`. El resultado distingue la impresión de boleta 1/1 de la impresión de comandas 2/2. En la segunda escena, Martín toma el pedido 48 en la máquina Getnet, cobra con App to App e imprime la boleta `000319` en el mismo equipo.

**Restaurante, 18:40 y 19:05.** El plano y la cuenta de la mesa 7 distinguen las rondas enviadas de los platos nuevos que recibe Cocina. Desde la máquina, Diego elige la mesa 12 y envía la comanda a Parrilla y Barra. La caja identifica la mesa y el equipo de origen.

**Cierre de mesa, 19:50.** Para la mesa 7, **Cerrar mesa** muestra $49.400 y pregunta qué garzón cobró la cuenta. Tras elegir a Diego se presentan dos alternativas.

- **Efectivo.** Al ingresar $50.000 se muestra un vuelto de $600. El aviso aclara que es un ejemplo y que la mesa sigue abierta.
- **Tarjeta con voucher.** El pago del garzón ya fue aprobado. La flecha une el N° de operación con el campo. Al completar `000187` se habilita **Cerrar mesa y emitir boleta**. Aparecen «Mesa 7 cerrada», la boleta `000321` y **Volver al salón**. La caja no inicia un segundo cargo a Getnet.

**Para el prototipo.** Evitar que un segundo toque o Enter duplique el cobro. Distinguir rechazo de pago por conciliar. Si hay un intento pendiente, permitir consultarlo antes de cobrar el saldo. Para una venta nueva sin internet, habilitar solo boleta con Pago offline cuando haya folios disponibles y exigir el comprobante del terminal de respaldo.

## Recepción de compra y despacho

**Distribución.** El diálogo sobre Bodega mide entre 560 y 760 px de ancho. Bajo el encabezado con el título y el botón de cierre aparecen los campos, el buscador y el detalle de los artículos. La lista ocupa unos 130 px con desplazamiento propio. Al pie quedan el resumen a la izquierda, la acción principal a la derecha y el mensaje de estado.

1. **Entrada de compra.** El encabezado dice «Recepción de compra». Una fila reúne «Proveedor u origen», «Destino» y «Documento». Los campos miden entre 36 y 40 px de alto y sus etiquetas usan 12 px. El destino inicial es Bodega central. El buscador mantiene el foco para leer códigos o buscar por nombre. La lista comienza vacía, con «0 productos · 0 piezas» y **Registrar entrada** al pie.
2. **Lectura.** Cada lectura agrega arriba una fila con número de orden, nombre en negrita, código de ancho fijo, cantidad, unidad y papelera. El color de fondo destaca brevemente la fila nueva.
3. **Lista.** Al recibir 48 botellas térmicas, 24 peluches y 36 gorros, el pie indica «3 productos · 108 piezas». Si una cantidad queda en cero, el campo se marca en rojo y se deshabilita el registro.
4. **Confirmación.** Tras registrar, la lista se vacía y el aviso verde indica «Entrada registrada · 3 productos · 108 piezas». El botón queda bloqueado mientras se procesa la entrada. Si la compra ya llegó desde Softland, el sistema lo indica en ámbar y evita duplicarla.
5. **Preparación del traspaso.** Las listas «Sale de» y «Va a» identifican Bodega central y Retail. El aviso explica que las existencias salen del origen al despachar y entran al destino al recibirlas. En «Lo que sueles mandar», un visto y un borde punteado distinguen los productos agregados. Los pendientes llevan «+». Cada fila muestra la existencia en origen. Si la cantidad la supera, el campo pasa a rojo e indica el máximo.
6. **Salida en tránsito.** Al elegir **Despachar**, la confirmación indica «Despacho enviado · 2 productos · 36 piezas». La solicitud queda en tránsito hasta que se cuenten los artículos en destino. Cada línea conserva las cantidades solicitada, despachada y recibida.

## Pérdida de internet

**Escena de las 11:42.** La caja mantiene el catálogo y la cuenta visibles. Primero se ve la pantalla completa y luego la cámara acerca el aviso ámbar bajo el encabezado. «Sin conexión · 2 ventas guardadas en el equipo» informa sobre esta caja. Arriba se ven 410 folios.

1. **Pago offline · Boleta.** Para una venta nueva de $9.990, Efectivo y Getnet aparecen tachados y deshabilitados. Se elige Pago offline y se cobra en el terminal de respaldo.
2. **Comprobante aprobado.** A la izquierda, el voucher destaca el N° de operación. Una flecha lo une al campo de la derecha. **Guardar venta y emitir boleta** queda deshabilitado hasta ingresar `000123` como texto, con los ceros iniciales.
3. **Venta registrada.** Boleta `000127`, pedido 1051, medio y operación, impresión 1/1 y aviso de envío al recuperar la conexión. Ahora hay tres ventas guardadas y 409 folios.

**Casos para el prototipo.** Si no hay folios válidos, detener el flujo antes de solicitar otro pago e indicar «Sin folios disponibles para esta caja». Con un intento de resultado desconocido, mostrar «Pago por confirmar · Revisa el intento anterior». Nunca ofrecer Pago offline como segundo cargo por el mismo saldo.

**Consulta opcional.** Desde el indicador de conexión, «Estado de esta caja» puede mostrar el último envío confirmado, la antigüedad de los pendientes y cada boleta con hora, monto y opción de reintentar el envío. Cerrar con Esc o tocando fuera. Durante el corte la información se limita al equipo local.

## Recuperación de la conexión

**Escena de las 12:25.** El progreso está en el encabezado, en un indicador de 274 × 38 px con un símbolo giratorio y una barra de 3 px. El cambio de estado ocurre en segundo plano. La cuenta y el catálogo conservan su posición y el lector sigue disponible.

| Estado del indicador | Qué ocurre en caja |
|---|---|
| Sincronizando · 0 de 3 ventas | Vuelve la conexión. No se abre ningún panel. |
| Sincronizando · 1 de 3 ventas | Se confirma el primer envío mientras Camila agrega una botella. |
| Sincronizando · 2 de 3 ventas | Se confirma el segundo envío mientras agrega una polera. |
| ✓ En línea · 3 ventas sincronizadas | El indicador pasa a verde y conserva la cuenta actual. |

**Para el prototipo.** Avanzar solo con el acuse de cada venta. En la consulta opcional, distinguir «En espera», «Enviando», «Recibida» y «No se pudo enviar». En caso de error, ofrecer reintentar el envío y conservar por separado los estados de la venta, la respuesta del terminal y la boleta. La sincronización nunca exige volver a cobrar.

## Cambio, devolución y autorización

**Escena de las 12:40.** El capítulo **Cambios** abre la escena **Devolución** con el titular «¿Un cambio?». Sobre la caja atenuada, el diálogo de 700 px identifica «Boleta 000119 · Caja 1», fecha, importe y medio de origen.

1. **Artículo.** En «Vuelve» aparece un peluche jaguar de $12.990 con cantidad 1 de 1. «Se lleva» tiene buscador y lista vacía. El pie muestra el importe a favor del cliente y el reembolso por reverso en tarjeta.
2. **Motivo.** Bajo el artículo se ofrecen tres botones de opción, «Producto defectuoso», «Regalo repetido» y «Compra por error». Solo se puede marcar uno. Hasta elegirlo, **Pedir autorización · devolver $12.990** se ve deshabilitado.
3. **Selección.** El guion marca «Regalo repetido». El visitante puede elegir otra opción antes de la autorización. La fila elegida se resalta y el botón queda marcado. El cambio es local, se conserva hasta la nota de crédito y se reinicia al salir de la escena.
4. **Autorización.** El diálogo superpuesto identifica el monto y la boleta, muestra el motivo elegido y solicita usuario y contraseña del Supervisor.
5. **Resultado.** «Devolución registrada» muestra la nota de crédito `000041`, la boleta de origen, fecha, quién atendió y autorizó, motivo, artículo, monto y reverso en tarjeta. El cierre indica «Vuelve a bodega Retail».

**Para el prototipo.** Sin unidades seleccionadas, deshabilitar la solicitud. Si el cliente se lleva otro artículo, mostrar el saldo a favor o lo que debe pagar. Un Supervisor sin permiso recibe un aviso junto al campo. Si falta la venta original durante un corte, indicar que se validará cuando vuelva la conexión. Conservar el número de la venta original, el motivo y el operador de cada devolución. Los vales de saldo a favor requieren aprobación de AABB/Retail/TI.

## Conteo de un traspaso

**Distribución.** Diálogo central de unos 700 px. El título y la instrucción anteceden a la tabla de líneas y al recuadro de mensajes. La acción principal queda al pie.

**Componentes.** Título «¿Qué llegó de Bodega central?» con botón de cerrar. Instrucción «Cuenta o pesa cada producto y escribe lo que llegó». Cada línea de la tabla tiene, a la izquierda, nombre («Polera Buinzoo talla M»), código en cifras de ancho fijo y las cantidades solicitada y despachada («salieron 12 piezas»). A la derecha, un campo numérico de unos 90 px y, junto a él, la etiqueta de resultado. Pie con «Declarar recepción» en color de acción.

**Estados.**

1. **Por declarar.** Campos vacíos y sin etiquetas.
2. **Conforme.** Un visto verde acompaña a «cuadra».
3. **Faltante.** Un triángulo rojo acompaña a «faltan 2». Bajo la tabla, un recuadro rojo pálido indica que se abre una incidencia por la polera talla M. Entra al inventario la cantidad contada y queda pendiente la explicación de la diferencia.
4. **Sobrante.** Un signo más en ámbar acompaña a «sobra 1». Se indica la cantidad recibida en exceso.
5. **Confirmado.** El botón se deshabilita y aparece el aviso verde «Llegó completo 1 producto. Queda una incidencia abierta por Polera Buinzoo talla M (faltan 2 piezas)». Después, el identificador de seguimiento.

**Microinteracciones.** La etiqueta se calcula al escribir. Enter pasa al campo siguiente. El recuadro de mensajes empuja el botón sin taparlo. El campo acepta decimales si el producto se pesa, y las cantidades se comparan solo en unidades comparables. Cerrar conserva lo escrito como borrador.

## Solicitud y aplicación del descuento

**Consulta de descuento, 16:11.** La caja muestra una polera y un peluche por $27.980. La cámara parte con la pantalla completa y destaca **Descuento** debajo de **Pago**.

1. **Elegir el origen.** El diálogo ofrece **Beneficios** y **Pedir autorización**. La escena sigue la primera opción.
2. **Ingresar el código.** En «Código del beneficio» aparecen los dígitos en grupos. **Consultar descuento** se habilita cuando el código está completo.
3. **Consultar.** Durante «Consultando descuento…» se conserva el total de la cuenta.
4. **Aplicar.** «✓ Aplicado» acompaña al nombre del colaborador, los tres usos restantes del mes y la rebaja del 20 %. La cuenta desglosa el subtotal, el descuento de $5.596, el IVA incluido y el total de $22.384.

### Alternativa por validar con autorización desde el teléfono

**Pedir autorización** abre una vía distinta de la consulta por código. Este ejemplo de una solicitud del 10 % describe la interacción propuesta entre la caja y el teléfono del autorizador.

**En la caja.** Mantener el orden de la cuenta y el botón **Pago** visibles.

1. **Original.** Total $68.700 y «Descuento» disponible.
2. **Solicitado.** El botón pasa a «Solicitud enviada…» y se deshabilita. El total no cambia. Una línea ámbar indica «Descuento 10 % · esperando autorización».
3. **Aprobado.** Un visto verde acompaña a «Descuento 10 % · autorizado · −$6.870». El total baja a $61.830 con transición y un destello verde de 300 ms.
4. **Rechazado o vencido.** Una cruz gris acompaña a «Descuento rechazado» o «Solicitud vencida». El total no cambia y se ofrece «Pedir otro descuento».
5. **La cuenta cambió.** Si cambia un producto o una cantidad, la línea pasa a ámbar e indica «El total cambió. Hay que recalcular el descuento». Hay que confirmar el nuevo total antes de cobrar o enviar el monto al terminal.

**En el teléfono del autorizador (390 px).** Barra superior con menú, «Tablero», ubicación, sincronización, campana con insignia roja «1» y avatar. Una tarjeta de fondo ámbar suave reúne los datos y las acciones de la solicitud.

- Etiqueta «ESPERANDO TU AUTORIZACIÓN» y «Responde quien llegue primero».
- «Descuento de 10 % · Retail · Caja 1 · sobre $68.700».
- «Lo pide María Ramos».
- Cuenta regresiva «4:32» a la izquierda. «Rechazar» (borde) y «Autorizar» (color de acción) a la derecha.

Al responder, una confirmación breve de 2 s («Autorizaste el descuento») y la tarjeta desaparece. Si otro autorizador respondió antes, aparece «Ya la resolvió Jorge Salas». Cuando se acaba el tiempo, aparece «Venció». La campana vibra una vez al llegar la solicitud y la cuenta regresiva pasa a ámbar en el último minuto. Tras el primer toque los botones se deshabilitan.

**Regla.** El descuento lo confirma el motor de beneficios. Que la solicitud desaparezca del teléfono no lo acredita.

## Movimientos de efectivo

**Distribución.** Diálogo centrado de unos 460 px, radio de 16 px, sobre la caja atenuada. Bajo «Movimientos de efectivo» se ordenan en una sola columna la ayuda, el sentido, el importe, el motivo, el origen, el destino, el responsable, la acción principal, el registro del turno y **Listo**.

**Componentes.**

- **Sentido.** Dos botones iguales, «Retiro» e «Ingreso». El activo lleva borde y relleno suave del color de acción.
- **Importe.** Campo grande en CLP sin decimales. Toma el foco al abrir y el lector no escribe en él.
- **Motivo.** El campo ofrece «Retiro a caja fuerte» para una salida y «Cambio recibido» o «Reposición de fondo» para un ingreso.
- **Origen y destino.** Línea de solo lectura, por ejemplo «Caja 1 → Caja fuerte de Retail». Con otro motivo, el destino se elige de una lista corta.
- **Responsable.** El usuario en sesión, de solo lectura.
- **Registrar.** Botón oscuro de 50 px y ancho completo. Se habilita con importe mayor que cero y motivo.
- **Autorización del retiro.** Un retiro abre, sobre el diálogo, la etiqueta ámbar «Requiere autorización de Supervisor», el monto y la caja, usuario y contraseña del Supervisor, usuario y contraseña del cajero que trabaja en la caja, y «Autorizar retiro». El aviso identifica a la persona que autorizó el retiro.
- **Registro del turno.** Bajo una línea fina aparecen la hora, el motivo, el responsable y el monto de cada movimiento del turno. Retiro en rojo con signo menos e ingreso en verde con signo más.

**Escena de las 17:30.** Camila registra un retiro de $40.000 desde Caja 1 a la caja fuerte de Retail. La supervisora y la cajera se identifican en el diálogo de autorización. El registro del turno incorpora la salida de $40.000 a las 17:31.

**Regla.** El registro no muestra saldo de caja ni efectivo esperado. Si hay un error, se conserva el movimiento original y se registra otro en sentido contrario.

## Cierre de turno del cajero

**Escena de las 18:31.** Diálogo de 656 px con «Cierre de turno», local, caja y operador. El contenido pasa del conteo a la revisión del voucher y luego al resultado.

1. **Conteo ciego.** Dos tablas, Billetes y Monedas, muestran denominación, cantidad y monto. Una celda vacía indica que queda por contar y su monto es «—». Una cantidad 0 indica que se revisó esa denominación y no había piezas. El total solo refleja lo contado.
2. **Conteo completo.** Los billetes suman $47.000 y las monedas $1.450. Con $48.450 contados se habilita **Generar cierre en Getnet**.
3. **Cierre del terminal.** A la izquierda sale el voucher del lote `0042`. A la derecha, «Totales de Getnet» se completa primero con débito por $73.860 y luego crédito por $25.980. El voucher suma $99.840. El efectivo contado sigue visible.
4. **Declaración.** **Volver a contar** permite revisar el efectivo. **Confirmar y cerrar** se habilita cuando llegaron ambos importes. Al confirmar aparece «✓ Turno cerrado. Tu declaración quedó registrada.».

La maqueta simula la impresión y la lectura automática del cierre. Validar estas capacidades con Getnet antes de integrarlas. La caja muestra los importes informados por el terminal. El efectivo esperado, los acumulados de ventas del sistema y las diferencias se reservan a Finanzas. Mantener esa separación en la constancia, la ayuda y los textos accesibles.

## Revisión de Finanzas

**Cuadre del día, 20:05.** La vista «Turnos por revisar» identifica Retail, Caja 1, la cajera y el horario. A la izquierda se comparan el efectivo contado y el esperado, el cierre de Getnet y el terminal de respaldo. A la derecha se ven las ventas con hora, número, medio, monto y buscador por monto, autorización o folio.

**Origen del sobrante.** El cliente pagó la venta `#1050` de $3.490 en efectivo. La cajera la registró por error como Pago offline y no hay cargo en el terminal de respaldo. La venta `#1051` de $9.990 sí tiene el comprobante verificado `000123`.

| Concepto | Revisión inicial y cambio pendiente | Tras la autorización |
|---|---|---|
| Fondo inicial | $20.000 | $20.000 |
| Ventas en efectivo | 6 por $64.960 | 7 por $68.450 |
| Retiro a caja fuerte | −$40.000 | −$40.000 |
| Efectivo esperado | $44.960 | $48.450 |
| Efectivo contado | $48.450 | $48.450 |
| Diferencia | ▲ Sobra $3.490 | ✓ Cuadra $0 |
| Pago offline | 2 por $13.480 | 1 por $9.990 |
| Getnet · lote `0042` | $99.840 | $99.840 |

**Corrección.** Al elegir **Corregir medio de pago**, la fila `#1050` muestra **Pago offline → Efectivo**. Al pie aparecen el usuario de la supervisora, el motivo y la acción **Autorizar 1 cambio y cerrar revisión**. Los totales se recalculan solo tras la autorización de las 20:10. El estado pasa de ámbar a verde. Se conservan las ventas y el comprobante de la `#1051` sin repetir cobros ni reenviar operaciones al terminal.

**Para el prototipo.** La bitácora debe registrar responsable, autorización, fecha, hora, motivo, valor anterior y valor nuevo. El resumen impreso para Finanzas lleva local, caja, cajero, fecha, horario, fondo, ventas en efectivo, entradas, salidas, esperado, contado y diferencia. Detallar los demás medios aparte y dejar espacio para identificar quién cerró y quién revisó.

**Ejemplo independiente en `/producto#dinero`.** La vista abreviada contrapone lo que ve el cajero a lo que revisa Finanzas. El fondo de $20.000 más las ventas en efectivo por $68.950 menos un retiro de $40.000 dejan $48.950 esperados. La declaración de $48.450 muestra en rojo un faltante de $500.

## Dinero · cuadre, regularización y caja fuerte

**Distribución.** Menú de opciones a la izquierda con título y descripción breve. El activo va en negro con una barra fina del color de acción, y los inactivos en gris. El menú ofrece «Cuadre», «Regularizar» y «Caja fuerte». El panel de la derecha ocupa cerca del 75 % y conserva la selección al volver. El cajero no entra a Dinero.

**Cuadre.** Dos columnas.

- **Izquierda (55 %).** «Ventas del turno» con contador («75 ventas»). Lista con número de venta en color de acción y cifras de ancho fijo (`R1-000187`), hora, cantidad de productos, medio de pago y monto. Las anuladas van tachadas.
- **Derecha (45 %).** «Corte de caja» con estado (Abierta o Cerrada). Fondo inicial, ventas en efectivo, entradas, salidas en rojo con signo menos y devoluciones en efectivo. Tarjeta y transferencias en gris. Una línea punteada separa el «Efectivo esperado» en cifra grande. Al pie, efectivo contado, diferencia y quién cerró.

**Regularizar.** Finanzas identifica la fila activa, compara el medio registrado con el comprobante, solicita autorización y conserva el valor anterior y el nuevo.

**Caja fuerte.** Su cuenta registra los retiros que recibe de cada caja y los depósitos al banco.

- **Tarjeta izquierda.** «Hay en la caja fuerte» con cifra grande («$2.050.000») y «Según el sistema. Último conteo hoy a las 21:40». Botones «Contar» (principal), «Meter dinero» y «Sacar dinero».
- **Tarjeta derecha.** «Últimos movimientos» con tipo, caja, persona y hora. Entradas en verde con «+» y salidas en negro con «−».
- **Franja «Por resolver».** Contador, icono ámbar, «El conteo de las 21:40 dio $20.000 menos que el sistema» y «Explicar la diferencia». Al explicarla queda con visto verde.

Cada movimiento pide sentido, monto, motivo, origen, destino y responsable. El conteo de la caja fuerte lo hace Finanzas o un Supervisor.

## Tablero y resumen del día

**Estructura común.**

- **Encabezado.** «Tablero», fecha del día, actualizar con punto de conexión, campana y usuario.
- **Barra.** «Acomodar» (borde) y «+ Agregar gráfica» (color de acción).
- **Locales.** Fichas «Todos los locales», «Retail», «AABB · Fast Food» y «Restaurante». Debajo, «Últimos datos recibidos a las 21:05» y los locales con datos pendientes.
- **Categorías.** Las opciones Todas, Ventas, Inventario, Dinero, Operación y Clientes llevan un punto de color y un contador. La activa en oscuro. «Todas» mezcla los indicadores más importantes de cada una.
- **Rejilla.** Tarjetas blancas de radio 16 px en tres columnas. Algunas ocupan dos. En móvil se apilan por prioridad.
- **Tarjeta.** Icono sobre fondo suave del color de su categoría, título, frase explicativa y periodo (Hoy, 7 días, 30 días). Cifra principal grande, comparación con el periodo anterior (▲ verde si mejora, ▼ si empeora) y gráfico. Algunas llevan «Ver en Reportes →».
- **Estados.** Cargando (bloques grises), sin datos («Aún no hay ventas hoy») y sin permiso (la categoría no aparece).

| Categoría | Indicadores |
|---|---|
| Ventas | Venta de hoy con variación frente al mismo día de la semana anterior · ventas por local en barras horizontales · ventas por día en línea con área, mejor día y promedio · caja y máquina Getnet en dos líneas · ticket promedio · venta por hora con la hora más fuerte resaltada · más vendidos por importe y por cantidad · ventas por categoría |
| Inventario | Salud del inventario en barra apilada (bien, bajo su mínimo, sin existencia, sin mínimo) · por surtir · cobertura en días · sin movimiento · traspasos completos frente a con diferencia · en tránsito con origen, destino y hora |
| Dinero | Cajas abiertas · diferencias por turno (rojas hacia abajo, verdes hacia arriba) · diferencias por cajero · flujo del efectivo · caja fuerte · formas de pago · cortes recientes con «Cuadra» o la diferencia |
| Operación | Porcentaje de ventas con descuento · cancelaciones · incidencias abiertas · actividad reciente con persona, acción y hora · mermas por causa |
| Clientes | Nuevos y que regresan · más frecuentes · dejaron de venir · boletas y facturas por estado |

**Comparación entre locales.** Con «Todos los locales», cada tarjeta se divide por local con barras horizontales de un color por local, el total arriba y el monto de cada barra en texto. Un local con datos atrasados lleva «⚠ Sin datos desde las 14:20». No se promete información en vivo de otra caja.

**Resumen del día.** Tres tarjetas muestran la venta del día con su comparación, la venta por local y los productos por surtir con cantidad, ubicación y envíos en camino. Cierra con «Ver tablero completo».

**Regla.** Dinero solo lo ven Finanzas y Supervisor. El cajero ve solo el resumen de ventas de su turno, sin esperado ni diferencias.

## Administración

**Marco común.** Menú lateral oscuro de unos 210 px, contraíble, con los grupos Resumen, Operación, Inventario, Reportes y Administración. Solo aparecen los módulos del perfil. Encabezado blanco de unos 64 px con título y subtítulo a la izquierda, y a la derecha sincronización, cajas abiertas («1 de 3 cajas»), campana con contador y operador con perfil y local. Pie del menú con el estado de los locales (punto verde o ámbar). Paneles blancos de radio 12 a 16 px.

**Productos.** El listado ocupa el 40 % y la ficha el 60 %. Se desplazan por separado.

- **Listado.** Selector de local, búsqueda por nombre, código o categoría, «+ Nuevo» y «⋯», chips con contador (Todos, Poca existencia en ámbar, Sin existencia en rojo, Descontinuados), filas de unos 76 px con iniciales de color, nombre, código y existencia, y pie «1–25 de 26 · Siguiente». La fila seleccionada lleva una barra del color de acción a la izquierda y fondo tenue.
- **Ficha.** Cabecera con iniciales, nombre, código, categoría y tipo, más «Editar» y «⋯». La franja destaca «Precio con IVA», «En el negocio» y «Por corregir». Si hay diferencias, el último valor va en ámbar. El bloque «Dónde se vende» tiene una fila por bodega que abre su kardex. Una nota recuerda «Para cambiar existencias, registra un movimiento».
- **Pantalla estrecha.** La ficha reemplaza al listado y «Volver» recupera búsqueda, filtro y posición.

**Reposición.** Pestañas de reporte (Qué reponer, Más vendidos, Inventario actual). En Qué reponer, chips «Bajo mínimo» y «Mínimo corto», y a la derecha «Revisar mínimos» y «Exportar CSV». Cada fila identifica código, producto, bodega, mínimo propio o sugerido, existencia, cantidad en camino y reposición sugerida en negrita. Si Retail tiene tres peluches de alpaca, un mínimo de doce y ninguno en camino, se sugiere reponer nueve. La cifra sugerida nunca crea una orden.

**Merma.** Diálogo ancho de unos 950 px. Campos «Bodega» y «Motivo» con sugerencias («Se rompió», «Venció») y la ayuda «Un motivo por registro». Buscador con foco automático. Lista numerada con nombre, código, «hay 20», cantidad con unidad y papelera. Pie «3 productos» y «Registrar merma». La cantidad no puede superar lo que hay, y cada registro queda con bodega, fecha y comprobante.

**Movimientos y traslados.** Las cinco tarjetas superiores permiten registrar una entrada, un traslado, un ajuste por conteo, una merma o una carga inicial. La última solo está disponible antes de la primera venta.

- **«Por resolver».** Abajo a la izquierda, con el contador ámbar «En tránsito». Cada fila muestra «Traslado Bodega central → Retail · 4 productos · despachó Ana · salió hoy», con «Contar lo recibido» y «Cancelar».
- **«Reciente».** A la derecha, tipo, ruta, cantidad con signo (rojo si resta, verde si suma), usuario, fecha y hora, comprobante e «Imprimir».
- **«¿Cuadra el inventario con su historia?».** Tarjeta inferior con «Revisar», que compara cada existencia con la suma de sus movimientos. Una diferencia requiere un ajuste por conteo y queda pendiente hasta que se confirme.

**Clientes.** Dos paneles (35 % y 65 %).

- **Izquierda.** Búsqueda, «+ Nuevo cliente», selector de local y filas con iniciales, nombre, RUT, local y total gastado.
- **Derecha.**
  - Cabecera con nombre, local, RUT y la etiqueta «Datos para facturar completos» (verde, o ámbar si faltan datos). Botones «Vender», «Editar» y «⋯».
  - Tres cifras resumen «Ha gastado», «Compras» y «Última compra».
  - En «Sus compras», cada pestaña lleva un contador para Todas, Con factura, Por resolver y Sin factura.
  - Filas con fecha, glosa, comprobante, medio de pago, local y monto. Si la compra no tiene factura, la fila lleva «Pedir factura».

## Resumen de varios locales

La vista «Todos los locales» distribuye los indicadores en dos columnas de 40 % y 60 %. La selección activa determina qué establecimientos se incluyen en la comparación.

- **«Venta de hoy».** «$1.352.000», con la variación en verde frente al mismo día de la semana pasada, los tickets y el promedio.
- **«Ventas por día».** Una línea por local (Retail, AABB · Fast Food y Restaurante) con su leyenda, más el mejor día y el promedio.
- **«Ventas por local».** Barras horizontales con el monto en texto.
- **«Ticket promedio».** Una línea con relleno degradado.

El pie del menú muestra el total de hoy y «3 de 3 cajas» en verde. Pasa a ámbar si un local tiene datos pendientes, con «sin enviar desde las 11:42».

## Kardex y reposición sugerida

**Explicación del saldo.** Tarjeta clara de unos 460 px.

- **Arriba.** El encabezado «Botella térmica 600 ml · Retail», el saldo gigante en color de acción (**47**) y la pregunta «¿Por qué hay 47 unidades?».
- **Movimientos.** Cada fila lleva un separador y una cifra alineada a la derecha. Una entrada de 60 unidades, 11 ventas y 2 unidades de merma dejan 47 disponibles.
- **Detalle.** Cada fila se expande con bodega, fecha y comprobante («Retail · 12 dic · Guía 004512»).
- **Diferencia.** Si el saldo no cuadra con la suma, aparece el aviso rojo «Diferencia de 3 unidades» con el botón «Ajuste por conteo».

**Reposición sugerida.**

- **Aviso ámbar.** La esquina superior derecha indica «3 mínimos se quedan cortos · según lo que se vende en Retail esta semana».
- **Ficha del producto.** Con «Dónde se vende» y la etiqueta ámbar «Poca existencia», junto a la cantidad.
- **Recuadro «Mínimo en Retail».** Muestra «Actual 9» y «Sugerido 14» en color de acción, con la explicación «Vende 1,6 al día, 30 % más que el mes pasado. Tu mínimo se queda corto».
- **Edición.** Un campo con 14, «Guardar» y «Cancelar».

Guardar actualiza el mínimo. Los pedidos y traslados se crean por separado. Una sugerencia pendiente se puede editar. Si se acepta, la fila verde indica «Mínimo actualizado a 14». Si se descarta, la fila se oculta y se conserva en el historial.

## Asistente de puesta en marcha

Una columna centrada de unos 460 px sobre fondo claro. Cada paso es una fila de unos 48 px, con un círculo a la izquierda y la pregunta en negrita.

1. ¿Qué local es?
2. ¿Qué terminal Getnet usa?
3. ¿Qué impresoras tiene?
4. ¿Está activo DTE Monitor de Blueline?
5. ¿Hay folios disponibles?
6. ¿Quién trabaja en esta caja?

| Estado del paso | Diseño |
|---|---|
| Hecho | Círculo relleno con visto en color de acción y fila blanca con borde. Debajo, la prueba que lo dio por listo («Impresión de prueba enviada 10:42»). |
| Actual | Fila un poco sangrada, borde del color de acción y círculo vacío. |
| Pendiente | Fila más pequeña y atenuada, con texto gris. |
| Con problema | Círculo ámbar y un mensaje rojo breve («Impresora sin respuesta»). |

Abajo, el botón «Terminar y abrir caja», de ancho completo y 50 px de alto. Queda deshabilitado mientras falte un paso. Con los seis pasos hechos pasa a color pleno y aparece debajo, en verde, «Caja lista para vender».

## Vistas móviles

**Propuesta para el prototipo a 390 × 844 px.**

- **Encabezado.** Fijo, de unos 64 px. Lleva el botón de menú, el título, el local y la caja con su punto de conexión, la sincronización (con un contador ámbar si hay envíos pendientes) y el avatar.
- **Contenido.** Una sola columna con márgenes de 16 px y tarjetas de ancho completo.
- **Barra inferior.** La barra fija de unos 96 px muestra el total a la izquierda (28 px, peso 700) y la acción principal a la derecha (50 px de alto). Las acciones secundarias van dentro del contenido, nunca en la barra.
- **Hojas y diálogos.** Las hojas inferiores tienen asa y esquinas de 20 px. Los diálogos centrales ocupan el 90 % del ancho.
- **Teclado.** Con el teclado abierto, el campo activo y el botón de confirmar quedan sobre el teclado. Ninguna acción principal queda fuera de vista.

| Vista | Diseño |
|---|---|
| Catálogo | Lector con «+» y botón de cliente, búsqueda, chips con desplazamiento horizontal y tarjetas de producto de ancho completo con iniciales, nombre, precio y existencia. |
| Carro | Tarjeta «Cuenta» con líneas, cantidad, papelera, subtotal y total. **Pago** queda fijo abajo. |
| Pago | Hoja con total y medios disponibles según la conexión. Con efectivo, mostrar importe recibido, montos rápidos y vuelto. Con Pago offline, solicitar el número del comprobante del terminal de respaldo. |
| Resultado | Hoja con visto verde «Venta registrada», boleta, pago e impresión por separado y **Nueva venta**. |
| Despacho | Buscador, chips «Lo que sueles mandar», líneas con código, «hay N» y cantidad editable, y el pie fijo «2 productos · 36 piezas · Despachar». |
| Pendientes | Hoja «Estado de esta caja» con la hora del último envío confirmado y la lista de ventas pendientes. No muestra otras cajas. |
| Autorización | Diálogo con la etiqueta ámbar «Requiere autorización de Supervisor», la acción y el monto, el usuario, la contraseña y «Autorizar» en oscuro. |
| Conexión | El encabezado muestra el avance de los envíos confirmados y vuelve a verde al terminar. La cuenta sigue disponible y la consulta de pendientes es opcional. |
| Recepción | Líneas con lo despachado, el campo de lo contado y «cuadra» en verde o «faltan 2» en rojo. Un recuadro rojo tenue explica la incidencia, con «Declarar recepción». |
| Descuento | En el teléfono del autorizador, la tarjeta ámbar «Esperando tu autorización» con porcentaje, local, caja, quién lo pide, la cuenta regresiva y «Rechazar» / «Autorizar». |
| Resumen con descuento | Subtotal, rebaja autorizada, IVA incluido, total grande y acción **Pago**. |
| Retiro | Diálogo «Efectivo del turno» con «Retiro» / «Ingreso», importe, motivo con fichas, autorización con usuario y contraseña del Supervisor y del cajero, «Registrar» y «Listo». No muestra saldo. |
| Cierre ciego | Conteo por denominación, total contado y cierre del terminal antes de confirmar la declaración. Reservar el efectivo esperado y las diferencias a Finanzas. |
| Tablero | Indicadores apilados por prioridad (venta de hoy, ventas por local, por reponer), sin desplazamiento horizontal y con un color por local. |

**App en la máquina Getnet.** La caja en formato vertical usa una pantalla de unos 360 × 700 px. Bajo la barra de estado de Android, el encabezado muestra el local, la máquina y la cuenta («Getnet 2 · Pedido 48»), el estado de conexión y el avatar.

| Vista | Diseño |
|---|---|
| Catálogo | Lector con «+», chips de grupos y productos en dos columnas con el mismo color por categoría que la caja. El producto elegido lleva borde de color de acción y su cantidad. Barra inferior con la cuenta, el total y «Ver cuenta». |
| Cuenta | Cada línea muestra cantidad, nombre, detalle e importe. El pie presenta subtotal, IVA incluido y total destacado. Una nota indica que el importe se envía automáticamente a la aplicación de pago. «Cobrar $…» a lo ancho y «Seguir agregando». |
| Cobro | Total grande, indicador giratorio y «Esperando el pago». Los pasos indican el registro del intento, el envío del monto y la espera de respuesta. Un aviso ámbar explica que, si la aplicación se cierra, tamboPOS consulta primero el estado del pago. Sin botón para cobrar de nuevo. |
| Pago aprobado | Visto verde, total, tarjeta enmascarada y N° de aprobación. Estado de la boleta («imprimiendo aquí» o «impresa en esta máquina») y del pedido o la cuenta. La máquina imprime la boleta con el timbre electrónico del SII en forma de código de barras apilado. La precuenta no lleva timbre. «Nueva venta» y «Reimprimir boleta». |
| Identificación | El garzón escribe su ID en cuatro casillas con teclado numérico. «Ingresar» se activa al completar el ID. |
| Mis mesas | Las mesas asignadas al garzón se presentan en una lista con nombre, detalle y total. Las libres ofrecen «Abrir ›». «Abrir mesa». |
| Enviar ronda | El catálogo con la cuenta de la mesa y «Enviar ronda». Al enviar, un aviso verde con las estaciones que imprimen («Ronda 1 enviada · Parrilla y Barra»). Cada plato se imprime según su destino de impresión y la mesa aparece en la caja con el origen «desde Getnet 1». |
| Mesas | En Restaurante se distribuyen en tres columnas, blancas si están libres, en color de selección si están ocupadas y en ámbar si piden la cuenta, con su total. «Abrir mesa». |

La maqueta dibuja la carcasa roja, sin logotipos de terceros. En el terminal Getnet, priorizar la cuenta, el local, el importe y la respuesta. En la tablet de cocina, dar el espacio principal a las partidas y a la acción de la estación. Probar cada vista en el equipo real, incluido el teclado virtual.
