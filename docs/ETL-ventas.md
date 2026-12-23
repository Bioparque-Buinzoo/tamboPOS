# ETL de ventas de tamboPOS

**RT-ERP-01.** tamboPOS debe permitir que la ETL de Buinzoo extraiga las ventas de cada local por período, consolide los datos en MySQL `ventas_resto` y alimente los procesos habilitados para Softland. La misma consulta sirve para cerrar el día, recuperar ventas tardías y revisar períodos históricos.

## 1. Cómo se extraen las ventas

La interfaz de lectura separa las tablas operativas de tamboPOS de los datos que consume la ETL. La propuesta es publicar cinco vistas SQL en un esquema de integración estable. También se pueden materializar las vistas o usar una interfaz equivalente que conserve los nombres lógicos, los tipos, las claves y los resultados.

| Etapa | Responsabilidad |
|---|---|
| Identificar el local | Asociar cada fila a un local y a su flujo `parque`, `comercializadora` o `karibu`. Usar un código estable en cada entidad o una correspondencia inequívoca en la extracción. El rubro de la venta por sí solo no identifica el flujo. |
| Leer el período | Incluir el inicio y excluir el fin de la ventana `[inicio, fin)`. Devolver todas las filas vigentes del período en cada lectura, incluidas las ventas tardías y las correcciones con su clave original. |
| Consolidar | La ETL combina `fecha` y `hora` para calcular `fecha_hora` e inicia `softland_status` en cero. Mantener las tablas y los identificadores de destino en MySQL. |
| Publicar | Conciliar por clave, local, fecha y flujo. Validar en pruebas los informes internos y la ruta de cada razón social antes de habilitar los envíos a Softland. |

Para los 34 locales previstos, contrastar el alcance con el catálogo activo y registrar por local el código estable, identificador de destino, flujo, vigencia y origen antes y después del cambio. Acordar cualquier columna auxiliar de localización por separado y seleccionarla explícitamente. Las consultas actuales usan conversiones de SQL Server. Si cambia el motor, ajustar el conector o las conversiones de lectura y verificar que los resultados coincidan.

**Alcance.** La emisión en caja y la carga al ERP tienen estados y tiempos distintos. La recepción de compras de Softland (RT-ERP-02), la consulta de existencias (RT-ERP-03) y las integraciones de documentos tributarios que usan MySQL `ecommerce` se procesan por separado.

### Ventas que requieren conciliación

**Descuentos de caja.** Buinpass y el motor de descuentos conservan el detalle del beneficio, su uso y su comprobante fuera de las cinco vistas. El registro de uso identifica la venta y su sistema de origen. Para ETL-05, comparar la cabecera, los ítems y el pago de una venta de $10.000 con $3.000 de descuento y $7.000 cobrados sin vuelto. Verificar que la rebaja se aplique una vez, que el pago neto sea $7.000 y que vincular después el documento tributario electrónico (DTE) conserve la misma venta.

**Pago offline.** Enviar el cobro externo de Transbank u otra marca con su referencia en texto y con el código de medio que homologue Finanzas. No sumarlo al efectivo ni generar una comanda de efectivo por ese cobro. Si se sincronizan dos veces los $7.000 del comprobante `000123` debe existir una sola venta externa, un pago y una rebaja. Conservar fecha de venta y emisor. El folio y el comprobante tienen funciones diferentes.

**Documento pendiente.** Mientras DTE Monitor confirma el folio, mantener la venta, su pago y el cierre con el identificador interno. Publicar los registros que requieren folio al verificar el número definitivo y el tipo de documento. Nunca inventar un folio transitorio. Si llega tarde, reconstruir la ventana de origen y conciliar caja, documento y pago. Contar una sola vez el turno y la comanda de efectivo. Incluir las ventas pendientes de publicación en el cuadre de transición.

## 2. Diccionario de las cinco vistas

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
| `cantidad` | `DECIMAL(18,4)` | No | Cantidad neta acumulada del SKU en el documento. |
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

## 3. Demostraciones con datos ficticios

