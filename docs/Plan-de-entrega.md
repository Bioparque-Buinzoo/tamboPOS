# Plan de entrega y piloto de tamboPOS

El primer objetivo es que una caja pueda vender durante un corte, reiniciar y recuperar las operaciones al volver internet. Se propone iniciar el piloto en una tienda de Retail. El despliegue previsto abarca 10 tiendas, 23 locales de comida rápida y el restaurante Karibu.

Dos desarrolladores comparten un tablero y una meta por ciclo de dos semanas. La Subgerencia de Sistemas acuerda las prioridades con cada área, gestiona los accesos y resuelve cambios de alcance. Quien realiza la operación valida el resultado. Al final de cada ciclo, Gerencia recibe una demostración y el detalle de las incidencias y decisiones pendientes.

## M0 · Preparar el laboratorio y el piloto

| Días hábiles propuestos | Trabajo de los desarrolladores | Gestión de la Subgerencia | Entregable |
|---|---|---|---|
| 1 y 2 | Observar una venta en cada formato y seguir una devolución. | Nombrar referentes de Retail, Alimentos y Bebidas (AABB), Karibu, Personas, Finanzas e Inventario. Comprobar los equipos recibidos y el acceso al ambiente de pruebas (UAT) de Getnet. Declarar los modelos para App to App (A2A). Solicitar entornos de Point y Softland. Pedir a Blueline formato TXT, muestras y ambiente de pruebas. | Tres flujos documentados y un inventario de accesos pendientes. |
| 3 y 4 | Identificar los 51 campos de ventas y seguir una entrada en cada sucursal de prueba, la 91 y la 38, desde la guía hasta el saldo de bodega. | Identificar abastecimiento de Retail, equivalencias de bodegas, horarios e índices de las tablas de interfaz. | Mapa de datos, horarios, claves y muestras anonimizadas de los tres flujos. |
| 5 y 6 | Desconectar dos cajas con rangos de folios separados. Reiniciar tras un cobro externo. Probar la impresora térmica de la caja y la emisión de boletas en el propio terminal Getnet. | Validar con Blueline y Contabilidad la firma local, el saldo de folios y el envío al volver internet. | Evidencias por caja, impresora y canal. |
| 7 y 8 | Preparar una carga de 10 ventas/min por caja, probar reconexión y revisar los saldos de un traspaso de 42 líneas con 19 diferencias de despacho. | Validar la recepción automática desde Softland. Definir cuándo solicitar el RUT del cliente y quién puede consultarlo. | Volumen, conciliación y condiciones de prueba. |
| 9 y 10 | Probar la caja Windows, el almacenamiento local y la sincronización con la nube. Estimar las primeras historias. | Elegir local candidato, caja de respaldo y ventana de prueba. | Alcance de la primera entrega y condiciones para aprobar el piloto. |

Los plazos son orientativos. Un acceso pendiente se registra desde el primer día con responsable y fecha de seguimiento. Una simulación no sustituye una validación del equipo real.

### Coordinación con Getnet y Blueline

- **Cobro desde caja por C2C.** Acordar con Getnet la asignación de terminales, la consulta de una operación sin respuesta y la certificación del canal. Comprobar que el sistema impida cerrar mientras haya pagos pendientes de verificar.
- **Cobro desde el terminal por App to App.** Confirmar con Getnet e Ionetech los modelos admitidos. Preparar la aplicación Android firmada, medir memoria y CPU por modelo, evaluar la seguridad y acreditar la recuperación de una venta interrumpida. Reunir las evidencias de operación y habilitar el laboratorio antes de solicitar la certificación ISV.
- **Emisión de boletas.** Acordar con Getnet y Blueline qué identificador vincula el pago con la venta antes de conocer el folio. Verificar que la boleta de una venta iniciada en el terminal se imprima en ese mismo equipo.

La estimación de Getnet de 5 a 11 días cubre únicamente las pruebas de calidad de la aplicación. Reservar tiempo adicional para coordinar la agenda, resolver observaciones, ejecutar el piloto y obtener la habilitación.

## Sprint 1 propuesto

El cajero abre con un fondo, registra una venta en efectivo y pierde la conexión. Cobra la segunda venta en un terminal de respaldo y usa el último folio de prueba. El equipo debe demostrar que las dos ventas sobreviven al reinicio, que la reconexión conserva sus medios de pago y que el cajero declara el efectivo sin ver el monto esperado.

