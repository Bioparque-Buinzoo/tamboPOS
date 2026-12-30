# Arquitectura propuesta de tamboPOS

tamboPOS distribuye precios, productos y permisos desde la nube a 34 locales. Cada caja conserva el catálogo y los movimientos de su turno. Cuando se restablece la conexión, el servicio central reconoce las operaciones que ya recibió y confirma las nuevas. El piloto deberá demostrar que un reinicio o un reenvío conserva cada venta, pago y movimiento de inventario una sola vez.

## 1. Componentes y límites

Proponemos una aplicación central modular, con un único despliegue inicial del servicio de negocio. Cada caja mantiene una copia de los datos necesarios y un registro local recuperable. La administración y la reportería se centralizan. El primer prototipo debe probar que el cierre y la recuperación siguen funcionando al cortar la conexión y reiniciar el equipo.

| Componente | Responsabilidad propuesta | Prueba para elegir tecnología |
|---|---|---|
| Portal y acceso | Autenticar desde `tambopos.app` y resolver opciones por usuario, módulo, local y estación. | Probar un destino, varios, ninguno, consulta fallida y revocación tras elegir. |
| Cliente de caja | Interfaz táctil y teclado, precios vigentes, sesión, permisos y flujo de cada rubro. | Ejecutar en el modelo real de caja una venta con lector, impresora, pérdida de red y reinicio. |
| Persistencia local | Guardar el movimiento local y el trabajo pendiente en una misma transacción. | Forzar un cierre de la aplicación durante la escritura y demostrar recuperación sin líneas huérfanas. |
| Conector de DTE Monitor | Preparar el TXT completo, entregarlo a un único Monitor en Windows y conciliar la salida con la venta. | Reiniciar entre entrega y confirmación, recuperar un documento móvil y reimprimir sin duplicar. |
| Impresoras térmicas de cocina | Imprimir comandas por estación y copia. Aislar la falla de una impresora. | Retirar el papel de una estación y probar la impresora de respaldo sin interrumpir la APK. |
| Android Getnet App to App | Tomar la cuenta por local y entregar el monto a la app de pago en la misma máquina. | Interrumpir la app al volver del pago. Recuperar el intento sin cobrar otra vez. |
| Conector Getnet C2C | Relacionar caja, máquina e intento desde el servicio de pagos. | Probar dos cajas, dos terminales y respuestas cruzadas o tardías. |
| APK de cocina | Recibir pedidos del local por estación. Registrar preparación y término en paralelo a la impresión. | Completar en papel durante un corte y reconciliar la pantalla al reconectar. |
| Entradas de compra | Recibir una línea por petición, leer periódicamente las pendientes y cargarlas en la bodega central de Retail, AABB o Karibu. | Enviar dos veces la misma línea y cambiar el costo en un tercer intento. |
| API y sincronización | Publicar versiones de maestros. Recibir operaciones con una clave estable y responder con la referencia del resultado previo ante repeticiones. | Interrumpir la respuesta después de guardar y reenviar el mismo mensaje dos veces. |
| Aplicación central | Reglas de venta, caja, pedidos, documentos, inventario, costos, permisos y conciliación. | Rastrear un ajuste desde la venta hasta Finanzas y Bodega. |
| Datos centrales | Mantener movimientos, saldos, costos por fecha y auditoría. | Restaurar una copia de prueba y reproducir el cuadre de un día seleccionado. |
| Capa de lectura de ventas | Proyectar cinco entidades estables desde el modelo nuevo para la ETL que envía las ventas al ERP Softland. | Comparar ventanas completas, correcciones y cobros por local y flujo contra un destino de prueba aislado. |
| Administración | Publicar parámetros, asignar terminales, configurar impresoras, consultar diferencias y pendientes. | Cambiar una tarifa y una ruta de impresión para una sola caja sin alterar las demás. |

**Stack recomendado.** En cada caja Windows con i5 de 14.ª generación, 8 GB DDR5 y térmica para boletas, probar Electron, Angular, TypeScript, SQLite y una instalación propia de DTE Monitor. Las cocinas suman impresoras térmicas para comandas y/o pantallas Android. Para AWS, en `us-east-2`, una API modular Node.js con Express y RDS MySQL. Administración con Angular. Para las dos APK, Kotlin en Android Studio. Los desarrolladores tienen experiencia en este entorno. Probar 10 ventas/min por caja, hasta 680 ventas/min en las 68 cajas fijas y el tráfico de recuperación.

