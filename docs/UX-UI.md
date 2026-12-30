# UX/UI de tamboPOS

**Diseño de las pantallas de tamboPOS** · actualizado el 29 de diciembre de 2026 · Uso interno de Desarrollo

En tamboPOS, el operador debe poder reconocer **qué está vendiendo, cuánto va a cobrar y en qué estado está la operación** sin cambiar de pantalla. La maqueta de Buinzoo usa pesos chilenos y permite probar las decisiones de diseño con situaciones de tienda, mesón, restaurante y bodega.

**Caja inicial.** El catálogo y la cuenta comparten la pantalla. La ubicación del total y del botón de cobro se mantiene cuando se agregan productos.

**Alcance.** Los ejemplos del recorrido simulan una jornada de trabajo. En la caja operativa, cada cambio de estado dependerá de una acción del operador o de una confirmación del sistema. Las pruebas del prototipo deben cubrir ambos casos y las situaciones en que se interrumpe la conexión.

## Portada de tambopos.app e inicio de sesión

En `/`, «Un día» ocupa la pantalla. Entre las 08:00 y las 20:12, el recorrido muestra **15 escenas y una despedida en 9 capítulos**. Dura **3 min 22 s (202 s)** a velocidad normal. El índice incluye la despedida como entrada 16.

| Tramo | Qué debe poder hacer el visitante | Cómo revisar la maqueta |
|---|---|---|
| Entrada | Elegir cuándo empezar sobre la foto de la caja de Retail. | Confirmar que la marca y **Un día** restablezcan la portada. Probar **Iniciar sesión** antes de reproducir. |
| Recorrido | Reproducir, pausar, saltar desde **Escenas**, arrastrar la barra y cambiar la velocidad. | Pausar en el corte de internet, avanzar a la sincronización y retroceder diez segundos. Verificar que hora, texto, encuadre y estado de la caja correspondan al punto elegido. |
| Narración | Escuchar la pista pregrabada o leer el relato con la voz silenciada. | Cambiar de escena y de velocidad, volver a activar la voz y comprobar la sincronía. Ocultar la pestaña debe pausar la reproducción. Si falla la pista, verificar el texto y el reintento desde el altavoz. |
| Despedida | Desde 03:11, elegir **Explorar el producto** o **Volver a ver**. | Al llegar a 03:22, comprobar que las dos acciones sigan disponibles. La primera abre `/producto#inventario` y la segunda vuelve a las 08:00. |
| Producto | Recorrer Inventario, Dinero, Tablero, funciones, rubros, preguntas y cierre. | Probar **Lo que hace** en `/producto#inventario`, cambiar las vistas de `/producto#rubros` y abrir una respuesta en `/producto#preguntas`. |
| Móvil y movimiento reducido | Leer la explicación sobre la maqueta y abrir el índice desde la hora y el título. | Probar el menú, los atajos de teclado y los cambios de encuadre inmediatos con movimiento reducido. |
| Ingreso público | Abrir `/ingresar` e ingresar correo y contraseña. | La maqueta responde «Este usuario no existe en el sistema.» y borra la contraseña. El RUT y la clave del recorrido corresponden al ingreso del cajero. |
| Tras autenticarse (previsto) | Abrir el único destino disponible o preguntar **¿Dónde quieres entrar?** al haber varios. | Comparar un usuario de tienda con uno de Karibu habilitado para Restaurante y Cocina. Mostrar el local y, en Cocina, la estación. |

**Prueba con teclado.** Espacio o K alternan la reproducción y la pausa. J o flecha izquierda retroceden diez segundos. L o flecha derecha avanzan diez. Inicio y Fin llevan a los extremos del recorrido. M controla el sonido, F alterna la pantalla completa cuando está disponible y Esc cierra el panel abierto.

**Criterio de aceptación de la portada.** La cabecera mantiene visible **Iniciar sesión** desde la apertura hasta la despedida, en escritorio y móvil. En pantalla completa se muestra solo el reproductor. El visitante puede cambiar el motivo de la devolución. Las demás acciones de caja se representan mediante animaciones. La demostración nunca envía pedidos, cobros ni boletas reales.

## Primera maqueta en Windows

Empezar por la caja vacía, la cuenta con varios artículos, el cobro, la venta registrada y el aviso de venta sin internet. La misma pantalla debe pasar de una cuenta vacía a un cobro confirmado y seguir siendo comprensible al perder internet. En la prueba, confirmar que el operador distingue una venta guardada en el equipo de una ya recibida por el servidor.