| Tarjeta | Trabajo | Códigos | Evidencia de salida |
|---|---|---|---|
| S1-01 | Inicializar la caja y su catálogo en línea. | RT-ARQ-01 y 03 | Una caja Windows lista con precios, turno y folios simulados. |
| S1-02 | Abrir con $20.000 y registrar en línea una venta de $8.000 en efectivo. | RF-POS-01 y 07 | $10.000 recibidos, $2.000 de vuelto y $28.000 de efectivo esperado. |
| S1-03 | Desconectar con un folio disponible y vender por $7.000 con Pago offline. | RT-ARQ-02, RF-POS-06, RT-PAG-03 | Comprobante `000123` obligatorio. Persistencia tras reinicio. El siguiente intento sin folios se detiene antes de cobrar. |
| S1-04 | Reconectar dos veces y declarar $27.500. | RF-POS-07 | Dos ventas en total por $15.000. El cobro externo de $7.000 se concilia aparte. Solo Finanzas ve $500 de faltante. |
| S1-05 | Revisar cabeceras, ítems, pagos, turnos y ventas con efectivo, además del identificador del documento tributario electrónico (DTE). | RT-ERP-01, RT-DTE-01 y 02 | Solo una de las dos ventas contiene efectivo. Repetir la consulta del período conserva los totales. |

**Reparto del trabajo.** El primer desarrollador prepara la interfaz de caja, los controles de pago, el comprobante y la declaración. El segundo implementa el registro en SQLite, la cola de sincronización, el saldo ficticio de folios y la recepción de operaciones en un entorno aislado.

Ambos prueban dos cajas desconectadas, comprobantes incompletos, cobros inciertos, el último folio, el reinicio, la sincronización repetida, las comandas en papel y la carga de recuperación (OFF-01 a OFF-08). Identificar los simuladores de terminal, emisión y ERP en cada resultado. Los hitos M2 y M3 requieren validar los equipos y emisores habilitados.

## Portal y accesos por hito

La caja habilitada conserva su turno durante un corte. El portal limita los accesos por persona, equipo, local y estación. Probar la selección de módulos en paralelo con la venta y la recuperación.

| Hito | Desarrollo 1 | Desarrollo 2 | Qué valida Sistemas |
|---|---|---|---|
| M0 | Preparar la matriz de módulos, perfiles, locales y estaciones. | Revisar el acceso desde Windows y Android. | Confirmar los destinos de cada perfil. Administración usa Entra ID y el cajero ingresa con RUT y clave. |
| M1 | Probar la resolución de destinos, una asignación retirada y los límites por equipo. | Maquetar la portada, **Iniciar sesión** y el selector. Probar el ingreso a Retail. | Revisar el flujo con una cuenta de una tienda, otra de dos módulos y otra sin acceso. |
| M4 a M6 | Verificar permisos por local y probar el cambio de usuario en equipos compartidos. | Ensayar AABB por número de pedido, el restaurante por mesa y la pantalla de cocina (KDS) por estación. | Comprobar con los usuarios de cada formato el acceso directo, el selector, la revocación de permisos, las fallas de conexión y el cambio de cuenta (ACC-01 a ACC-12). |

## Orden de las siguientes entregas