### Límite entre el portal y los módulos

El portal separa la demostración pública del acceso a Administración, Cocina, Mesón, Retail y Restaurante. La identidad del usuario permite consultar las asignaciones. El servidor deduce el destino autorizado y valida nuevamente los permisos cuando se abre el módulo.

| Destino | Ámbito que debe comprobar el servicio |
|---|---|
| Administración | Función y locales permitidos. Publicar precios y revisar cierres son permisos distintos. |
| AABB, Retail o Restaurante | Rubro, local y dispositivo registrados. Al entrar al cliente Windows, recuperar únicamente el turno autorizado. La redirección no abre una caja automáticamente. |
| Cocina | Local y estación. La pantalla y la APK Android comparten la identidad de cada pedido y ronda. |

El inicio interactivo de tamboPOS se mantiene separado de la autenticación técnica de las entradas de bodega, la extracción del ETL y las devoluciones de pago de Getnet. Las integraciones conservan sus contratos. Cada acceso directo exige comprobar los permisos del usuario activo. El cambio de operador en un equipo compartido cancela la sesión anterior.

## 2. Qué debe pasar ante una interrupción

**Caja autónoma.** Las cajas se comunican con AWS y trabajan sin coordinación entre sí durante un corte. Cada una usa solo su propia capacidad de emisión. Durante la contingencia el POS admite boletas con Pago offline y comprobante obligatorio de terminal independiente. La cantidad de folios utilizables define la autonomía.

```mermaid
sequenceDiagram
    participant C as Caja Windows
    participant L as SQLite local
    participant T as Terminal externo
    participant D as DTE Monitor
    participant N as API en AWS
    C->>L: Comprobar que no hay pago incierto y proteger capacidad local
    alt No hay capacidad
        L-->>C: Pausar antes de cobrar
    else Operación habilitada
        C->>T: Cajero digita monto en la máquina
        T-->>C: Cajero verifica aprobación e ingresa comprobante
        C->>L: Persistir pago, venta y trabajos pendientes
        L->>D: Conector local entrega TXT
        D-->>L: Procesar evidencia y guardar referencia
        Note over C,L: La caja recupera pendientes al reiniciar
        L->>N: Al volver internet publicar con las mismas claves
        N-->>L: Acusar el resultado una sola vez por operación
    end
```

El diagrama ilustra la aprobación externa. El cajero intercambia los datos con la máquina de manera manual. Ante rechazo definitivo se cierra el intento sin generar una boleta. Con resultado desconocido se conserva el intento y se impide cobrar otra vez. La cola comercial y el envío tributario se recuperan por separado.

- Registrar por separado la venta, el intento de pago, el DTE, la impresión y la entrega al ERP. La confirmación de uno no demuestra el resultado del resto.
- Conservar por operación el identificador, caja, local, turno, operador, hora local, versión del catálogo y payload de negocio. Si una clave ya usada llega con otro importe o contenido, retener la discrepancia para investigación.
- Al reconectar, enviar operaciones en orden por caja y respetar dependencias. Una devolución debe referenciar la venta de origen. Recuperar los pendientes después de un reinicio.
- Acotar los reintentos y escalar los errores permanentes. Registrar responsable, antigüedad y última respuesta de cada pendiente. No repetir automáticamente una acción externa que podría haberse ejecutado.
- Una mesa en Karibu mantiene una sola caja responsable durante un corte. Evitar traspasos y edición desde otra caja sin conexión. Validar con AABB/Retail/TI la recuperación ante pérdida del equipo.

## 3. Pago, documento y preparación

```mermaid
flowchart TD
    A["Intento de pago registrado"] --> B{"Resultado del proveedor"}
    B -->|Aprobado| C["Aplicar pago una vez"]
    B -->|Rechazo definitivo| D["Permitir otro intento"]
    B -->|Desconocido| E["Bloquear un segundo cobro"]
    E --> F{"Consulta o conciliación"}
    F -->|Aprobado| C
    F -->|Rechazado| D
    F -->|Sin evidencia| G["Pendiente de Tesorería"]
```