| Zona | Qué debe tener | Comportamiento esperado |
|---|---|---|
| Menú lateral | Icono y nombre, sección activa destacada, posibilidad de contraer. | Mostrar solo los módulos autorizados para el perfil. |
| Encabezado | Identidad del operador, caja y conexión a la vista. | Mostrar local, caja, turno y estado de sincronización. En contingencia, agregar folios disponibles. |
| Catálogo | Lector y búsqueda arriba, categorías y productos debajo. | Devolver el foco al lector después de agregar un artículo. Cuando se abra un diálogo, bloquear la entrada del lector en los campos de monto o autorización. |
| Cuenta | Cantidad, descripción e importe por línea. | Mostrar también variantes, extras, exclusiones y descuentos. Diferenciar líneas nuevas de rondas ya enviadas. |
| Total y acción | Importe destacado junto a una acción principal. | Probar «Pago $21.980» en CLP. Deshabilitar el cobro si la cuenta está vacía o existe un intento sin resolver. |
| Resultado | Confirmación inequívoca y camino a la siguiente venta. | Separar pago, boleta e impresión. Si falta imprimir, ofrecer recuperación sobre la venta existente. |

### Una estructura para los tres rubros

| Contexto | Qué debe dominar la vista | Acción que requiere especial cuidado |
|---|---|---|
| Retail | Búsqueda por código, variante, cantidad y precio. | Rectificar una línea sin repetir el artículo ni perder el foco del lector. |
| Fast Food | Categorías, combo, opciones requeridas y extras con su importe. | Con pago confirmado, mostrar el número de pedido y generar el trabajo de cocina una sola vez. |
| Karibu | Mesa, garzón, ronda en edición, rondas enviadas y estado por estación. | «Enviar ronda» incorpora solo lo nuevo. La precuenta y el cobro posterior conservan las rondas previas. |
| Cocina Android | Estación, número de pedido o mesa, tiempo, cantidades y modificadores. | Pasar de Confirmado a En preparación y luego a Preparado. Recuperar lo completado con papel sin repetir la preparación. |

## Guía visual para el equipo

Medidas de la maqueta de tamboPOS en escritorio. Son puntos de partida para el prototipo. Validar el tamaño efectivo de cada control en la pantalla táctil real.

| Elemento | Medida en la maqueta | Criterio para el prototipo |
|---|---|---|
| Tipografía | Work Sans para texto y pantallas. Grold Rounded para títulos y cifras grandes. | Priorizar lectura rápida de descripción, cantidad y precio. Usar números de ancho uniforme para comparar montos. |
| Total y acción | Total de 30 px y peso 700. Botón principal de 50 px de alto. | El importe y la acción deben quedar visibles con un carro largo y con el teclado en pantalla. |
| Superficies | Lateral oscuro, área de trabajo clara y paneles blancos. Radio de 16 px en la cuenta, 12 px en productos y en el cobro, y 18 px en el marco de la caja. | Usar los mismos componentes para búsqueda, línea, botón y diálogo en todos los rubros. |
| Distribución | Catálogo flexible a la izquierda y cuenta de 330 px a la derecha. | La lista de productos y el detalle de cuenta se desplazan por separado. Mantener el total fijo. |
| Estado | Color de acción o selección, ámbar para advertencia, verde para éxito y rojo para diferencias. | Acompañar color con texto y símbolo. Una diferencia debe indicar artículo, cantidad y siguiente acción. |

**Propuesta de interacción.** Mantener una sola acción principal por diálogo. Permitir navegar con teclado y tocar los controles sin depender del puntero. F9 se propone como acceso a cobro. Antes de adoptarlo, comprobar el teclado y los atajos de la caja. Un segundo toque o la repetición de una tecla nunca deben originar otro cargo.

## 01 · Venta guiada y pago

En la primera venta, una ayuda breve señala dónde empezar. Debe poder cerrarse sin perder el carro. Al sumar una línea, mover solo el contenido necesario para que el operador pueda reconocer lo que acaba de ingresar.

**Escenas de apertura y venta.** Camila elige tienda y caja, declara un fondo de $20.000 y escanea el peluche y la botella. La ayuda pasa del buscador al botón **Pago $21.980**.

**Pago en efectivo.** Con $20.000 recibidos, faltan $1.980 y **Confirmar pago** sigue deshabilitado. Con $30.000, se muestran $8.020 de vuelto. Tras confirmar, aparecen la boleta `000124`, el pedido 1032 y el estado de impresión.