| Hito | Requisitos que se prueban | Dependencia o condición para avanzar |
|---|---|---|
| M1. Caja inicial | RF-POS-01, 06 y 07, RT-ARQ-01 a 03 | Demostrar las dos ventas de S1, incluidas la contingencia simulada y la recuperación. |
| M2. Pagos y continuidad | RF-POS-06, RT-ARQ-02, RT-PAG-01 a RT-PAG-03 | Probar A2A-01 a 03 y C2C-01 a 03 sobre equipos asignados. Ensayar Point y probar el agotamiento de folios por caja, sin límite horario. Repetir con receta, mesa y DTE en los hitos siguientes. |
| M3. Documentos y consolidación de ventas | RF-POS-02, RT-DTE-01, RT-DTE-02, RT-ERP-01 | Con Blueline y Contabilidad, probar la emisión, los folios, el reinicio, la impresión y la conciliación de documentos (DTE-01 a DTE-08). En un destino aislado, validar los 51 campos de las cinco vistas de ventas, las claves, los saldos, las correcciones, el acceso de lectura y el rendimiento. Confirmar la carga a Softland cuando corresponda. |
| M4. Inventario y piloto Retail | RF-INV-01, RF-INV-04 a RF-INV-06, RF-COS-01, RF-COS-02, RT-ERP-02, RT-ERP-03 | Validar ENT-01 a 03 y TRA-01 a 03, saldos, costo y kardex. Antes del piloto Retail, acreditar el abastecimiento y la reversión del corte. |
| M5. Fast Food | RF-POS-03 a RF-POS-05, RF-INV-02, RF-INV-03, RF-COS-03, RF-IMP-01, RF-IMP-03 | Menú y receta desde Getnet App to App. Tres impresiones y una sola preparación. Probar KDS-01 y 02, producción y margen. |
| M6. Restaurante Karibu | RF-RES-01 a RF-RES-06, RF-IMP-02 | Mesa con dos rondas y varias estaciones. Probar KDS-03, cierre integrado y pago externo por separado. Conciliar la propina. |
| M7. Despliegue | Revalidar los requisitos aplicables de la etapa 1 en cada formato. | Autorizar grupos sucesivos tras comparar cierres y tiempos. Cubrir 10 locales de Retail, 23 de Fast Food y Karibu. |
| M8. Colaboradores | RF-DES-01, RT-INT-01 | Acordar los beneficios sujetos al cupo mensual y probar el último uso en dos cajas. Verificar cambio de mes y reservas en curso con BEN-12. |
| M9. Ticketera y fidelización | RF-DES-02, RF-DES-03, RT-INT-02, RT-INT-03 y RF-DES-04 | Probar publicación web, descuentos y canje concurrente. Antes de solicitar el RUT, acordar el tratamiento de los datos, los permisos y el flujo si el cliente decide omitirlo. |

Un hito puede tomar más de un sprint. Si se requiere margen por producto en el piloto Retail, adelantar esa parte de RF-COS-03, sin esperar al módulo de recetas. Las historias y fechas posteriores se estiman con el rendimiento observado en los primeros ciclos y la disponibilidad de proveedores.

## Cómo repartir el trabajo después de la primera venta

Iniciar las gestiones externas en M0. Después de demostrar la primera venta, el equipo se concentra en un objetivo funcional a la vez.

| Orden | Desarrollador 1 | Desarrollador 2 | Demostración conjunta |
|---|---|---|---|
| 1 · M2 | Iniciar C2C en caja y mostrar el estado incierto. | Probar primero con el simulador y luego con el equipo asignado. Consultar la operación al servidor y al terminal. | Perder la respuesta, recuperarla y repetir la aprobación. Comprobar un solo pago antes del cierre del terminal. |
| 2 · M2 | Probar Venta, Detalle de Venta y Cierre de Caja en cada modelo A2A declarado. | Reutilizar la reserva del saldo, validar asignación local y conciliar entre canales. | Reiniciar la aplicación tras un cobro, bloquear el segundo intento desde caja y recuperar el pago por ticket. |
| 3 · M4 | Probar la autenticación y el ingreso de mercancía en un entorno aislado. | Aplicar stock y costo una vez por línea e implementar la consulta del kardex. | Perder el acuse y recuperar el mismo resultado sin sumar otra entrada. |
| 4 · M4 | Crear la bandeja de traspasos, escaneo, detalle y exportación. | Desarrollar transiciones, comprobantes, tránsito y regularización. | Verificar las 42 líneas de la solicitud 6629 y ensayar una recepción con faltante en una unidad conocida. |
| 5 · M5 y M6 | Implementar la aplicación de cocina, su lista y sus dos acciones. | Distribuir por estación a pantalla e impresoras. Recuperar pendientes. | Preparar un combo y dos rondas en Karibu. Reconectar una estación sin repetir pedidos. |

Si se demora la habilitación del terminal, avanzar con la conciliación de bodega en un ambiente aislado. Mantener abierta la aprobación de pagos hasta la prueba con el equipo real. En cada demostración, registrar el requisito, la versión, el resultado esperado y el observado, las operaciones afectadas y el saldo antes y después. El responsable de cada área confirma el resultado.

## Prácticas de restaurante por hito

Las diez pruebas de integración de restaurante comprueban que cada estación prepare lo que pidió el cliente y que caja y bodega registren cada operación una sola vez. Desde S1-03 y S1-04 se guardan las líneas, la versión de la cuenta y la clave de reenvío. AABB, Karibu e Inventario validan las pausas de venta, las mermas y el manejo de la última unidad durante un corte.