| Caso | Entrada de prueba | Qué debe poder comprobarse |
|---|---|---|
| Efectivo y vuelto | Boleta `000041`, dos líneas del SKU `0007` a $4.000 y efectivo de $10.000 con $2.000 de vuelto. | Una cabecera de $8.000 y un ítem por 2,0000 unidades. Pagos positivos de $10.000, vuelto de $2.000 y neto de $8.000. La comanda aparece en efectivo. |
| Clave de pago repetida | Dos movimientos con idéntica forma y comprobante, uno de $10.000 y otro de -$2.000. | Una línea agrupada de $8.000. Los totales positivos y el vuelto de cabecera se calculan sobre los movimientos antes de agrupar. Validar esta conciliación con el lector actual. |
| Pago mixto | Boleta de $9.500 con $2.500 en efectivo y $7.000 en tarjeta, sin vuelto. | Dos formas de pago y una sola comanda en efectivo por su componente de $2.500. |
| Reversa | Nota de crédito de $4.000. | Total de -$4.000. Conciliar el signo de los movimientos asociados con Finanzas. |
| Frontera de día | Venta A al inicio exacto de la ventana y venta B al fin exacto. | A se incluye. B corresponde a la siguiente ventana. La unión de ambas no duplica ni omite documentos. |
| Relectura | Repetir la misma ventana, corregir un documento e incorporar una venta offline tardía. | La primera repetición no altera los totales. Luego se actualiza la misma clave y se incorpora solo la venta nueva. Revisar aparte lo ya enviado al ERP. |
| Dos locales | El mismo tipo y número de documento en dos locales con distinto flujo. | Se mantienen ambos, sin mezclar sus líneas, pagos ni turnos. |
| Turno abierto y cliente genérico | Turno sin cierre, caja `002` y cliente genérico. | Conservar los campos de cierre nulos, el código de caja tal como llegó y el cliente `000000` cuando aplique. |
| Canje web | En etapa 2 se genera una venta sin medio de pago. | Antes de habilitarla, acordar cómo distinguir el canje de una venta con pago faltante y evitar que genere un segundo ingreso en el ERP. |

## 4. Ocho condiciones para aceptar la integración

Estas comprobaciones están pendientes. En M1 basta una muestra acordada. En M3 se necesita probar el lector de la ETL en un destino aislado, con datos representativos que incluyan turnos abiertos y cerrados, documentos sin hora y ventas sin cliente identificado. Repetir las pruebas por local o grupo antes de autorizar el corte.

| Control | Prueba | Evidencia solicitada |
|---|---|---|
| ETL-01 | Consultar las cinco entidades por rango para todos los locales del alcance. | Inventario de locales y flujos, rango, volumen y resultado por entidad, incluidos períodos sin ventas. |
| ETL-02 | Comparar nombres, tipos, semántica y nulabilidad de las 51 columnas. | Diccionario completo, mapeo de origen y excepciones aprobadas. |
| ETL-03 | Comprobar las claves por local y la agregación de SKU y movimientos de pago. | Comparación de cantidades antes y después de agrupar, con muestras del detalle. |
| ETL-04 | Buscar duplicados y filas sin cabecera en la misma ventana. | Cero claves duplicadas y cero ítems o pagos huérfanos. |
| ETL-05 | Conciliar reportes de caja con documentos, ítems y pagos. | Comparación por local y día que incluya notas de crédito, múltiples medios, descuentos y vuelto. |
| ETL-06 | Cambiar una venta de laboratorio y releer el período. | La clave existente se actualiza, el conteo no aumenta por la corrección y los totales se explican. |
| ETL-07 | Revisar el rol del lector en el origen con TI. | Evidencia de acceso de lectura y ausencia de permisos de escritura sobre tablas operacionales. |
| ETL-08 | Medir rendimiento y entregar el mapeo de cada columna. | Volumen por local y período, tiempos, carga observada, umbral acordado y documentación versionada. |

## 5. Coexistencia y corte

1. **Definir la muestra y los criterios.** Acordar con Finanzas qué locales, turnos, fechas, documentos y totales se compararán. Identificar compras, boletas, notas de crédito, cajas abiertas y datos sin hora.
2. **Comparar en un destino aislado.** Reproducir las mismas operaciones de prueba con ambos orígenes o usar una muestra histórica controlada equivalente. No publicar en Softland desde la ejecución paralela. Contrastar claves, cantidades y totales por flujo, local y día.
3. **Acordar la fuente de cada operación.** Si la caja piloto comparte local con una caja antigua, identificar inequívocamente las ventas de cada origen y prevenir colisiones de folios, turnos y comandas. Si no es posible, realizar el corte por local completo. No duplicar una venta en ambos sistemas.
4. **Cambiar la lectura.** Mantener rutas históricas para los períodos anteriores y definir cómo resolver ventas tardías durante la transición. Separar la confirmación de lectura central de la señal de última conexión de cada caja.
5. **Detener y recuperar si hay discrepancias.** Suspender el avance del grupo afectado, preservar documentos confirmados y pendientes, resolver quién trata las ventas ya enviadas a Softland y reactivar el origen acordado desde el corte verificado. Conservar evidencia de la conciliación.

Antes del piloto, confirmar si sigue vigente la relectura del día y los tres anteriores, con una actualización más frecuente de cajas y efectivo. Prever una relectura histórica para ventas que se sincronizan después de esa ventana. Validar si existen documentos directos sin comanda y cómo representarlos. Quedan pendientes las cargas y pruebas sobre bases de datos.
