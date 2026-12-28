# Buinpass y descuentos en tamboPOS

En caja, tamboPOS debe consultar el beneficio del cliente, reservar el cupo antes de cobrar y registrar el uso al cerrar la venta. El motor de descuentos determina los porcentajes, cupos y reglas de acumulación. La asignación automática vigente se limita a alimentos y bebidas. Antes de habilitar otro local hay que verificar su cobertura.

**Propuesta de integración.** Buinpass gestiona las entradas de colaboradores, TICKD registra los ingresos y Boffice administra las reglas del motor. La API central propuesta para tamboPOS debe compartir con el motor el control de los usos. Mientras dure la migración, solo las cajas que continúan con Restô requieren escritura en las tablas de Axoft. Confirmar los beneficios activos en la base de control del motor (IFC) con los responsables de cada local.

## 1. Qué pasa con una entrada de colaborador

```mermaid
sequenceDiagram
    participant B as Buinpass
    participant T as TICKD
    participant M as Motor
    participant I as IFC
    participant R as Restô del local
    B->>T: Crear orden del colaborador
    T-->>B: Devolver orden y URL
    B->>B: Guardar tickets y código de visita
    T->>T: Registrar validación de ingreso
    M->>T: Leer consumos de órdenes pagadas
    T-->>M: Entregar orden, validación y perfil
    M->>I: Registrar beneficio y locales
    B->>I: Consultar historial por orden
    M->>R: Habilitar porcentaje en el cliente
    R->>R: Cobrar una venta
    M->>R: Buscar el comprobante de venta
    M->>I: Registrar uso y actualizar contador
    opt Se agotó el cupo o terminó la vigencia
        M->>R: Dejar porcentaje en cero
    end
```

| Momento | Operación | Resultado |
|---|---|---|
| Solicitud | Buinpass consulta `GET /api/buk/me/eligibility`. Valida estado activo, contrato y cupo de entradas. | Que la persona puede solicitar entradas bajo las reglas de Buinpass. |
| Emisión | `POST /api/sales/v1/orders` en TICKD/Aviva. El producto se configura con `TICKD_PRODUCT_ID`, cuyo valor por defecto es 125. | Hay una orden. Buinpass crea una fila `ticket` por entrada, con `batch_id`, `external_reference` y `external_url` compartidos por la solicitud. Descuenta entradas de su propio cupo. |
| Código | Buinpass registra `discount_codes` por persona y fecha de visita. El código combina el prefijo `103` y el RUT sin puntos, guion ni dígito verificador. | El código puede existir antes del ingreso. Buinpass muestra el RUT sin el prefijo y genera el QR a partir de la dirección de la orden. El RUT permite buscar el beneficio. |
| Validación de ingreso | TICKD registra `order_items_validations.type = 'consumption'` sobre un ítem de una orden `paid`. El motor consulta esos registros. | El ingreso puede generar un beneficio si coincide con la regla y tiene un identificador válido. |
| Habilitación | El motor guarda `descuentos` y `descuentos_sucursal` en IFC. Luego crea o reactiva al cliente en `GVA14` por sucursal. | El beneficio existe en IFC. Su disponibilidad en Restô depende del resultado de cada asignación. |
| Compra | El motor encuentra una comanda cobrada o facturada, registra la ejecución por comprobante y recalcula usos. | Hay evidencia de venta para el control de cupos. Para conciliar el ahorro hay que verificar el importe efectivamente bonificado. |

### Cómo distinguir una entrada de un descuento utilizado

El historial de Buinpass asigna `discountUsed` cuando encuentra `ticket.external_reference = descuentos.orden_id`. La interfaz muestra **No disponible**. Esa coincidencia identifica una orden asociada a un beneficio. Para comprobar su uso se necesita además una venta en `descuentos_ejecutados_resto` o una confirmación de tamboPOS. Si IFC falla, el historial de usuario sigue disponible sin los datos del beneficio. La vista administrativa identifica las consultas sin respuesta y agrupa por orden y validación.