**Dos caminos de pago.** App to App origina la instrucción en la propia máquina. En C2C la caja solicita el cobro al servicio de AWS, que conserva las credenciales de Getnet y consulta el resultado. Ambos canales comparten la reserva del saldo y el cierre de la cuenta. En C2C se consulta la transacción por identificador. En App to App se revisa el detalle de ventas del terminal. Se deben resolver los intentos pendientes antes de cerrar el lote.

**Pago no integrado.** Exigir el número de comprobante de Transbank u otra marca en el medio Pago offline. Guardar valor original, monto, terminal, adquirente, operador, turno y fecha. Antes de iniciar el pago verificar disponibilidad de folios y resolver cualquier intento anterior incierto. El terminal requiere su propia autorización.

**Documento.** La caja fija usa su propio DTE Monitor. La venta iniciada en la máquina Getnet se emite desde las API de tamboPOS con el servicio web FirmaDTE de Blueline y se imprime en esa máquina. La Getnet nunca se conecta a la caja local. La impresión física, el documento y el pago tienen confirmaciones independientes.

**Preparación.** En Fast Food, la confirmación del pago genera un pedido con una copia de cocina y dos de armado. Usar una clave por pedido, ronda, estación y número de copia para distinguir una copia prevista de una repetición accidental. Si no hay confirmación física, ofrecer una reimpresión identificada y autorizada. En Karibu, cada ronda se envía antes del pago y solo contiene los ítems nuevos o cambios explícitos. La APK recibe el mismo trabajo lógico que las comandas. Su clave es independiente del número de copias.

### Líneas confirmadas y correcciones de restaurante

La venta y cada ronda conservan los datos que vio el operador. Si el catálogo cambia entre el pedido y el cierre, el sistema puede reconstruir qué se preparó y qué se cobró.

| Operación | Identidad y datos que se guardan | Qué hacer al repetir |
|---|---|---|
| Cotizar | Local, cuenta, versión, identificadores de línea, cantidades, opciones, regla, precios y neto. | Si cambian las líneas, renovar la cotización aunque el bruto coincida. Con un pago en curso, resolverlo antes de editar. |
| Confirmar ronda | Local, cuenta, ronda y versión esperada. Guardar por línea el precio, receta, extras, garzón y ruta vigentes. | Consultar primero la identidad de la ronda. Si coincide con la ya recibida, devolver su resultado. Para una ronda nueva con versión obsoleta, mostrar el conflicto. |
| Corregir un plato | Corrección con identificador propio, línea de origen, cantidad, motivo, autorización y estado de cocina. | Conservar el original y procesar una sola corrección por identificador. Si ya se preparó, derivar la merma. |
| Comprometer insumos | Bodega, insumo, unidad, cantidad y referencia a la línea y al intento o ronda. | Calcular la demanda conjunta. Conservar reserva, liberación y consumo por separado. El cierre no descuenta por segunda vez lo ya aplicado. |
| Distribuir trabajo | Ronda o corrección, estación y versión de ruta capturada. La copia física agrega su ordinal. | Conservar el destino original salvo redirección autorizada. Reimprimir no repite la preparación. |

**Pendiente con AABB/Retail/TI.** Durante un corte no existe una reserva común en tiempo real entre cajas. Registrar la última versión de disponibilidad conocida, conciliar ventas diferentes al reconectar e identificar cualquier faltante. La pausa temporal por equipo averiado es una regla comercial propuesta, independiente del saldo contable. La asignación previa de cupos para artículos críticos queda por evaluar.

## 4. Datos de negocio

