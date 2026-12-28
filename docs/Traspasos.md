# Traspasos entre bodegas en tamboPOS

**Objetivo de M4.** Un encargado solicita insumos. La bodega de origen prepara y despacha. El destino cuenta y recibe. Inventario puede reconstruir el recorrido de cada producto por folio y línea, con los comprobantes de salida y entrada y las diferencias pendientes. Esta operación abarca RF-INV-03 a RF-INV-05, RF-COS-01 y RT-ERP-03.

Cada restaurante funciona como bodega. Al migrar se conserva la numeración existente. Otros cuatro locales participan únicamente como bodegas.

## Pantalla de solicitudes

En **Movimientos de bodega** el encargado ve una fila por solicitud y puede abrir el detalle por folio para comparar lo pedido, lo despachado y lo recibido.

| Acción | Comportamiento verificable |
|---|---|
| Nueva solicitud | Elegir bodega solicitante y despachadora distintas y autorizadas. Agregar SKU, presentación, unidad, cantidad y observación. Guardar y enviar. |
| Escanear solicitud | Abrir por folio o código leído sin cambiar de estado. Un folio desconocido o de otra bodega se informa sin revelar movimientos ajenos. |
| Consultar | Buscar, ordenar, paginar, cambiar cantidad de filas y filtrar por ID, usuario de envío, fecha, hora, bodega de despacho, comprobante de salida, solicitante, comprobante de entrada y estado. |
| Ver detalle | Mostrar por línea el artículo, las cantidades solicitada, despachada y recibida, las unidades y las diferencias. Mantener ambos comprobantes, responsables, fechas, horas y observaciones por transición. |
| Exportar movimientos | Aplicar los mismos permisos y filtros. Exportar una fila por detalle. Preservar folios como texto y cantidades con su unidad. Agrupar los totales por unidad compatible. |

## Estados y efecto en inventario

La solicitud pasa por cinco estados. La propuesta mantiene en tránsito las cantidades que ya salieron del origen y siguen pendientes de recepción. Supply Chain debe validar los efectos sobre las existencias y la política de reservas.

| Estado | Responsable y acción | Movimiento propuesto y control |
|---|---|---|
| ABIERTA | La bodega solicitante edita el borrador. | Sin movimiento. Validar artículos habilitados y cantidades positivas. |
| ENVIADA | El solicitante envía y queda registrada la hora. | Congelar la versión solicitada y avisar al origen. Conservar el histórico si se rectifica. |
| EN PROCESO | La bodega de despacho prepara cantidades y registra presentaciones reales. | Verificar disponibilidad y diferencias. Acordar reservas. No anticipar el ingreso al destino. |
| DESPACHADA | El responsable confirma la salida y entrega el comprobante. | Descontar lo despachado del origen y cargarlo en tránsito. No descontar lo solicitado si es distinto. |
| RECEPCIONADA | El destino cuenta, confirma la recepción y obtiene el comprobante de entrada. | Sumar lo efectivamente recibido al destino y descargar la cantidad conciliada del tránsito. Registrar faltantes o excedentes para resolución. |

**Controles.** Autorizar por bodega y acción. Verificar estado y versión en cada paso. Guardar movimiento, comprobante y transición juntos. Una repetición de la misma confirmación devuelve la referencia existente. Rechazar saltos, doble despacho y recepción sin salida. Mantener responsables, hora efectiva, motivo y valores anteriores. Los estados de diferencia y resolución se controlan por línea, separados del estado principal de la solicitud.

**Excepciones por acordar.** Confirmar si se permiten entregas o recepciones parciales, exceso de despacho, faltantes, sobrantes, sustituciones y anulación tras la salida. Hasta definir las autorizaciones, retener la excepción y conservar el historial. Un excedente sin procedencia se deja pendiente de regularización. No crear tránsito negativo. Si se autorizan parciales, cada remesa tendrá su propia referencia para evitar que el segundo despacho se confunda con un duplicado.

## Ejemplo de conciliación · solicitud 6629 de Karibu

