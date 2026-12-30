# Cómo vende tamboPOS sin internet

**Venta de contingencia.** Cada caja Windows trabaja de forma independiente. Si pierde internet, solo habilita boletas con **Pago offline**. El cobro se hace en un terminal de Transbank u otro proveedor y el número de comprobante es obligatorio. El terminal externo necesita su propia capacidad de autorización. Que el POS esté desconectado no implica que una tarjeta pueda aprobarse sin comunicación del terminal con su proveedor.

Pago offline identifica el cobro aprobado en el terminal de respaldo. En una caja desconectada quedan deshabilitados el efectivo, los pagos mixtos, el cobro integrado y la emisión de facturas. Si solo falla la integración y hay internet, Tesorería comprueba primero el resultado del intento anterior.

**Acceso durante una desconexión.** Un turno habilitado en tamboPOS conserva el contexto de caja, usuario y local. Si cae la conexión, el cajero no tiene que abrir el portal para registrar una venta de contingencia. El selector en línea no concede permisos nuevos durante el corte. Ante un reinicio sin sesión recuperable, proteger los pendientes y validar con AABB/Retail/TI el mecanismo local de identificación.

## 1. Qué ve el cajero

| Momento | Respuesta del POS | Datos y control |
|---|---|---|
| Caída de internet | Banner «Sin conexión», caja, saldo local de folios y cantidad de operaciones pendientes. | Usar precios y permisos locales vigentes. Aislar pagos en curso y advertir si el inventario central no está actualizado. |
| Antes de cobrar | Seleccionar **Boleta** y **Pago offline**. Verificar saldo y emisor disponibles. | Si falta capacidad autorizada o existe un pago incierto, advertir y detener el nuevo intento antes de instruir al cajero para cobrar. |
| Cobro externo | Mostrar el total para digitar en la máquina de respaldo. | Crear intento local persistente. Confirmar aprobación y monto en el terminal. Un rechazo definitivo no consume una boleta. |
| Ingreso del comprobante | Pedir el número tal como aparece, incluidos ceros iniciales. Mostrar monto, terminal y proveedor para confirmar. | Exigir un valor no vacío. Una referencia repetida puede ser un reintento o un conflicto. Recuperar la venta conocida o aislar el caso sin pedir otro cobro. |
| Registro e impresión | Guardar pago, venta y trabajo de emisión. DTE Monitor procesa el TXT en esa caja. | Separar los estados de pago, emisión e impresión. Un fallo de impresión se atiende sobre el documento existente. |
| Al volver internet | Mostrar enviados, pendientes y casos por revisar. | Reanudar el envío de boletas a través del canal del emisor y la sincronización comercial con AWS. Conciliar cobros externos, inventario, cocina y ETL por separado. |

**Si el terminal ya cobró y el POS se reinicia**, recuperar el intento y obtener el comprobante antes de cerrar. Si falta la referencia, conservar el caso pendiente para Tesorería. Si el pago está confirmado y falla la emisión, marcar «Pagado · documento pendiente» y alertar a soporte. No repetir el cargo ni reutilizar un folio de estado incierto.

```mermaid
flowchart TD
    A["Caja sin internet"] --> B{"Hay pago anterior incierto"}
    B -->|Sí| C["Bloquear recobro y conciliar"]
    B -->|No| D{"Boleta y capacidad local disponibles"}
    D -->|No| E["Pausar nuevas ventas afectadas"]
    D -->|Sí| F["Guardar intento y cobrar en terminal externo"]
    F --> G{"Resultado"}
    G -->|Rechazo confirmado| H["Cerrar intento sin cobro"]
    G -->|Incierto| C
    G -->|Aprobado| I["Verificar monto y registrar comprobante"]
    I --> J["Guardar venta y trabajo de emisión"]
    J --> K["DTE Monitor de esa caja"]
    J --> L["Sincronizar con AWS al reconectar"]
```

## 2. Folios y autonomía

La autonomía depende de los **folios válidos y utilizables por caja, empresa y tipo de boleta**. No se establece una cantidad fija de horas. La actividad de una caja nunca depende del saldo de la otra. La asignación y firma reales deben quedar bajo el mecanismo autorizado por Blueline. La aplicación no inventa folios ni los deduce contando archivos en una carpeta.

**Avisos por tipo de documento.** La caja avisa cuando le quedan 50 boletas o 2 notas de crédito. Ambos umbrales se irán ajustando.

**Diseño a validar con el proveedor.** Obtener el saldo local disponible y sus restricciones de vigencia. Impedir que dos terminales reciban rangos superpuestos para el mismo emisor y tipo. Mantener marcados los trabajos ya comprometidos o inciertos sin descontarlos dos veces. Si el proveedor informa un saldo ya neto, usarlo directamente. Cuando el medio lo permita, reservar capacidad de manera atómica antes del cobro. Distinguir esa reserva interna de la asignación tributaria definitiva.