| Hito y casos | Desarrollador 1 | Desarrollador 2 | Validación conjunta |
|---|---|---|---|
| M2 · TI-01 y 02 | Cambiar un artículo por otro de igual precio y mostrar el neto corregido. | Proteger la versión cotizada y el intento entre canales. | Finanzas comprueba una única aprobación y la rebaja correcta. |
| M4 · TI-04 y 10 | Registrar ventas aisladas de dos cajas y consultar pendientes. | Distinguir una repetición de dos ventas reales. Conciliar reservas y kardex. | Inventario verifica el faltante sin eliminar ventas. |
| M5 · TI-03 a 07 | Mostrar extras, pausas y tiempos por estación en caja y Android. | Sumar ingredientes y fijar rutas por ronda, estación y copia. | AABB contrasta consumo, disponibilidad y papel con la pantalla. |
| M6 · TI-08 y 09 | Simular dos operadores, nuevas rondas y anulación motivada. | Controlar versiones y enlazar el ajuste con la línea original. | Karibu e Inventario resuelven el plato preparado sin duplicarlo. |

En cada ensayo registrar los identificadores de venta, intento, ronda y movimiento, además del saldo antes y después. Distinguir los resultados de laboratorio de las pruebas en terreno.

## Continuidad de descuentos antes del piloto

Antes de migrar un local a tamboPOS, comprobar que los clientes conservan sus descuentos vigentes. Si el sistema anterior y la nueva caja comparten un cupo, deben consultar el mismo saldo durante la transición. En M8 y M9 se probarán el cupo mensual, la validación por QR y el canje de compras ya pagadas.

| Momento | Desarrollador 1 | Desarrollador 2 | Validación |
|---|---|---|---|
| M0 · Diagnóstico | Seguir la emisión de una entrada Buinpass, su uso en el acceso y la activación del beneficio. | Consultar las reglas, los topes y la cobertura de IFC con permisos de lectura. | Personas y Comercial ratifican qué aplica a cada local. Identificar sucursales que comparten cupos. |
| M2 · Demostración | Consultar un descuento, cambiar un producto, enviar el nuevo total a Getnet y simular la pérdida de la respuesta. | Implementar reserva transaccional en laboratorio y confirmación recuperable. | Disputar el último uso desde dos cajas con una regla del 30 % y una venta de $10.000. Solo una recibe autorización para cobrar $7.000. |
| M3 · Seguimiento | Vincular venta, boleta y cajero. Conciliar la extracción, transformación y carga de ventas (ETL). | Unificar las ejecuciones de ambos orígenes para Boffice. Probar reenvíos y avisos. | Finanzas compara el detalle con el descuento, el importe cobrado y el documento. |
| M4 a M7 · Cada corte | Validar en la sucursal su cobertura y roles. Ensayar la vuelta atrás. | Retirar la ruta anterior una vez conciliada. Habilitar la ruta nueva según la autoridad de la regla. | BEN-01 a 11 según corresponda. Documentar exclusiones, excepciones y pendientes. |

Comenzar con un uso de prueba completo, desde la reserva hasta la boleta. Si una sucursal comparte un límite con Restô y todavía no existe una reserva común, conciliar los usos y migrar juntas las sucursales que comparten ese límite.

## Lista de autorización por local

