# Ventas de tamboPOS para el ERP Softland

## Historias de usuario y criterios de aceptación

| Historia | Criterios de aceptación |
|---|---|
| Como responsable de Finanzas, quiero enviar las ventas de cada local a Softland para conciliar la recaudación diaria. | La extracción comienza en la puesta en marcha de cada local. Los totales por empresa y día concuerdan con las boletas, notas de crédito, descuentos, medios de pago y vuelto de caja. |
| Como responsable de caja, quiero que una venta sin conexión se contabilice en su día comercial para conservar el cuadre del turno. | Cuando la caja vuelve a conectarse, la ETL incorpora la venta al período en que ocurrió. Repetir la sincronización o la extracción mantiene un único documento y sus pagos. |
| Como responsable de la integración, quiero identificar una corrección sin duplicar lo enviado. | Al releer la ventana, la versión vigente sustituye a la anterior con la misma clave. Las operaciones que ya aceptó Softland se concilian antes de emitir cualquier ajuste. |
| Como responsable de la operación, quiero que la extracción deje las cajas disponibles. | El lector tiene permiso de consulta en las cinco vistas. Carece de permisos de escritura sobre las tablas operativas. El tiempo y la carga de lectura se miden para el volumen acordado por local. |

## Alcance desde la puesta en marcha

En el **sprint 1 de 2027** se migran datos maestros, entre ellos artículos, unidades, recetas, menús, rubros, subrubros, usuarios, locales y bodegas. **Las ventas históricas quedan fuera de la migración.** En el **sprint 8** se prepara la salida de ventas hacia el ERP. En el **sprint 9** el piloto de Retail inicia el envío con las ventas generadas por tamboPOS desde su puesta en marcha.

Registrar en cada local la fecha y hora de inicio, la zona horaria comercial, el identificador de destino, la empresa, el flujo y su vigencia. Si una consulta abarca días anteriores, limitarla al inicio efectivo de tamboPOS en ese local. Una venta del primer turno sigue siendo elegible aunque llegue después de su cierre.

Las compras y las ventas recorren caminos separados. Las entradas nacen en Softland, pasan por una cola en MySQL y se aplican en la bodega central correspondiente a Retail, AABB o Karibu. Los locales se abastecen exclusivamente por traspasos internos. La salida de ventas comienza en las cajas de tamboPOS y termina en Softland.

## Extracción, transformación y carga de ventas

La ETL lee un esquema estable con cinco vistas SQL de tamboPOS. También se pueden materializar las vistas o usar una interfaz equivalente que conserve los tipos, las claves y los resultados.

| Operación | Regla |
|---|---|
| Identificar el local | Asociar cada fila a su local y a su flujo contable `parque`, `comercializadora` o `karibu`, mediante un código estable o una correspondencia inequívoca. La categoría de abastecimiento del local no determina por sí sola su razón social. |
| Leer el período | Incluir el inicio y excluir el fin de la ventana `[inicio, fin)`. Devolver todas las filas vigentes del período habilitado con un mismo corte para las cinco vistas. |
| Consolidar | La ETL combina `fecha` y `hora` para calcular `fecha_hora` e inicia `softland_status` en cero al incorporar una venta. Conservar el estado de envío al releer una clave ya publicada. |
| Enviar y conciliar | Conciliar por local, día y flujo antes del envío a Softland. Distinguir la lectura de una venta de la aceptación del ERP. Ante una respuesta incierta, comprobar el resultado de la operación original antes de repetirla. |

### Ventas que requieren conciliación

**Descuento.** Si una compra de $10.000 tiene $3.000 de rebaja, el pago neto es $7.000. El registro de uso del beneficio identifica la venta y queda separado de los medios de pago. La ETL conserva una sola rebaja, incluso si el documento tributario electrónico (DTE) se completa después.

**Pago sin conexión.** Conservar la fecha de venta, el emisor, la referencia del cobro externo como texto y el medio que homologue Finanzas. Si se sincronizan dos veces los $7.000 del comprobante `000123`, debe existir una sola venta y un pago de $7.000. Ese cobro de tarjeta no genera una comanda en efectivo.

**Documento pendiente.** Mientras el facturador confirma el folio, mantener la venta, su pago y el cierre con el identificador interno. Publicar los registros que requieren folio al verificar el número definitivo y el tipo de documento. Si llega tarde, releer el período de la venta y conciliar caja, documento y pago sin duplicar el turno ni la comanda de efectivo.

