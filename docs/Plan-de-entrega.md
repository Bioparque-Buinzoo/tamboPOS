# Plan de entrega de tamboPOS

Dos desarrolladores construirán tamboPOS en **13 sprints de dos semanas, del 1 de marzo al 27 de agosto de 2027**. Cada sprint entrega una parte que alguien puede usar y probar en su puesto. Las condiciones para aceptar cada historia están en [Historias y criterios de aceptación](Criterios.md).

## Cómo se trabaja en cada sprint

| Momento | Qué se hace | Quién participa |
|---|---|---|
| Primer lunes | Elegir las historias, revisar sus criterios y repartir el trabajo. | Desarrollo, Sistemas y el área usuaria |
| Cada día | Revisar avances y bloqueos en 15 minutos. | Desarrollo |
| Mitad del sprint | Preparar las historias del siguiente y confirmar equipos, accesos y datos. | Sistemas y el área usuaria |
| Último viernes | Demostrar lo terminado. Quien hace la tarea la prueba y decide si la acepta. | Desarrollo, Sistemas y el área usuaria |
| Después de la demostración | Acordar una mejora para el sprint siguiente. | Desarrollo y Sistemas |

Si el viernes es feriado, la demostración se hace el día hábil anterior. Una historia sin terminar vuelve a la lista y se prioriza otra vez. Las fechas de los pilotos se mantienen solo si están aceptadas las historias que necesitan.

## Calendario

| Sprint | Fechas de 2027 | Resultado | Feriados de lunes a viernes |
|---:|---|---|---|
| 1 | 1–12 de marzo | Accesos y primeras maestras | |
| 2 | 15–26 de marzo | Apertura y venta en efectivo | Viernes 26 de marzo |
| 3 | 29 de marzo–9 de abril | Entradas a las bodegas centrales | |
| 4 | 12–23 de abril | Traspasos y costos | |
| 5 | 26 de abril–7 de mayo | Getnet desde caja, Point y venta sin internet | |
| 6 | 10–21 de mayo | Boletas de Blueline y cobro en la máquina Getnet | Viernes 21 de mayo |
| 7 | 24 de mayo–4 de junio | Motor de descuentos | |
| 8 | 7–18 de junio | Devoluciones, cierre y ventas al ERP | |
| 9 | 21 de junio–2 de julio | Piloto de Retail, recetas y producción | Lunes 21 y lunes 28 de junio |
| 10 | 5–16 de julio | AABB, impresoras térmicas y pantallas de cocina | Viernes 16 de julio |
| 11 | 19–30 de julio | Mesas, rondas y pago en Karibu | |
| 12 | 2–13 de agosto | Canje por QR y piloto gastronómico | |
| 13 | 16–27 de agosto | Despliegue gradual y retorno | |

El 30 y 31 de agosto se revisan los resultados por local.

## Trabajo de cada sprint

### Sprint 1 · Accesos y primeras maestras

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Ingreso con Microsoft Entra ID para el backoffice y con RUT y clave para el cajero. Selector cuando hay más de un destino. |
| Desarrollador 2 | Ambientes de AWS en `us-east-2`. Carga repetible de locales, bodegas, usuarios, artículos, unidades, rubros, subrubros y precios. |
| Sistemas | Exportar las maestras del sistema actual y confirmar qué perfil usa cada persona. |

**Demostración.** Una cajera entra directo a su tienda. Un cambio de precio aparece solo en las cajas de esa tienda.

### Sprint 2 · Apertura y venta en efectivo

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Pantallas de tienda y caja, conteo del fondo, escaneo, cobro y vuelto. |
| Desarrollador 2 | Registro local de turnos, ventas y pagos. Recuperación después de reiniciar. |
| Sistemas | Entregar un equipo Windows y un lector como los que se usarán en las cajas. |

**Demostración.** Con un fondo de $20.000 y una venta de $8.000, el cajón queda en $28.000. Al reiniciar la caja, la venta sigue registrada una sola vez.

### Sprint 3 · Entradas a las bodegas centrales

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Pantalla de entradas con su estado, las líneas observadas y el motivo. Saldo por bodega central. |
| Desarrollador 2 | Recepción autenticada de una línea por petición. Lectura periódica de las entradas pendientes en MySQL y carga en la bodega central. |
| Sistemas | Agregar la ruta de Retail al ETL de entradas, que hoy cubre AABB y Karibu. Incluir la unidad de medida y conservar los decimales del precio. |