- [ ] Cada usuario ve sus destinos autorizados. Se probaron el selector, la salida, la restricción de local y el acceso directo sin permiso. En una caja ya habilitada se mantuvo el turno durante la desconexión.
- [ ] Operaciones designó al responsable del turno, la caja de respaldo y la ventana de cambio. Existe un contacto de soporte para fines de semana y festivos.
- [ ] Se completó la prueba de 10 ventas/min por caja, agotamiento de folios, reinicio y sincronización repetida. Se homologó el canal móvil que imprime en la propia Getnet.
- [ ] Se probaron lector, impresoras, terminales y equipos móviles en la ubicación real. Se acordó el flujo de contingencia por cada medio de pago y de emisión.
- [ ] Se comprobó la asociación entre caja, equipo Getnet, local y bodega. Se resolvieron cobros en curso antes de cambiar la asignación de un dispositivo.
- [ ] Para locales con cocina se probó el avance de las comandas en la aplicación de cocina y se ensayó la recuperación tras operar con papel.
- [ ] Se conciliaron las entradas pendientes (N) y cargadas (Y), los saldos iniciales, traspasos y comprobantes. Se verificó un único destino de carga por bodega durante el cambio y en la vuelta al sistema anterior.
- [ ] Para cada beneficio se acreditaron los locales habilitados, el saldo trasladado y un único responsable del consumo. Se resolvieron retiros y asignaciones pendientes de Restô. Verificar la cobertura completa si no existe reserva compartida.
- [ ] Boffice muestra las ventas e importes de ambos orígenes, comprobantes y cajeros cuando correspondan. Se verificó que no se duplican avisos ni usos al recuperar una boleta.
- [ ] Finanzas comparó ventas, cobros, DTE, notas de crédito y cierres por medio de pago. No quedan importes sin explicar ni duplicados.
- [ ] Inventario validó maestro, bodega, unidad y saldos. Se conciliaron existencias iniciales, costos históricos y recetas a la fecha de corte.
- [ ] Se definió cómo consultar y devolver ventas anteriores al corte. Se revisaron transferencias en tránsito, mesas abiertas y pagos pendientes.
- [ ] Se contrastaron los resultados de la ETL anterior y nueva por local y ventana. Existe un único origen de carga por operación y una regla para relecturas históricas, ventas tardías y correcciones. Si pueden colisionar claves entre cajas del mismo local, el cambio se hace por local completo. Los procesos hacia Softland se validaron sin publicar dos veces.
- [ ] El equipo practicó una recuperación y un retorno al sistema anterior. Se midieron el tiempo de venta, la duración del corte y el máximo tiempo tolerable de recuperación.
- [ ] Cada perfil recibió capacitación y el área responsable dejó evidencia de aceptación para esa versión y local.

### Si hay que detener el piloto

1. Suspender las ventas nuevas en la caja afectada. Registrar la hora de corte, la última venta confirmada, las operaciones locales pendientes y los comprobantes externos.
2. Identificar los pagos inciertos y bloquear cualquier nuevo intento para esos saldos. Detener las reservas de beneficios del grupo afectado.
3. Conciliar las reservas en curso y descontar los usos confirmados antes de reactivar los beneficios en Restô.
4. Activar la caja de respaldo para las ventas nuevas desde la hora de corte acordada. Si se restauran datos, preservar los movimientos confirmados después de la última copia.
5. Conciliar ambos períodos antes de volver a habilitar el piloto.

### Seguimiento quincenal

| Indicador | Fuente de evidencia | Uso en la decisión |
|---|---|---|
| Folios y reconexión | Saldo local, tiempo estimado a tasa real, comprobantes externos y operaciones sin acuse. | Reponer por caja y conciliar al volver internet. |
| Tiempo de atención en hora punta | Muestra comparable del sistema actual y del piloto por rubro. | Decidir si el local puede absorber la demanda prevista. |
| Diferencias de caja y stock | Cierre por turno y saldos por artículo y bodega. | Investigar cada diferencia antes de ampliar. |
| Cobros y documentos duplicados | Referencias de proveedores, DTE y registro de intentos. | Detener el avance si hay duplicados sin resolver. |
| Beneficios | Tiempo desde el uso de la entrada hasta la activación del descuento, reservas sin conciliar, intentos concurrentes y diferencia entre venta bonificada y ejecución registrada. | Resolver usos duplicados o faltantes y saldos inconsistentes antes de ampliar. |
| Pedidos sin avance | Tiempo desde confirmación hasta inicio y término por estación, junto a la antigüedad de trabajos sin acuse. | Distinguir retraso en cocina de pérdida de comunicación. |
| Entradas y tránsito | Líneas por sucursal pendientes o rechazadas, conflictos de contenido y cantidades pendientes en tránsito por unidad. | Evitar sumar recepciones duplicadas e investigar faltantes. |
| Operaciones pendientes | Cantidad y antigüedad por caja, sistema de destino y causa. | Verificar recuperación y asignar responsable. |
| Locales habilitados | Acta del responsable, versión, fecha y resultados del cierre. | Reportar cuántos de los 34 locales ya operan y cuáles necesitan apoyo. |

Para el reporte de Gerencia, resumir qué se demostró en un equipo real, qué sigue simulado, el riesgo con mayor impacto y la decisión requerida. Informar los hitos logrados y las pruebas pendientes por separado.