| Folios utilizables en una caja | Autonomía ilustrativa a 10 boletas/min | Acción sugerida |
|---:|---:|---|
| 1.200 | 120 minutos | Verificar reposición cuando haya conexión. |
| 600 | 60 minutos | Verificar la capacidad para una hora de alta demanda. |
| 50 | 5 minutos | Mostrar el aviso de saldo bajo de boletas. |
| 1 | Una boleta | Proteger el último uso frente a dos intentos simultáneos. |
| 0 o saldo no verificable | Sin capacidad confirmada | Bloquear nuevas operaciones que requieran ese folio antes de cobrar. Conservar pendientes y permitir conciliación. |

Los avisos se muestran en la caja aun sin conexión con AWS. El umbral de dos notas de crédito se controla de forma independiente. En línea deben llegar a Soporte. Estimar minutos como folios utilizables divididos por la tasa de boletas, nunca como un permiso para vender sin folios. Si cambia la tasa cambia la estimación. Una nota, otro tipo de documento o un comprobante que cumpla la función tributaria se trata de acuerdo con su propio circuito.

**Comprobación previa al piloto.** Aislar el PC de internet y del otro POS. Verificar arranque, entrega del TXT, emisión, firma, impresión, saldo y regularización. Simular reinicio, falta de papel y último folio. Confirmar el tratamiento del saldo al cambiar el disco, restaurar un respaldo o reemplazar una caja. Antes de volver a emitir, reconciliar las referencias pendientes y retirar la asignación anterior.

## 3. Cómo evitar duplicaciones

| Identidad propuesta | Uso |
|---|---|
| `venta_id` local estable, `local_id`, `caja_id`, `turno_id`, operador y fecha comercial | Permite publicar a AWS la misma operación varias veces y obtener una sola venta. Cada caja genera sus claves sin consultar otra caja. |
| `intento_id`, origen, monto CLP, adquirente, comercio, terminal, fecha/hora y número de comprobante en texto | Distingue dos equipos que reutilizan numeración. Confirmar con el adquirente qué campos componen una referencia inequívoca y si el contador se reinicia por lote. |
| Empresa, tipo de documento, folio y referencia interna de emisión | Detecta cruces entre cajas. Una reimpresión recupera el original. Ningún reintento asigna otro folio sin conciliación. |
| Evento de stock, pedido, ronda y estación | Usa identidad estable por efecto. La reposición de conectividad no origina otra rebaja, otro pedido ni otra comanda. |

Comprobar duplicados en la base local. Al volver la conexión, contrastar los comprobantes entre cajas y con la liquidación del proveedor. Antes de volver a intentar una venta por el mismo saldo, descartar una aprobación previa. Si AWS ya tiene el mismo identificador con contenido divergente, guardar el conflicto sin sobrescribir ni fusionar automáticamente. La conciliación nunca envía una orden de cobro.

**Separación tributaria.** El número de comprobante del pago y el folio del DTE son campos distintos. Verificar el modelo de emisión declarado por cada empresa para que el documento que corresponde a un pago electrónico se informe una vez. Si el emisor declara que genera boleta también con tarjeta, se conservan boleta y comprobante. Si el comprobante cumple la función de boleta en el modelo habilitado, impedir una segunda emisión por la misma venta. La operación solicitada con stock de folios supone el primer caso y requiere validación contable.

## 4. Diferencias por operación

- **Retail.** Venta de productos con el último catálogo local autorizado y registro de la rebaja pendiente. La caja desconoce las ventas de las otras cajas durante el corte.
- **Fast Food.** Imprimir una comanda de cocina y dos de armado cuando los periféricos sean alcanzables. El identificador visible debe distinguir caja y pedido aun sin red. La pantalla Android recupera el estado al reconectar. No volver a preparar lo completado con papel.
- **Karibu.** Propuesta para validar con AABB/Retail/TI. Una cuenta queda bajo una única caja responsable durante el corte. Evitar cambios desde otras cajas y traslados de mesa que requieran coordinación. Si no se sabe quién controla una mesa, detener ese cobro y conciliar.
- **Beneficios.** Sin conexión al servicio de reservas, evitar la autorización de nuevos cupos compartidos. Si el precio cambia, mostrar el importe y pedir conformidad antes del cobro. Conservar las reservas con pago incierto.
- **Getnet.** Los pagos integrados se validan en su propio canal. La máquina Getnet opera solo contra las API públicas de tamboPOS, emite con FirmaDTE de Blueline e imprime en esa máquina. No usa la caja local como respaldo. El terminal de respaldo no integrado se registra como Pago offline en Windows.

## 5. Validación externa

El manual de DTE Monitor de junio de 2023 explica el flujo de archivos en pruebas. El documento no acredita que la versión instalada pueda firmar localmente ni que exponga el saldo de folios. La regla de negocio se mantiene como objetivo para homologación. Si la versión no permite cumplirla, resolver con Blueline el mecanismo de contingencia antes de habilitar ventas reales sin red.

Antes del piloto, Contabilidad debe confirmar el modelo de emisión de cada empresa. En una venta de prueba, se debe verificar qué documento se entrega al cliente y comprobar que el envío al recuperar la conexión registra una sola venta.