**Demostración.** Con 10,00 kg en la bodega central, una entrada de 1,25 kg deja 11,25 kg. Enviarla otra vez conserva ese saldo.

### Sprint 4 · Traspasos y costos

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Solicitud, escaneo, despacho y recepción. Detalle de diferencias y exportación. |
| Desarrollador 2 | Movimientos de salida, tránsito y entrada. Costo promedio ponderado y kardex por fecha. |
| Inventario | Preparar un traspaso de prueba hacia Retail, otro hacia AABB y otro hacia Karibu. |

**Demostración.** Se despachan 9,50 kg y el local recibe 9,25 kg. La pantalla muestra 0,25 kg en tránsito y quién debe resolverlo.

### Sprint 5 · Getnet desde caja, Point y venta sin internet

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Cobro desde la caja, estado **Por verificar** y Pago offline con número de comprobante. |
| Desarrollador 2 | Conexión con Getnet C2C y Point. Cola de sincronización y consulta de cobros sin respuesta. |
| Sistemas | Asignar los terminales de prueba y coordinar con Getnet. |

**Demostración.** Se corta internet, la caja vende con el terminal de respaldo y sincroniza al volver. Un cobro sin respuesta impide cobrar otra vez hasta conocer el resultado.

### Sprint 6 · Boletas de Blueline y cobro en la máquina Getnet

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Aplicación Android en la máquina Getnet, cobro App to App e impresión de la boleta. |
| Desarrollador 2 | Conector de DTE Monitor por caja, emisión con FirmaDTE para la Getnet y control de folios. |
| Sistemas | Coordinar las pruebas con Blueline, Contabilidad y Getnet. |

**Demostración.** Se cobra en ambos canales. Al quitar el papel, la boleta se reimprime con el mismo folio.

### Sprint 7 · Motor de descuentos

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Botón **Descuento**, ingreso del código, rebaja aplicada y total nuevo en caja y Getnet. |
| Desarrollador 2 | Comunicación entre tamboPOS y el motor para consultar, reservar, confirmar y liberar. |
| Sistemas | Habilitar esas operaciones en el motor del backoffice y cargar las reglas de prueba de Retail y AABB. |

**Demostración.** Una compra de $27.980 con un 20 % queda en $22.384. Dos cajas piden el último uso y solo una lo obtiene.

### Sprint 8 · Devoluciones, cierre y ventas al ERP

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Devolución autorizada, nota de crédito, retiros, arqueos y cierre ciego. |
| Desarrollador 2 | Cinco vistas de lectura y ETL de ventas hacia el ERP Softland. |
| Finanzas | Elegir los turnos de prueba y comparar los totales. |

**Demostración.** Finanzas explica la diferencia de un cierre. Las ventas de ese día cuadran con lo que se entregará al ERP.

### Sprint 9 · Piloto de Retail, recetas y producción

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Acompañar el piloto en la tienda y corregir lo que impida operar. |
| Desarrollador 2 | Migrar recetas y menús. Consumo de ingredientes, producción y margen por porción. |
| Operaciones | Elegir la tienda, capacitar a su equipo y mantener una caja de respaldo. |

**Demostración.** La tienda recibe mercadería, vende, devuelve y cierra un turno real. Dos hamburguesas rebajan 250,00 g de carne y cuatro láminas de queso.

### Sprint 10 · AABB, impresoras térmicas y pantallas de cocina

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Aplicación Android de cocina con los estados **En preparación** y **Preparado**. Combos, extras y pausa de productos. |
| Desarrollador 2 | Configuración de impresoras térmicas por local y estación. Cola de comandas y recuperación de copias. |
| AABB | Definir qué se prepara en cada estación, quién puede pausar un producto y cómo se corrige un pedido. |

**Demostración.** Un combo pagado imprime una copia en cocina y dos en armado. Al cambiar el rollo de papel, sale solo la copia que faltaba.

### Sprint 11 · Mesas, rondas y pago en Karibu

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Plano de mesas, rondas desde la máquina Getnet, precuenta y cobro en caja. |
| Desarrollador 2 | Una cuenta por mesa, comandas por estación, anulaciones, propina y cierre por garzón. |
| Karibu | Probar con garzones, cocina y caja durante un servicio simulado. |

**Demostración.** La mesa pide dos fondos y después un postre. Pastelería recibe solo el postre. Una cuenta de $49.400 pagada con $50.000 muestra $600 de vuelto.