**Pagos con Getnet.** En el mesón, la caja envía el importe a la máquina y espera la confirmación del pago por C2C antes de enviar el pedido 47 a cocina y armado. Con App to App, Martín toma el pedido 48, cobra e imprime en la máquina. En el prototipo, separar «Esperando terminal», «Aprobado», «Rechazado» y «Por conciliar». Si se pierde la respuesta, ofrecer revisar el intento en curso y bloquear un segundo pago por el mismo saldo.

**Cierre de mesa.** En Restaurante se elige al garzón que cobró y se registra un solo medio. Para la mesa 7, la demostración de efectivo calcula el vuelto y deja la mesa abierta. La alternativa **Tarjeta con voucher** registra la operación `000187` ya aprobada, cierra la mesa y emite la boleta `000321` sin iniciar otro cobro.

## 02 · Recepción de compra y despacho

Distinguir una entrada de compra de un traspaso interno. La primera llega desde Softland. El formulario permite consultar el documento recibido, sus líneas y el resultado de la carga. Evitar que una revisión manual vuelva a ingresar la misma compra.

**Estados de pantalla.** Origen, destino y documento · Primera lectura y cantidad · Detalle de tres artículos · Registro confirmado.

En un traspaso deben leerse origen, destino, unidad y cantidades antes del despacho. Mostrar por separado la cantidad solicitada, la despachada y la recibida. El despacho deja mercancía en tránsito hasta que la bodega solicitante la reciba.

**Estados de pantalla.** Preparación del despacho · Salida en tránsito.

## 03 · Pérdida de internet

Reservar una franja fija para el estado de la caja. El operador debe saber si puede seguir vendiendo, si sus operaciones quedaron guardadas y qué está pendiente.

**Escena de las 11:42.** La cámara enfoca «Sin conexión · 2 ventas guardadas en el equipo». Quedan 410 folios. Camila elige **Pago offline · Boleta** y registra el número de operación `000123` de un pago aprobado en el terminal de respaldo. La caja guarda la venta `#1051`, emite la boleta `000127` y muestra tres ventas guardadas y 409 folios.

| Condición | Respuesta de la caja |
|---|---|
| Venta nueva con folios disponibles | Habilitar solo Pago offline con boleta. Mantener **Guardar venta y emitir boleta** deshabilitado hasta ingresar el comprobante como texto, conservando los ceros iniciales. |
| Sin capacidad de emisión verificable | Mostrar «Sin folios disponibles para esta caja». Detener el flujo antes de pedir un nuevo cobro. |
| Resultado de pago desconocido | Mostrar «Pago por confirmar · Revisa el intento anterior» y conservar el intento sin iniciar otro cargo al mismo saldo. |
| Vuelve internet | Mostrar el número de envíos confirmados en la barra superior sin interrumpir la venta en curso. |

**Estado de la caja.** En Buinzoo cada PC funciona de forma independiente. En el prototipo, incluir la hora del último envío confirmado. Un tablero central puede informar el último dato recibido de las demás cajas. Durante el corte no prometer información en vivo de otra caja.

## 04 · Cambio, devolución y autorización

Encabezar con el comprobante original. Distinguir artículos que vuelven, artículos nuevos y monto resultante. Exigir el permiso de Supervisor y conservar el motivo, el operador y el número de la venta original.

**Escena de las 12:40.** En el capítulo **Cambios**, la escena **Devolución** abre con «¿Un cambio?». Para la boleta `000119`, el visitante puede elegir un solo motivo entre «Producto defectuoso», «Regalo repetido» y «Compra por error». El guion elige «Regalo repetido». Revisar que la selección sea visible, habilite la solicitud de autorización y figure en la nota de crédito `000041`. El peluche de $12.990 vuelve a la bodega Retail.

Si la venta original no está disponible durante un corte, indicar que se requiere validarla al recuperar conexión. Usar el procedimiento aprobado de devolución y nota de crédito.

## 05 · Recuperación de la conexión

Diferenciar «Volvió internet» de «Todo sincronizado». La venta enviada, la respuesta del terminal y la emisión del documento tributario electrónico (DTE) tienen resultados independientes. Al recuperar una sesión, mostrar lo que queda por resolver sin invitar al cajero a volver a cobrar.

**Escena de las 12:25.** El encabezado avanza desde «Sincronizando · 0 de 3 ventas» hasta «✓ En línea · 3 ventas sincronizadas». El contador aumenta con cada acuse. En paralelo, Camila agrega una botella y una polera a otra cuenta. Comprobar que la sincronización no abra diálogos, desplace el catálogo ni quite el foco al lector.