## Diccionario de las cinco vistas

Las vistas reúnen **51 columnas lógicas**. Cada clave se interpreta dentro del local. La columna «Admite `NULL`» indica si el dato puede faltar cuando se desconoce o no corresponde. Conservar los ceros iniciales y los caracteres significativos de documentos, SKU, cajas y comprobantes. Los límites de texto se expresan en caracteres.

### Documentos de venta · `etl_ventas_cabecera` · 17 columnas

Una fila por local, tipo y número de documento. Calcular los tres totales de pago sobre los movimientos originales antes de agrupar por forma y comprobante. Así se conservan por separado el importe cobrado y el vuelto.

| Columna | Tipo lógico | Admite `NULL` | Regla |
|---|---|---|---|
| `nro_documento` | Texto, máximo 40 | No | Conservar el formato íntegro del número de documento. |
| `tipo_documento` | Texto, máximo 24 | No | Los tipos vigentes son `boleta` y `nota_credito`. |
| `fecha` | `DATE` | No | Fecha comercial o de emisión según la regla acordada para el documento. |
| `hora` | `TIME` | Sí | Hora comercial. Dejar nula si el origen no la registra. |
| `total` | `DECIMAL(18,2)` | No | Importe del documento. Las notas de crédito llevan total negativo. |
| `suma_items` | `DECIMAL(18,2)` | Sí | Suma de las líneas antes de los ajustes aplicables. |
| `diferencia` | `DECIMAL(18,2)` | Sí | Diferencia entre el total del documento y la suma de ítems. Acordar el sentido de la resta. |
| `descuento` | `DECIMAL(18,2)` | No | Descuento total del documento. |
| `check_cero` | `DECIMAL(18,2)` | Sí | Indicador de conciliación. Vale cero cuando los componentes cuadran. |
| `pct_descuento` | `DECIMAL(9,4)` | No | Porcentaje de descuento. Usar cero si el cálculo no corresponde. |
| `cod_cliente` | Texto, máximo 30 | No | Código de cliente o equivalente operativo. Usar `000000` para el cliente genérico cuando corresponda. La captura de RUT requiere aprobación aparte. |
| `nombre_codigo_descuento` | Texto, máximo 255 | Sí | Descripción asociada al código de cliente o descuento. |
| `cajero` | Texto, máximo 120 | Sí | Usuario que registró el documento. |
| `medio_pago` | Texto, máximo 500 | Sí | Descripción conjunta de los medios de pago. |
| `total_pagos_positivos` | `DECIMAL(18,2)` | No | Suma de los movimientos de pago positivos. |
| `total_vuelto` | `DECIMAL(18,2)` | No | Magnitud positiva del vuelto o de los movimientos negativos de pago. |
| `total_pago_neto` | `DECIMAL(18,2)` | No | Suma de todos los movimientos con su signo. Debe coincidir con `total_pagos_positivos - total_vuelto`. |

### Productos vendidos · `etl_ventas_items` · 6 columnas

Una fila por local, tipo, número de documento y SKU. Consolidar las líneas repetidas del mismo producto. Si varía el precio de un SKU dentro del documento, acordar cómo representar el valor unitario. Para publicar varias filas por SKU se requiere una nueva clave compatible y demostrar que se conservan la conciliación y los datos de destino.

| Columna | Tipo lógico | Admite `NULL` | Regla |
|---|---|---|---|
| `nro_documento` | Texto, máximo 40 | No | Número de una cabecera incluida en la misma extracción. |
| `tipo_documento` | Texto, máximo 24 | No | Debe coincidir con el tipo de la cabecera. |
| `sku` | Texto, máximo 80 | No | Código estable del producto, con sus ceros y caracteres significativos. |
| `articulo` | Texto, máximo 255 | Sí | Descripción del producto. |
| `cantidad` | `DECIMAL(18,4)` | No | Cantidad neta del SKU vendida en el documento. Esta precisión corresponde a las ventas. Las cantidades de compras de Softland se reciben con dos decimales. |
| `precio` | `DECIMAL(18,2)` | Sí | Precio unitario. Especificar el redondeo y si incluye impuestos. |

### Movimientos de pago · `etl_ventas_pagos` · 5 columnas

Una fila por local, tipo, número de documento, forma de pago y comprobante. Sumar los movimientos con la misma clave y conservar el signo de cada uno en el cálculo. Preservar los comprobantes nulos y validar cómo se agrupan los pagos que carecen de referencia.