| Entidad | Identidad y relación mínima | Regla que proteger |
|---|---|---|
| Local, caja y turno | Local, terminal, turno, usuario y apertura. | Una sola sesión de caja activa por posición según regla aprobada. |
| Venta y línea | Identificador de operación, artículo, precio, cantidad, rebaja y versión de catálogo. | Conservar importes y composición vigentes al vender. |
| Cuenta | Local, bodega de consumo, turno, operador, versión, saldo y mesa si aplica. | Cambiar la asignación de un terminal no cambia el local de una venta. |
| Intento de pago | Cuenta, identificador de intento, canal, terminal, monto y referencia externa. | Evitar cobros repetidos incluso si dos canales compiten por el mismo saldo. |
| Trabajo de cocina | Local, pedido, ronda, estación, versión, operador, hora y estado. | Distinguir la impresión de una copia del avance de preparación. |
| Solicitud y detalle | Empresa, bodegas, folio, línea, comprobantes, unidades y cantidades por etapa. | Cada despacho y recepción genera un solo movimiento por línea y remesa. |
| Recepción de compra | Empresa, sucursal, tipo, guía, línea, SKU, cantidad, costo y acuse. | Una respuesta perdida no duplica el ingreso. Un cambio de contenido requiere conciliación. |
| Documento | Venta, tipo, referencia del emisor, folio y estado. | Reimpresión y nueva emisión son operaciones distintas. |
| Mesa y ronda | Mesa, cuenta, garzón, ronda, ítems y destino. | Una ronda no repite el contenido ya entregado a cocina. |
| Movimiento de stock | Origen, línea, bodega, SKU, unidad, cantidad decimal y fecha efectiva. | Conservar la precisión y distinguir recepción, consumo y reversa. |
| Receta y costo | Producto, versión, vigencia, ingredientes, rendimiento y costo a fecha. | Una receta nueva no modifica el margen histórico. |
| Beneficio y reserva | Beneficio, regla, origen, período, local, cuenta y versión, titular referenciado, intento, vigencia y usos. | Reservar antes de pagar. La fecha de expiración no libera un intento en curso. |
| Uso confirmado | Origen de venta, local, venta, operador, descuento, neto, comprobante y ajuste. | El mismo cierre consume un uso. El DTE puede completarse después. |
| Canje web | Orden, perfil cuando aplique, producto ya pagado y referencia de canje. | Impedir entregar dos veces y no generar un nuevo cobro. |
| Auditoría | Actor, acción, autorización, objeto, instante y resultado. | Conservar quién autorizó cada excepción sin exponer información innecesaria. |

### Recorrido de una transferencia

```mermaid
stateDiagram-v2
    [*] --> Abierta
    Abierta --> Enviada
    Enviada --> EnProceso
    EnProceso --> Despachada
    Despachada --> Recepcionada
    Recepcionada --> [*]
    state "En proceso" as EnProceso
```

En cada traspaso, conservar usuario, fecha y hora de cada transición, observaciones, SKU, unidad y las cantidades solicitada, despachada y recibida. Ejemplo para probar el control de diferencias, con 10 kg solicitados, 9,5 kg despachados y 9,25 kg recibidos. El faltante de preparación es de 0,5 kg y la diferencia en traslado es de 0,25 kg. Falta acordar quién regulariza cada diferencia y cuándo se actualiza el stock en tránsito.

En un traspaso, el despacho genera el comprobante de salida y la recepción genera el de entrada. Ambos comparten el identificador de la solicitud. En una compra, la recepción comienza con el mensaje de Softland. El ingreso se carga en la bodega central y debe ser trazable hasta el kardex, el costo y el consumo posterior.

## 5. Conexiones con otros sistemas

| Sistema | Intercambio previsto | Qué se resuelve en el desarrollo |
|---|---|---|
| Getnet App to App | Android entrega el monto a la aplicación de pago y recupera ventas inconclusas mediante el detalle de ventas. | Modelos, firma y rendimiento ISV, ticket, impresión en el equipo y certificación con Ionetech. |
| Getnet C2C | Servicio de pagos en AWS, Getnet Cloud y equipo asignado por terminal, sucursal y serie. | Acceso UAT del comercio, tiempos, consulta por referencia, modo del equipo y autorización de IP de salida o clave adicional para producción. |
| Mercado Pago Point | Orden de pago desde la caja al terminal. | Vinculación de equipos, referencia estable, notificaciones duplicadas, consulta y liquidación. |
| Blueline FirmaDTE | La API de tamboPOS envía el XML de la venta Getnet. Blueline asigna folio, firma y devuelve TED y URL del PDF. | Llave de producción, tiempos, consulta por referencia y solicitud repetida. |
| Blueline DTE Monitor | La caja prepara un TXT por documento y vincula el resultado del Monitor con la venta. | Formato, referencia, folios, equipos autorizados, errores, consulta de resultado. |
| ETL de ventas al ERP | tamboPOS ofrece cinco vistas de solo lectura. La ETL las lee, consolida en MySQL y envía a Softland. | Validar los 51 campos, claves, rangos y rendimiento. |
| Entradas de Softland | El ETL deja las líneas en MySQL, el servicio de entrega las envía y tamboPOS las carga en las bodegas centrales de Retail, AABB y Karibu. | Agregar la ruta de Retail, la unidad de medida y los decimales del precio en el sprint 3. |
| Buk | Foto, cargo y nombre de la persona que ingresa. | Permitir el alta en tamboPOS antes de que exista la ficha en Buk. |
| Motor de descuentos del backoffice | Única integración de descuentos para AABB y Retail. tamboPOS consulta, reserva y confirma. El motor mantiene reglas y cupos. | Habilitar las operaciones en el motor y probar el último uso desde dos cajas en el sprint 7. |
| Sitio de entradas | Consulta y canje por QR de productos ya pagados. | Compra parcial, anulación y confirmación única en el sprint 12. |