## 06 · Conteo de un traspaso

Mostrar por línea lo despachado y lo contado. Cuando llegan 10 de 12 unidades, destacar las 2 faltantes antes de confirmar. Proponemos mostrar un identificador de seguimiento después de confirmar. Inventario debe validar el tratamiento de parciales y diferencias antes de habilitarlo.

**Estados de pantalla.** Cantidades por declarar · Primera línea conforme · Segunda línea con faltante · Confirmación e incidencia.

**Ejemplo de traspaso.** Si la solicitud es por seis envases de 1,26 kg y el destino registra 7,56 kg, ambas cantidades coinciden. Antes de declarar la recepción, comprobar la unidad solicitada y la equivalencia vigente de la presentación. Conservar los estados **ABIERTA → ENVIADA → EN PROCESO → DESPACHADA → RECEPCIONADA** y el número de cada comprobante.

## 07 · Solicitud y aplicación del descuento

Hacer visible el importe original, el estado de la solicitud y el resultado aplicado. En la precuenta de Karibu el garzón conserva su perfil. El cajero aplica la rebaja autorizada según las reglas del motor de beneficios. La autorización desde el teléfono requiere una decisión de alcance.

**Escena de las 16:11.** **Descuento** → **Beneficios** → código del establecimiento → **Consultar descuento**. La cuenta de $27.980 mantiene el total mientras aparece «Consultando descuento…». Al ver «✓ Aplicado», comprobar la rebaja de $5.596 (20 %), el total de $22.384 y los tres usos restantes del mes.

**Alternativa por validar.** **Pedir autorización** es otra opción del diálogo. Para una solicitud por teléfono, probar la notificación, la respuesta del autorizador y la rebaja visible en el carro.

**Prueba de interacción.** Cambiar el producto elegible por otro de igual precio que esté excluido. Recalcular el beneficio y pedir confirmación del nuevo total antes de enviar el monto al terminal. Una solicitud que desaparece del teléfono no basta para acreditar el descuento.

## 08 · Movimientos de efectivo

El formulario diferencia el sentido del movimiento y registra importe y motivo. Si AABB/Retail/TI adoptan este flujo, la confirmación debe identificar origen, destino y responsable. El control de caja fuerte queda pendiente de validación.

**Escena de las 17:30.** Retiro de $40.000 de Caja 1 hacia la caja fuerte de Retail. La supervisora y la cajera se identifican para autorizarlo. El movimiento registrado muestra el monto y el motivo sin revelar el saldo.

## 09 · Cierre de turno

**Cierre ciego.** El cajero cuenta el efectivo por denominación y confirma su declaración. El efectivo esperado, los acumulados de ventas del sistema y las diferencias quedan reservados a Finanzas.

**Escena de las 18:31.** Billetes y monedas suman $48.450. **Generar cierre en Getnet** muestra la impresión del voucher y la carga de los totales informados por el terminal. Cuando están completos, se puede volver a contar o confirmar el cierre. La obtención automática de estos importes se simula en la maqueta y necesita validación con Getnet.

**Revisión de Finanzas a las 20:05.** La declaración supera en $3.490 el efectivo esperado. La venta `#1050` se pagó en efectivo y se anotó como Pago offline. La `#1051` tiene su comprobante `000123` verificado. Finanzas propone **Pago offline → Efectivo** solo para la primera. Cuando la supervisora autoriza el cambio, los totales se actualizan y la diferencia queda en $0. La corrección conserva la venta y deja registro de auditoría sin repetir el cobro.

**Ejemplo de producto.** El panel `/producto#dinero` contrasta el cierre ciego con la revisión de Finanzas en otro turno de ejemplo. Allí se muestra un faltante de $500.

## 10 · Resumen al finalizar el día

Con permisos de consulta, presentar el alcance del tablero, su última actualización y cualquier local con datos pendientes. Comparar el resumen de la jornada con la vista de varios locales.

**Estados de pantalla.** Venta consolidada y reposición · Resumen de varios locales.

## Administración, catálogo y reportes

Administración se organiza por pestañas. Para la primera vista, empezar por **Productos**. El administrador puede buscar un artículo, comparar la lista y consultar su ficha sin perder la selección.

**Productos.** Mantener local, búsqueda, filtros y desplazamiento al volver desde el detalle. La ficha cambia con la selección. En una pantalla estrecha, volver debe recuperar el listado en su estado previo.