En una solicitud de tres entradas hay tres filas de ticket y una orden común. Una coincidencia por orden puede afectar las tres tarjetas. Además, dos órdenes del mismo RUT y día pueden compartir un único beneficio. Para informar el ingreso exacto por entrada se necesita la correspondencia del ítem o validación con TICKD. No atribuir tres ingresos ni tres descuentos a partir del estado de una orden.

**Propuesta para Buinpass.** Exponer por separado el estado de ingreso que conozca TICKD, el estado del beneficio y el número de usos confirmados. Devolver «sin verificar» cuando falte evidencia. Mantener la lectura histórica de IFC mientras se cambia la pantalla. Un ticket anulado en Buinpass devuelve el cupo si corresponde al mismo período y solicita por correo la anulación en TICKD. Ese trámite requiere seguimiento separado de una eventual revocación de descuento o devolución de compra.

## 2. De dónde nacen los beneficios

Los porcentajes iniciales sirven para las pruebas. Para autorizar una venta, verificar en IFC la regla activa, los locales, la vigencia y los usos disponibles.

| Prefijo y beneficio | Condición de acceso | Configuración inicial y decisiones pendientes |
|---|---|---|
| 103 · Colaboradores AABB | Ingreso validado en TICKD para el canal `company-sales` y producto consumido 125 o 230. | 30 % inicial, vigente el día del ingreso en Chile. Tomar el límite de IFC. |
| 106 · Colaboradores Retail | Padrón de colaboradores activos de Buk, una vez sincronizado el día. | Se crea inactivo con 30 % y límite general nulo. Boffice define locales y activación. |
| 107 · Colaboradores Consignaciones | Mismo padrón de Buk, con asignaciones propias. | Se crea inactivo con 15 % y límite general nulo. Confirmar si corresponde al local. |
| 100 · Araucana | Canales de Araucana configurados en TICKD. | 15 % inicial. Verificar los canales habilitados. |
| 101 · Pase anual | Productos consumidos 256, 257 o 258 vinculados al generador 100, 101, 102 o 188. | 10 % inicial. Se verifica la orden de origen del pase. |
| 102 · Padrinos | Producto consumido 259 con generador 177. | 15 % inicial. Se identifica el perfil beneficiario del ítem cuando existe. |
| 104 · Cumpleaños | Confirmar en IFC si se aplica el canal `entrance-cashier` con producto 28 y RUT o la validación del ítem (OIV) para los productos 186 y 187. | 10 % inicial. El prefijo también admite pasaporte. La regla vigente queda por confirmar. |
| 105 · Familia | Autorizaciones recurrentes por persona. | Configuración inicial inactiva, 0 % y cinco usos diarios. Boffice puede cambiarla. Verificar avisos de uso. |
| 900 · Manual | Boffice registra el descuento y sus asignaciones en IFC. | Vigencia, porcentaje, límite y cobertura propios. La configuración reservada se mantiene fuera de la detección TICKD. |

**Cupos de entradas y usos de descuentos.** Buinpass calcula el cupo anual de entradas por antigüedad y período, con posibles extras. El beneficio 103 requiere un ingreso validado y se agrupa por regla, persona y día. Un beneficio diario puede permitir varios usos. Los recurrentes 106 y 107 pueden existir sin visitar el parque. Para el límite mensual de descuentos (RF-DES-01 y RT-INT-01), falta definir cuántos usos se permiten, qué beneficios participan y si comparten saldo.

### Selección y vigencia en el motor