| Dato | Resultado |
|---|---|
| Recorrido | BODEGA CENTRAL KARIBU despacha a RESTAURANT KARIBU. El usuario 190 solicita y el 162 entrega. |
| Tiempo | Creación el 12-12-2026 a las 13:27:02. Despacho a las 13:54:29. Transcurren 27 minutos y 27 segundos. |
| Comprobantes | Salida `0000000000463` y entrada `0000000000434`. Quitar únicamente espacios laterales para comparar, conservando ceros iniciales y original. |
| Estado y carga | RECEPCIONADA. El 15-12-2026 a las 11:07:21 corresponde a la carga. Se desconocen la hora y el usuario de recepción. |
| Controles comprobables | 42 detalles distintos. 19 con `diferencia_despacho = 1` y 23 con valor 0. Los 42 tienen `diferencia_recepcion = 0`. En cada fila coincide el texto de las cantidades despachada y recibida. |

| Artículo | Solicitado | Despachado | Recibido | Qué comprobar |
|---|---:|---:|---:|---|
| ABA-SAL-013 · Mayonesa 1,26 kg | 6 | 7.56 | 7.56 | Se cumple 6 × 1,26 = 7,56. Es una posible conversión de envases a kilos. Validar maestro y vigencia. |
| PAN-PAN-007 · Pan molde blanco | 1 | 28 | 28 | Confirmar si se pidió un envase y se despacharon unidades. |
| PAN-DER-003 · Sopaipillas mini | 35 | `1,750` | `1,750` | Consultar valor numérico de origen, formato y unidad. |
| BEB-NAL-AGU-011 · Agua soda | 12 | `19,200` | `19,200` | Conservar el texto recibido hasta identificar la convención de separadores. |

En esta solicitud los campos de diferencia toman los valores 0 y 1. Para investigar las 19 diferencias de despacho, convertir lo solicitado, lo despachado y lo recibido a la misma unidad por SKU. Comprobar primero la presentación y el peso real. El indicador por sí solo no permite concluir si hubo una conversión, un faltante o una merma.

## Datos para migración

Al importar movimientos, leer los 19 campos como texto UTF-8 con separador de tabulación. Desactivar la conversión automática a números para conservar identificadores como `6,629` y `59,696`. Validar los separadores y las unidades antes de interpretar las cantidades.

| Grupo | Campos actuales |
|---|---|
| Solicitud | `nro_solicitud`, `fecha_creacion`, `estado`, `bodega_solicita`, `usuario_pide` |
| Despacho | `bodega_despacha`, `usuario_entrega`, `fecha_despacho` |
| Producto | `detalle_id`, `articulo_codigo`, `articulo` |
| Cantidades | `cantidad_solicitada`, `cantidad_despachada`, `cantidad_recepcionada` |
| Indicadores de origen | `diferencia_despacho`, `diferencia_recepcion` |
| Trazabilidad | `nro_comp_salida`, `nro_comp_entrada`, `fecha_carga` |

**Modelo propuesto.** Separar cabecera, detalle, eventos de estado y movimientos. Incorporar ID de empresa y bodegas, usuario y hora de recepción, usuario y hora de envío, unidades por etapa, factor y versión, cantidad base decimal, causa de diferencia y referencia de regularización. Conservar datos originales. Correlacionar la línea con su origen, solicitud y detalle. No inferir filas faltantes a partir de saltos de numeración.

**Ejemplo con unidad conocida.** Con 20 kg en origen y 2 kg en destino, se solicitan 10 kg, se despachan 9,50 kg y se reciben 9,25 kg. Origen queda en 10,50 kg, destino en 11,25 kg y tránsito pendiente en 0,25 kg. Los 0,50 kg no despachados siguen en origen. El total controlado continúa en 22 kg. Repetir la recepción conserva esos saldos.

**Cruce con Softland.** Una compra externa y la recepción de un traslado interno tienen orígenes distintos. Verificar si el ERP expone también comprobantes internos como entradas de tipo E para algún proveedor habilitado. Identificar el origen antes de contabilizar. Un mismo ingreso físico no puede aumentar dos veces el disponible por aparecer en ambos circuitos.