| Columna | Tipo lógico | Admite `NULL` | Regla |
|---|---|---|---|
| `nro_documento` | Texto, máximo 40 | No | Número de una cabecera incluida en la misma extracción. |
| `tipo_documento` | Texto, máximo 24 | No | Debe coincidir con el tipo de la cabecera. |
| `forma` | Texto, máximo 160 | No | Nombre normalizado de la forma de pago. |
| `monto` | `DECIMAL(18,2)` | No | Importe con signo según corresponda a cobro, reversa o vuelto. |
| `comprobante` | Texto, máximo 160 | Sí | Folio o referencia del pago si existe. |

### Turnos de caja · `etl_cajas_usuarios` · 11 columnas

Una fila por local y turno de caja. Conservar el identificador del turno desde la apertura hasta el cierre, incluso si cambia el día calendario.

| Columna | Tipo lógico | Admite `NULL` | Regla |
|---|---|---|---|
| `id_turno` | Entero de 64 bits | No | Identificador estable del turno en el local. |
| `fecha_comercial` | `DATE` | No | Día comercial del turno. |
| `turno` | Texto, máximo 160 | Sí | Nombre o descripción del turno. |
| `codigo_caja` | Texto, máximo 40 | No | Código de la caja, incluidos los ceros iniciales. |
| `caja` | Texto, máximo 160 | Sí | Nombre de la caja. |
| `usuario` | Texto, máximo 120 | Sí | Usuario que abrió el turno. |
| `activa` | Booleano | No | Estado vigente según el criterio acordado para el turno o la caja. |
| `fecha_apertura` | `DATE` | Sí | Fecha en que se abrió el turno. |
| `hora_apertura` | `TIME` | Sí | Hora de apertura. |
| `fecha_cierre` | `DATE` | Sí | Fecha de cierre. Dejar nula mientras el turno siga abierto. |
| `hora_cierre` | `TIME` | Sí | Hora de cierre. Dejar nula mientras el turno siga abierto. |

### Comandas con efectivo · `etl_ventas_efectivo` · 12 columnas

Una fila por local y comanda cuyo componente de efectivo sea positivo. Incluir las ventas mixtas. Las cajas de apertura y cierre pueden ser distintas.

| Columna | Tipo lógico | Admite `NULL` | Regla |
|---|---|---|---|
| `nro_comanda` | Entero de 64 bits | No | Identificador estable de la comanda en el local. |
| `fecha_comercial` | `DATE` | No | Día comercial del turno asociado. Si falta el turno, aplicar la regla acordada para esas comandas. |
| `turno` | Texto, máximo 160 | Sí | Descripción del turno. |
| `caja_apertura` | Texto, máximo 160 | Sí | Caja en que se abrió la comanda. |
| `caja_cierre` | Texto, máximo 160 | Sí | Caja en que se cerró la comanda. |
| `usuario` | Texto, máximo 120 | Sí | Usuario responsable de la comanda. |
| `hora_apertura` | `TIME` | Sí | Hora de inicio de la comanda. |
| `hora_cierre` | `TIME` | Sí | Hora de término de la comanda. |
| `estado` | Texto, máximo 32 | No | Estado de la comanda según el catálogo normalizado y su definición. |
| `total` | `DECIMAL(18,2)` | No | Importe total de la comanda. |
| `total_pagado` | `DECIMAL(18,2)` | No | Suma de los pagos asociados a la comanda. |
| `efectivo` | `DECIMAL(18,2)` | No | Monto pagado en efectivo. Incluir la comanda solo si este valor es mayor que cero. |

### Reglas de lectura y evolución