- El proceso se ejecuta al arrancar y luego intenta iniciar un ciclo cada 60 segundos sin superponerlos. El tiempo real hasta caja puede ser mayor. El motor actual funciona en segundo plano y carece de un endpoint de autorización para el POS.
- Lee el último `MAX(fecha_evento)` de origen `tickd` y consulta desde esa marca inclusive. Recorre ventanas diarias en hora de Chile y puede recuperar días atrasados. Las altas manuales no deben adelantar la lectura de ingresos.
- Las reglas, fuentes, aplicaciones y sucursales se obtienen de IFC. TICKD aporta la orden, la validación del ítem (OIV), el canal, el producto y el perfil. Se prioriza `order_items.profile_id` sobre `orders.profile_id`. Cuando corresponde, `originalPassOrder` permite comprobar el producto generador.
- La detección elimina repeticiones por configuración y orden, y para las reglas por RUT también por identidad y día. IFC comprueba orden, OIV, beneficio diario y código activo según las claves aplicables. Guarda el porcentaje y `usos_maximos` en cada beneficio. En los recurrentes, el valor individual puede reemplazar al general. Un límite general nulo permite usos ilimitados.
- Para 106 y 107, Personal Services entrega `GET /api/buk/service/active-employees?date=AAAA-MM-DD`. El motor cruza `buinpass.blocked_persons` por `buk_person_id`, actualiza el padrón y las autorizaciones y registra la fecha en `buk_colaboradores_sync`. Sin sincronización válida del día, pospone la nueva generación de esos dos beneficios. Verificar la política para bloqueos posteriores a la sincronización.

## 3. Continuidad de los beneficios durante la migración

| Datos de la operación con Restô | Función | Tratamiento propuesto en tamboPOS |
|---|---|---|
| `GVA14` en SQL Server por sucursal | El motor busca `CODIGO_AFINIDAD`. Crea o reutiliza el cliente, actualiza `PORC_DESC` y guarda `ID_GVA14` y hora de inyección en IFC. | Consulta de beneficios aplicables al local y a la cuenta. Conservar el código como referencia de búsqueda. El nuevo POS puede vender sin crear un cliente ficticio por beneficio. |
| `TRA19`, `GVA55` y `GVA12` | Se relacionan cliente de seis dígitos, comanda, número de comprobante y bonificación. Se consideran estados C o F desde la inyección. | Registrar el uso explícitamente al cerrar la venta con descuento aplicado, con referencia de venta y cuenta. Admitir documento tributario aún pendiente. |
| `descuentos_ejecutados_resto` | Se deduplica por descuento, sucursal y número de documento. Se recalculan usos globales a partir de las ejecuciones. | Historial conjunto de ambos orígenes. Añadir identidad de origen y venta, y distinguir empresa, tipo y folio al llegar el documento. Evitar contar dos veces el mismo hecho. |
| `GVA12DE` y `boletas_resto` | Se completa después el cajero, la representación de la boleta y su timbre cuando llegan. | El nuevo POS informa el cajero y un vínculo interno al comprobante. Completar el documento después, sin consumir otro uso. |
| Boffice y alertas | Administra reglas, altas, excepciones, retiros por sucursal o globales, informes, consulta de boletas y avisos. | Mantener la operación central y adaptar la consulta a ambos orígenes. Verificar el retiro de beneficios reservados y el envío único de avisos. |

**Riesgos de conciliación.** El motor detecta los usos después de la venta. Si dos locales cobran antes del siguiente ciclo, ambos podrían aplicar el último descuento disponible aunque el contador solo acepte un comprobante. Además, la unión opcional con `GVA12` admite un descuento de cero. Conciliar los importes antes de usar el contador para calcular el ahorro. Falta verificar si estos casos se han producido en la operación real.

El motor revisa los retiros manuales, valida usos y vencimientos, genera los beneficios recurrentes y luego inyecta pendientes. Al agotar el cupo retira el porcentaje en las sucursales correspondientes, conservando el cliente. Si una sucursal no responde, queda trabajo por conciliar. Al vencer se retiran las asignaciones que pudieron verificarse y se reintentan las demás. Conviene revisar las asignaciones pendientes o con error y cualquier porcentaje activo que pueda sobrevivir al corte.

## 4. Arquitectura propuesta

```mermaid
flowchart TD
    B["Buinpass"] -->|Emite orden| T["TICKD"]
    T -->|Validaciones| M["Motor de descuentos"]
    K["Buk y bloqueos de Buinpass"] -->|Padrón| M
    M --> I[("IFC · beneficios y cobertura")]
    O["Boffice"] <-->|Administración y reportes| I
    I --> L["Adaptador Restô"]
    L <-->|Solo locales antiguos| R["Axoft"]
    L -->|Usos conciliados| U[("Historial de usos")]
    I --> A["API central de beneficios"]
    P["Caja y Getnet App to App"] <-->|Consultar y reservar| A
    A <-->|Confirmar y recuperar| U
    U --> O
```