**Otras vistas.** Listado y filtros de reposición · Cantidad por peso e importe · Merma por artículo y motivo · Movimientos y traslados en curso · Ficha e historial de compras.

### Explicar un saldo y orientar la configuración

El kardex reconstruye un saldo, por ejemplo 47 unidades a partir de una entrada de 60, ventas de 11 y una merma de 2. Vincular cada movimiento a una bodega, fecha y comprobante. Una reposición sugerida se presenta como recomendación pendiente de revisión.

**Puesta en marcha.** Un asistente guía la instalación de una caja. TI comprueba el local, el terminal, las impresoras, el estado de DTE Monitor de Blueline y los folios disponibles para emitir boletas. Mostrar qué falta y qué prueba permitió dar por listo cada paso.

### Caja, dinero y tableros

En **Dinero**, las opciones de la izquierda cambian el panel de la derecha. Conservar la selección y comprobar los permisos antes de devolver datos de otra caja o perfil.

**Vistas de Dinero.** Ventas del turno y cuadre · Revisión antes de autorizar · Saldo, movimientos y pendientes.

En **Tablero**, cada categoría cambia el conjunto de indicadores. Priorizar el dato actual, su comparación y la acción que permite investigar. Agregar un indicador no incorpora automáticamente un reporte nuevo al alcance.

**Categorías del tablero.** Ventas y comparación de locales · Inventario, rotación y cobertura · Diferencias y medios de pago · Incidencias y cancelaciones · Recurrencia y actividad.

## La misma tarea con menos espacio

Probar cada flujo a **390 × 844 px** y compararlo con escritorio antes de diseñar las APK. En el terminal Getnet, priorizar la cuenta, el local, el importe y la respuesta. En la tablet de cocina, dar el espacio principal a las partidas y a la acción de la estación.

| Vista | Criterio que debe probar el equipo |
|---|---|
| Catálogo | La búsqueda, el producto y el precio se entienden con una columna. |
| Pago | Al abrir el teclado, se pueden leer el monto y la acción. No confundir el botón que confirma un pago con el que consulta su estado. |
| Conexión | Mostrar qué falta enviar sin tapar el dato que está corrigiendo el operador. |
| Aprobación | La solicitud identifica la cuenta y el monto antes de ofrecer una decisión. |
| Tablero | Apilar los indicadores según su prioridad. Evitar barras de desplazamiento en dos direcciones. |

**Vistas móviles.** Catálogo en una columna · Carro al avanzar · Monto y confirmación · Resultado del pago · Detalle del despacho · Panel con alerta · Petición de autorización · Panel recuperado · Incidencia de recepción · Aprobación del descuento · Resumen con descuento · Salida y motivo · Revisión de diferencias · Indicadores apilados.

Ninguna acción principal debe quedar fuera de vista al avanzar en el carro. En el prototipo probar el flujo completo en el hardware real, incluido el teclado virtual. Antes de fijar el diseño de Getnet o cocina, comprobarlo en el equipo que usará cada local.

## Prueba de la primera maqueta

**Objetivo del equipo.** En una caja Windows, ejecutar las tareas sin ayuda del desarrollador. Usar el lector, el teclado y la pantalla táctil. Registrar resolución, escala de Windows, paso que causó confusión y captura del prototipo.

| Prueba | Resultado observable |
|---|---|
| Escanear dos productos y modificar la primera línea | Se actualizan la cantidad y el total. El lector queda disponible para el siguiente producto. |
| Agregar líneas hasta llenar el carro | El operador conserva el total y la acción de cobro visibles, incluso al cambiar de categoría. |
| Desconectar con un folio disponible | Se identifica el modo local. Solo se permite boleta con Pago offline. El comprobante `000123` se conserva al reiniciar. |
| Agotar los folios | Antes de solicitar un pago nuevo, la interfaz explica por qué se detiene la venta en esa caja. |
| Perder la confirmación de un pago | El intento se reconoce al reabrir. El operador puede consultar su estado sin crear un nuevo cobro. |
| Declarar el efectivo con perfil Cajero | Ni la vista, ni los cuadros de ayuda, ni el resumen accesible al cajero revelan el esperado o la diferencia. |

**Registro de resultados.** Anotar la tarea, el tipo de dispositivo, el perfil, la resolución, la escala y el paso donde surgió la duda. Repetir el flujo con el mismo perfil y comprobar que la solución conserve la venta, los permisos y el estado del pago.