**Canje por QR.** Leer un código muestra la compra. La entrega se registra al confirmarla, y una segunda lectura devuelve el resultado anterior.

### Reserva de un descuento

El motor de descuentos del backoffice comprueba la regla, calcula la rebaja y lleva los cupos. tamboPOS solicita la reserva antes de cobrar y confirma el uso con la venta. El recorrido completo está en [Motor de descuentos](Motor-de-descuentos.md).

```mermaid
stateDiagram-v2
    [*] --> Reservada
    Reservada --> Vencida: Vence antes de cobrar
    Reservada --> Liberada: Se abandona sin pago
    Reservada --> EnPago: Se protege el importe
    EnPago --> EnPago: Cobro incierto
    EnPago --> Liberada: Rechazo definitivo
    EnPago --> Confirmada: Venta saldada
    Confirmada --> Confirmada: Se vincula la boleta
    Confirmada --> Revertida: Ajuste autorizado
```

El motor aparta el último uso para una sola cuenta. Si se repite una solicitud con la misma clave, devuelve el resultado anterior.

La caja obtiene la reserva antes de enviar el total rebajado a Getnet. Una cola persistente conserva la confirmación pendiente después de un cierre y la reintenta sin repetir cobro, inventario ni comanda. Si el pago quedó sin respuesta, la reserva se mantiene hasta conocer el resultado.

### Ventas hacia el ERP Softland

tamboPOS centraliza las ventas y publica un esquema de solo lectura que identifica el local y su flujo. La ETL lo lee, consolida los datos en MySQL y los envía al ERP Softland. El envío comienza con la primera venta de cada local en tamboPOS. La venta histórica no se migra.

La conexión de la ETL a una base central solo demuestra acceso a esa base. Para evitar que un local desconectado figure actualizado, contrastar el estado de la extracción con la hora de última sincronización de cada caja. Esta señal operativa es independiente de las cinco entidades.

### Compras desde Softland

El ETL de entradas lee Softland y deja las líneas pendientes en MySQL. El servicio de entrega se autentica con token y envía una línea por petición. tamboPOS lee periódicamente las entradas recibidas y las carga en la bodega central de Retail, AABB o Karibu. Un segundo envío con la misma clave y el mismo contenido devuelve el acuse previo. Los locales reciben la mercadería solo mediante traspasos.

## 6. Operación y recuperación

Antes del piloto, registrar por caja el saldo verificable de folios por emisor y tipo, la antigüedad de las operaciones pendientes, las alertas y el procedimiento de reversión. Ensayar punta y reconexión simultánea. TI debe demostrar el respaldo y la restauración, la separación de perfiles y el procedimiento de ayuda para fines de semana y festivos. Confirmar qué equipos pueden operar en exteriores y qué periféricos dependen de la red del local.

**Qué debe ver soporte.** Saldo y consumo de folios por equipo, última sincronización por caja, versión del catálogo, pagos inciertos, DTE pendientes, errores de impresión, pedidos sin actualizar, terminales sin asignar, entradas sin acuse y existencias en tránsito con diferencias. Para cada alerta, identificar el turno, la operación y la acción de recuperación autorizada.