### Sprint 12 · Canje por QR y piloto gastronómico

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Lectura del QR, detalle de la compra y aviso cuando ya fue entregada. |
| Desarrollador 2 | Confirmación única del canje y venta asociada sin un nuevo medio de pago. |
| Operaciones | Elegir un local de AABB y un turno de Karibu para el piloto. |

**Demostración.** Dos cajas leen el mismo QR y el pedido se prepara una vez. El mesón y el salón completan un turno con equipos reales.

### Sprint 13 · Despliegue gradual y retorno

| Quién | Trabajo |
|---|---|
| Desarrollador 1 | Instalar por grupos, acompañar la apertura y corregir incidencias. |
| Desarrollador 2 | Prueba de carga con 68 cajas, respaldo, restauración y retorno por local. |
| Operaciones | Autorizar cada grupo y confirmar capacitación, soporte y caja de respaldo. |

**Demostración.** Se concilian 10.200 ventas simuladas en 15 minutos. Un local vuelve a su caja de respaldo sin perder operaciones.

El plan prepara 10 tiendas, 23 locales de AABB y Karibu. Cuántos quedan habilitados al 27 de agosto depende de los resultados de los pilotos. Los demás continúan por grupos después de la revisión.

## De qué depende cada parte

| Para empezar | Debe estar aceptado |
|---|---|
| Traspasos, sprint 4 | Las entradas a las bodegas centrales. |
| Boletas, sprint 6 | La venta y la recuperación de un pago sin respuesta. |
| Piloto de Retail, sprint 9 | Venta, traspasos, pagos, boletas, descuentos, cierre y salida al ERP. |
| Cocina de AABB, sprint 10 | Recetas y cobro en la máquina Getnet. |
| Karibu, sprint 11 | Impresoras térmicas y pantallas por estación. |
| Piloto gastronómico, sprint 12 | Cocina de AABB, salón de Karibu y canje por QR. |
| Despliegue, sprint 13 | Al menos un turno completo aceptado en cada tipo de local. |

## Lista para habilitar un local

- [ ] Cada persona entra solo a los módulos y al local que le corresponden.
- [ ] Artículos, precios, recetas y saldos iniciales fueron revisados por Inventario.
- [ ] El local recibió un traspaso desde su bodega central y los saldos coinciden.
- [ ] Se probaron el lector, la impresora de caja, el terminal Getnet y el terminal de respaldo en su ubicación real.
- [ ] En los locales con cocina, cada impresora térmica imprime las comandas de su estación y las pantallas muestran los mismos pedidos.
- [ ] La caja vendió sin internet, se reinició y sincronizó sin duplicar.
- [ ] La caja tiene folios disponibles y se probó el aviso de saldo bajo.
- [ ] Los descuentos del local coinciden con las reglas del motor.
- [ ] Finanzas comparó ventas, pagos, boletas, notas de crédito y cierre. Las ventas cuadran con las vistas para el ERP.
- [ ] Se acordó cómo devolver una compra anterior a la puesta en marcha.
- [ ] El equipo practicó el retorno a la caja de respaldo y conoce a su contacto de soporte, incluso en fines de semana y feriados.

### Si hay que detener un piloto

1. Suspender las ventas nuevas en la caja afectada. Anotar la hora, la última venta confirmada y las operaciones pendientes.
2. Identificar los cobros sin respuesta y evitar que se cobren otra vez.
3. Mantener las reservas de descuentos de esos cobros hasta conocer su resultado.
4. Activar la caja de respaldo desde la hora anotada.
5. Conciliar ambos períodos antes de reanudar el piloto.

## Qué se revisa al cierre de cada sprint

| Indicador | Para qué sirve |
|---|---|
| Historias aceptadas y devueltas a la lista | Ajustar cuánto trabajo cabe en el sprint siguiente. |
| Tiempo de atención en hora punta | Saber si el local puede atender la demanda prevista. |
| Diferencias de caja y de existencias | Investigar cada una antes de sumar otro local. |
| Cobros, boletas o entradas duplicadas | Detener el avance si queda alguna sin resolver. |
| Operaciones pendientes por caja | Confirmar que todo se sincroniza y asignar un responsable. |
| Pedidos sin avance en cocina | Distinguir una demora de una falla de pantalla o impresora. |
| Locales habilitados | Informar cuántos de los 34 operan y cuáles necesitan apoyo. |

El informe para Gerencia separa lo que se probó con equipos reales de lo que se simuló. También indica el riesgo principal y la decisión que se necesita.