La API puede implementarse como módulo del servicio central del POS, compartiendo la lógica de negocio con el motor. El proceso periódico continúa leyendo TICKD y Buk. Las cajas nunca escriben en IFC ni en las bases de otras sucursales. El motor y la API deben compartir un contador consistente y una política de propiedad por beneficio durante la migración.

### Operaciones de la API de beneficios

El servidor valida la sesión, el local y los permisos del operador. La propuesta usa una sesión interna de tipo `Bearer`. Cada acción que modifica una reserva lleva una cabecera `Idempotency-Key` propia. Al repetir la clave con los mismos datos, el servicio recupera el resultado inicial. Si cambia el contenido, devuelve un conflicto HTTP 409. La consulta de beneficios y la lectura de una reserva no requieren esa clave.

| Operación | Acción de caja o del servicio | Resultado |
|---|---|---|
| `POST /v1/beneficios/consultas` | Buscar por RUT, código o referencia validada de entrada. Enviar local, caja, cuenta y versión. | El servidor calcula alternativas y montos, o explica el rechazo. La consulta conserva el cupo. |
| `POST /v1/beneficios/reservas` | Elegir una opción. Verificar vigencia, cobertura, identidad, líneas elegibles, versión y cupo global en una transacción. | HTTP 201 y estado `RESERVADA`. Una reserva activa por cuenta y beneficio. Si queda un uso, la segunda caja recibe un conflicto. |
| `GET /v1/beneficios/reservas/{reserva_id}` | Recuperar la reserva al reconectar. | Devuelve el estado y los montos. Si el resultado del cobro es incierto, conciliarlo con el adquirente. |
| `POST /v1/beneficios/reservas/{reserva_id}/iniciar-pago` | Desde `RESERVADA`, fijar el importe neto y vincular el intento antes de instruir a Getnet o registrar efectivo. | En `EN_PAGO`, la reserva queda protegida mientras el pago siga sin resolver. |
| `POST /v1/beneficios/reservas/{reserva_id}/confirmar` | Validar la venta saldada, su intento, cuenta, cajero, importe bruto, descuento efectivo y neto. | Desde `EN_PAGO`, registrar un uso y pasar a `CONFIRMADA`, incluso si falta el DTE. |
| `POST /v1/beneficios/reservas/{reserva_id}/liberar` | Comprobar el abandono sin pago o el rechazo definitivo. Verificar que tampoco haya abonos parciales. | Pasar a `LIBERADA` solo si se verificó que no hubo cobro. |
| `POST /v1/beneficios/reservas/{reserva_id}/revertir` | Vincular la venta confirmada con una devolución autorizada y un ajuste único. | `REVERTIDA` conserva el historial. Restituir el cupo solo si existe una política aprobada. Falta definir devoluciones parciales. |
| `PUT /v1/beneficios/reservas/{reserva_id}/documento` | Asociar la empresa, tipo y folio del DTE a la venta confirmada. | Mantener `CONFIRMADA` sin consumir otro uso. Tratar colisiones y documentos rectificatorios por separado. |

**Ejemplo de laboratorio.** La cuenta `C-80`, versión 2, suma $10.000. La cotización `Q-01` ofrece el beneficio `B-42` del 30 %. La caja reserva el uso como `R-50`, registra $3.000 de descuento y solicita $7.000 a Getnet en el intento `P-81`. Si la aprobación llega dos veces, la venta `V-9`, el descuento y la rebaja de inventario quedan registrados una sola vez. Al recibir el DTE tipo `39` con folio `000091`, la caja lo asocia a `V-9`. En la ETL el beneficio reduce el precio y los $7.000 corresponden al pago. Un intento rechazado sin cobro libera la reserva sin consumir el uso.