- **Precisión.** Expresar los importes en pesos chilenos (CLP) con decimales exactos. Evitar la aritmética binaria de punto flotante. Cualquier otra moneda requiere un acuerdo explícito. Mantener los valores nulos sin sustituirlos por ceros ni texto vacío.
- **Corte de datos.** Acordar zona horaria comercial, fecha de emisión, fecha de negocio, tratamiento de turnos que cruzan medianoche, documentos sin hora y comandas sin turno. Leer las cinco vistas con un corte coherente. Ítems y pagos deben tener cabecera en el mismo local y ventana, incluso durante una sincronización.
- **Acceso.** Usar una cuenta técnica de solo lectura. Repetir la extracción debe dejar intacto el estado operativo. Excluir credenciales, secretos y datos personales innecesarios de vistas, registros de diagnóstico y ejemplos.
- **Rendimiento.** Usar nombres y alias explícitos. Evitar `SELECT *`, la dependencia del orden de las columnas y las decisiones basadas en textos traducibles. Indexar las claves de fecha, local, documento y relación con ítems y pagos. Evaluar la materialización si las consultas son costosas.
- **Trazabilidad.** Para cada columna, registrar el dato interno de origen, nombre publicado, tipo, nulabilidad, transformación, zona horaria, signo, clave y ejemplo aplicable. Versionar las incorporaciones compatibles. Los cambios que alteren nombres, significado, tipos, claves, signos o nivel de agrupación requieren aviso previo, aprobación y un período de transición.

## Ejemplos de conciliación

| Caso | Operación | Resultado |
|---|---|---|
| Efectivo y vuelto | Boleta `000041`, dos líneas del SKU `0007` a $4.000 y efectivo de $10.000 con $2.000 de vuelto. | Una cabecera de $8.000 y un ítem por 2,0000 unidades. Pagos positivos de $10.000, vuelto de $2.000 y neto de $8.000. La comanda aparece en efectivo. |
| Clave de pago repetida | Dos movimientos con idéntica forma y comprobante, uno de $10.000 y otro de -$2.000. | Una línea agrupada de $8.000. Los totales positivos y el vuelto de cabecera se calculan sobre los movimientos antes de agrupar. |
| Pago mixto | Boleta de $9.500 con $2.500 en efectivo y $7.000 en tarjeta, sin vuelto. | Dos formas de pago y una sola comanda en efectivo por su componente de $2.500. |
| Reversa | Nota de crédito de $4.000. | Total de -$4.000. Conciliar el signo de los movimientos asociados con Finanzas. |
| Frontera de día | Venta A al inicio exacto de la ventana y venta B al fin exacto. | A se incluye. B corresponde a la siguiente ventana. La unión de ambas no duplica ni omite documentos. |
| Relectura | Repetir la misma ventana, corregir un documento e incorporar una venta offline tardía. | La primera repetición no altera los totales. Luego se actualiza la misma clave y se incorpora solo la venta nueva. Revisar aparte lo ya enviado al ERP. |
| Dos locales | El mismo tipo y número de documento en dos locales con distinto flujo. | Se mantienen ambos, sin mezclar sus líneas, pagos ni turnos. |
| Turno abierto y cliente genérico | Turno sin cierre, caja `002` y cliente genérico. | Conservar los campos de cierre nulos, el código de caja tal como llegó y el cliente `000000` cuando aplique. |
| Canje de una compra pagada | El canje no recibe un nuevo pago en caja. | Distinguirlo de una venta con pago faltante y evitar un segundo ingreso en el ERP. |

## Aceptación de la salida a Softland

| Condición | Resultado esperado |
|---|---|
| Cobertura | Los locales habilitados permiten consultar las cinco vistas por intervalo, incluso si no hubo ventas. Antes de la puesta en marcha el resultado es vacío. |
| Diccionario | Las 51 columnas conservan nombre, significado, tipo, precisión y nulabilidad. Cada una se puede rastrear hasta su dato de origen. |
| Agrupación | La cabecera es única por local, tipo y número. Las cantidades por SKU y los importes de pago se conservan después de agrupar. |
| Integridad | Cada ventana contiene cero claves repetidas y cero ítems o pagos sin cabecera. |
| Cuadre | Las ventas, notas de crédito, pagos mixtos, descuentos y vuelto cuadran con los cierres por local y día. |
| Corrección | Al incorporar una venta tardía y corregir otra, el conteo aumenta en una sola venta. Una nueva lectura conserva el resultado. |
| Permisos | La cuenta de integración puede consultar los datos y no puede escribir sobre la operación de caja. |
| Rendimiento | Se conocen el volumen por local y ventana, el tiempo de lectura y la carga. Las mediciones cumplen el umbral acordado. |

Si se detecta una diferencia, detener el envío afectado y distinguir las ventas pendientes de las ya aceptadas por Softland. Conservar las claves y los importes de ambas. Tras resolver la diferencia, retomar la lectura desde el último corte conciliado, sin retroceder más allá de la puesta en marcha del local. Las ventas que se sincronicen después de la ventana habitual se recuperan por su fecha comercial.