**Excepciones.** Si cambia el carrito antes del cobro, invalidar la cotización y recalcular. Mantener la restricción de descuentos del garzón en Karibu. Si se pierde la red antes de reservar, se propone consultar al cliente si desea continuar sin el beneficio o esperar. No cobrar un total distinto sin su aceptación. Si el pago ya salió, bloquear la liberación y el segundo cobro. Registrar el cierre y su confirmación pendiente en una cola persistente ante una caída. Un evento de cierre tardío nunca debe consumir un nuevo cupo.

**Contador de usos.** Hoy el motor recalcula `usos_registrados` desde la tabla de ejecuciones de Restô. Al agregar ventas de tamboPOS, incluir ambos orígenes en el cálculo y contar cada venta una sola vez. Si la caja actualiza el contador por su cuenta, el siguiente ciclo del motor podría sobrescribir ese cambio.

## 5. Corte sin doble uso entre ambos sistemas

Un local con Restô y otro con tamboPOS pueden compartir un beneficio limitado. Mientras Restô pueda aplicar el porcentaje sin reservar, una consulta central por sí sola no garantiza que el último uso quede disponible para una sola venta.

1. **Inventariar en M0.** Revisar configuraciones, productos, límites, excepciones, sucursales y usos efectivos. Relacionar `sucursal_id` de IFC con el local POS. Los códigos 91 y 38 del flujo de compras son otra identificación y requieren homologación.
2. **Comparar sin aplicar.** En una copia aislada, observar qué habría autorizado la nueva API y comparar con el comprobante real. Mantener un solo responsable de descuento por venta. Revisar falsos positivos, valores cero y solicitudes duplicadas.
3. **Decidir por beneficio y cobertura.** Si ambos sistemas pueden reservar contra el mismo servicio, permitir convivencia tras probarla. De lo contrario, migrar juntas las sucursales que comparten el cupo limitado o mantener esa cobertura en Restô hasta poder hacer el corte. Elegir otro grupo para el primer piloto si hace falta.
4. **Cambiar de responsable.** Pausar las nuevas asignaciones del grupo, resolver pagos en curso y conciliar comprobantes recientes. Retirar el porcentaje anterior y verificarlo en cada sucursal antes de habilitar la nueva ruta. Separar en la configuración la elegibilidad del local y el adaptador de inyección. Desactivar la sucursal completa puede quitarle el beneficio que debe conservar.
5. **Vigilar y volver atrás.** Registrar hora de corte, saldos por beneficio y versión de reglas. Ante discrepancias, detener nuevas reservas, resolver intentos inciertos y descontar usos ya confirmados antes de reactivar Restô. Si la reactivación no respeta los saldos restantes, mantener pausado el beneficio y elevar a Operaciones.

## 6. Evidencia y decisiones

Se ejecutaron en copias aisladas 54 pruebas del motor, 48 de la API de Buinpass y 7 de la interfaz de historial. Las 109 pasaron. Incluyen deduplicación por orden y día, selección de usos, estados, horarios, emisión, anulaciones e historial. Las dependencias externas se simularon o quedaron fuera de estas pruebas. La API de beneficios es un diseño propuesto. Falta homologación con la configuración vigente, caja y terminales.

| Responsable sugerido | Decisión antes del piloto |
|---|---|
| Personas y Comercial | Confirmar porcentajes, locales y límites de 103, 106 y 107. Resolver si el límite mensual se suma al vigente, lo reemplaza o se aplica solo a ciertas reglas. |
| Operaciones | Definir si se aceptan RUT, código y QR por beneficio. Acordar cómo identificar al titular, cuándo avisar que el ingreso sigue pendiente y qué hacer sin red. |
| Finanzas | Definir base elegible, compatibilidad entre descuentos, redondeo, propinas, devoluciones y restitución de cupos. Conciliar boleta, descuento, pago y ETL. |
| Sistemas | Validar cruce de locales y cobertura compartida, esquema de IFC instalado, política de bloqueos y corte por grupo. Verificar en Boffice informes y avisos de ambos orígenes. |
