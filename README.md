# tamboPOS

**Punto de venta de Bioparque Buinzoo para tiendas, mesones de comida y el restaurante Karibu.**

Cuando un cliente paga un combo en el mesón, la caja entrega un número de pedido y cocina recibe la comanda. En Karibu el orden cambia. El garzón envía cada ronda en cuanto la mesa la confirma y cobra al final. En la tienda, una devolución debe permitir recuperar la venta, autorizar la nota de crédito y decidir si el artículo vuelve a la bodega.

tamboPOS conecta estos tres recorridos con el inventario y el cierre de turno. Cada operación conserva el local, la persona responsable y su efecto en caja. Así, Finanzas puede explicar una diferencia y el equipo de cocina puede retomar un pedido sin prepararlo dos veces.

> **Estado del proyecto**
>
> El proyecto está en la etapa de definición y pruebas de los flujos de operación. La demostración simula las ventas, los cobros y la emisión tributaria. El desarrollo comienza el 1 de marzo de 2027 y avanza en 13 sprints hasta el 27 de agosto.

## Un día en la caja

La demostración sigue a Camila desde el conteo del fondo hasta la revisión de Finanzas. El relato dura 3 minutos y 22 segundos. Se puede pausar, avanzar, volver atrás o elegir uno de los nueve capítulos. Durante la devolución se puede cambiar el motivo y comprobar que la nota de crédito conserve la selección.

| Hora en la jornada | Qué se puede comprobar |
|---|---|
| 08:00 · Apertura | Camila elige su tienda y su caja. El fondo declarado suma $20.000. |
| 11:42 · Sin internet | La caja conserva dos ventas. Camila cobra la siguiente con el terminal de respaldo, registra el comprobante y entrega la boleta. Al volver la señal, la barra superior muestra la sincronización de las tres ventas. |
| 16:11 · Beneficios | El código de ejemplo aplica un 20 % de descuento a una polera y un peluche. El total baja de $27.980 a $22.384. |
| 18:31 · Cierre de turno | El conteo incluye el fondo y las ventas en efectivo, descontando los retiros. El comprobante de cierre de Getnet aporta los totales de débito y crédito. |
| 19:50 · Restaurante | El cajero identifica al garzón antes de registrar el medio de pago. Si recibe $50.000 por una cuenta de $49.400, entrega $600 de vuelto. Si el pago se hizo en el terminal, verifica el comprobante. |
| 20:05 · Finanzas | Una venta en efectivo de $3.490 quedó anotada como Pago offline. Finanzas corrige el registro con autorización y conserva el comprobante de la venta externa. |

## 🔐 Portal y accesos de tamboPOS

El portal presenta el producto y permite iniciar sesión. El acceso operativo depende del perfil de la persona, el local y la estación asignada.

| Módulo | Operación |
|---|---|
| Administración | Gestionar menús, productos, precios y permisos por local. |
| Cocina | Revisar los pedidos asignados y registrar el avance de cada estación. |
| AABB · Mesón | Cobrar alimentos y bebidas, emitir el número de pedido y coordinar la entrega. |
| Retail | Buscar artículos, vender y gestionar devoluciones autorizadas. |
| Restaurante | Atender mesas, comandar por ronda, emitir la precuenta y registrar el pago. |

### Qué ocurre al iniciar sesión

- **Un destino.** La persona entra directamente a su módulo y local.
- **Varios destinos.** El portal pregunta **¿Dónde quieres entrar?** y muestra únicamente las opciones autorizadas. Por ejemplo, Restaurante · Karibu y Cocina · Karibu · Parrilla.
- **Sin asignaciones.** Se propone mostrar un aviso y permitir cambiar de cuenta. Si falla la consulta, se ofrece reintentar.

Los permisos de un mismo módulo, local y estación se agrupan para mostrar una sola opción. La API comprueba los permisos al entrar y al operar. En un turno de caja ya habilitado, la pérdida de internet se resuelve en el equipo local.

---

## 🎯 Visión del proyecto

Una caja debe poder seguir vendiendo si pierde internet, conservar el detalle de cada operación y recuperar la conexión sin duplicar ventas, cobros ni movimientos de bodega. El objetivo es que cada local reciba sus precios y configuraciones desde la nube y que Finanzas e Inventario puedan reconstruir lo ocurrido en cada turno.

| Tipo de local | Locales | Cajas fijas | Qué distingue a la venta |
|---|---:|---:|---|
| 🛍️ Retail | 10 | 20 | Venta de artículos, devolución autorizada y control de existencias. |
| 🍔 Fast Food | 23 | 46 | El pago confirmado activa la preparación y el armado del pedido. |
| 🍽️ Restaurante Karibu | 1 | 2 | El garzón confirma rondas antes del cobro. Se conserva la atribución de la venta y la propina. |
| **Total** | **34** | **68** | Dos cajas fijas por local. El equipamiento móvil se valida por separado. |

El desarrollo se divide en **13 sprints de dos semanas**, desde el 1 de marzo hasta el 27 de agosto de 2027. Primero se construye la venta de una caja. Después se suman las bodegas, los pagos, las boletas, los descuentos y el cierre, hasta llegar al piloto de Retail. Con esa base se incorporan AABB y Karibu.

---

## ⚡ Características

| Módulo | Qué podrá hacer el equipo | Sprints |
|---|---|---|
| Accesos y maestras | Entrar al puesto asignado con los productos y precios del local. | 1 |
| Caja y turno | Abrir con un fondo contado, vender, devolver y hacer un cierre ciego. | 2 y 8 |
| Bodegas y costos | Recibir compras en las bodegas centrales, traspasar a los locales y explicar el costo de cada artículo. | 3 y 4 |
| Pagos | Cobrar con Getnet desde la caja o desde la máquina, con Point y con un terminal de respaldo. | 5 y 6 |
| Boletas y operación sin internet | Emitir con Blueline, conservar las ventas durante un corte y sincronizarlas al volver la conexión. | 5 y 6 |
| Descuentos | Consultar el motor de descuentos, reservar el uso y cobrar el total rebajado. | 7 |
| Ventas al ERP | Entregar a Softland las ventas conciliadas por local y día. | 8 |
| Recetas y producción | Rebajar ingredientes por porción y trasladar lo producido. | 9 |
| Cocina | Imprimir las comandas en las impresoras térmicas y/o seguir el avance en la pantalla de cada estación. | 10 |
| Salón de Karibu | Atender mesas por rondas, entregar la precuenta y cerrar con el garzón identificado. | 11 |
| Canje por QR | Entregar una sola vez un producto que ya se pagó en la web. | 12 |

---

## 🎨 UX/UI del POS

La caja muestra el total y mantiene el botón de cobro al alcance del cajero. Un aviso junto al estado de conexión indica cuántas ventas quedan guardadas en el equipo. Durante la sincronización, el cajero puede seguir atendiendo. Si falta la respuesta del terminal, el sistema bloquea un segundo cobro de esa cuenta hasta conocer el resultado.

---

## 🍳 Getnet y cocina

**Pruebas de integración.** Empezar por C2C desde caja con el simulador de Getnet y luego probar el terminal del comercio. En paralelo, declarar los modelos de Android y preparar la certificación App-to-App con Ionetech. Ambos canales requieren pruebas en equipos habilitados. Antes de cerrar el terminal se deben resolver los cobros pendientes. Una vez cerrado el lote, las operaciones dejan de estar disponibles para consulta en el equipo por C2C.

| Canal | Dónde se inicia | Qué debe ocurrir |
|---|---|---|
| **Getnet App to App** · A2A | En la aplicación tamboPOS, desarrollada en Android Studio e instalada en la máquina Getnet. | Se conecta directamente a las API públicas de tamboPOS. La app entrega el monto, recibe la respuesta e imprime en esa máquina la boleta emitida con FirmaDTE de Blueline. |
| **Getnet C2C** · Cloud to Cloud | En la caja POS, con un terminal asignado. | El importe llega a la máquina sin volver a digitarlo. La respuesta se registra en la cuenta que originó la instrucción. |
| **APK de cocina** · KDS | En el Android asignado al local y a la estación. | El equipo recibe el pedido confirmado en paralelo a las comandas de papel y actualiza su estado a **En preparación** y luego **Preparado**. |

**Cómo se confirma un cobro.** En ambos canales, la aprobación validada se aplica a la cuenta. Al quedar pagada se cierra automáticamente y se rebaja el stock del local una sola vez, por producto o receta. Si se pierde la respuesta, se bloquea un segundo cobro hasta conciliar el primero. El cierre de turno y la emisión tributaria se mantienen separados.

```mermaid
flowchart TD
    A["App tamboPOS en Getnet"] --> B["App de pago del equipo"]
    C["Caja POS"] --> D["Getnet C2C y máquina asignada"]
    B --> E{"Resultado del intento"}
    D --> E
    E -->|Rechazado| R["Conservar cuenta abierta"]
    E -->|Incierto| U["Bloquear otro cobro y conciliar"]
    E -->|Aprobado| P["Aplicar pago a la cuenta"]
    P -->|Saldo pendiente| R
    P -->|Saldo cero| V["Cerrar y rebajar inventario del local"]
    V -->|Fast Food| F["Pedido confirmado"]
    K["Karibu: confirmar ronda antes de cobrar"] --> F
    F --> I["Comandas impresas"]
    F --> T["APK por estación"]
```

En Fast Food, una confirmación da origen a una preparación, una copia impresa para cocina y dos para armado. Una venta móvil de AABB confirmada activa las comandas de cocina y mesón. En Restaurante las comandas se operan desde la Getnet y se ven en la caja. Al enviar la ronda, cada plato se imprime según su regla de destino de impresión. En Karibu el garzón envía cada ronda antes de cobrar. El cierre de la mesa no vuelve a pedir los platos. La APK informa el avance al local y permite recuperar la lista tras una desconexión.

---

## 🧾 Facturación con Blueline

**Cada caja Windows tendrá su propia instalación de DTE Monitor de Blueline.** La caja entrega un TXT por documento en `C:\Blueline\xml`. El Monitor genera el XML, gestiona la impresión y carga el documento en el portal. Las ventas de las máquinas Getnet se emiten con el servicio web FirmaDTE de Blueline desde las API de tamboPOS. Los canales de comercio electrónico que ya usan SOAP continúan por separado.

| Qué ocurre | Qué debe hacer el POS |
|---|---|
| Venta desde caja fija | La caja de origen emplea su propio Monitor. Guardar por separado la referencia del pago y el folio tributario. |
| Venta en máquina Getnet | La API de tamboPOS pide folio y firma a FirmaDTE. La app imprime la boleta con el TED en esa máquina. Si se pierde la respuesta, conciliar antes de pedir otro folio. |
| Aparece el XML o el PDF | Asociarlo a la venta y contrastar folio y estado con Blueline. La copia local por sí sola no acredita aceptación ante el SII. |
| Falta papel o el resultado es incierto | Reimprimir el documento existente o conciliar el intento, según corresponda. Mantener el pago y evitar duplicar la emisión. |

La emisión en la caja, los folios y la impresión en la máquina Getnet se construyen y prueban con Blueline en el sprint 6.

---

## 📦 Bodegas

### Traspasos internos

**Abierta → Enviada → En proceso → Despachada → Recepcionada.** El local pide, la bodega de origen despacha y la solicitante recibe. La pantalla permite crear, escanear, filtrar y exportar solicitudes. Se registran responsables, horas, comprobantes de salida y entrada, cantidades por etapa y diferencias por artículo.

La solicitud **6629** va de Bodega Central Karibu a Restaurant Karibu. Contiene 42 líneas, 19 marcadas con diferencia de despacho y ninguna con diferencia de recepción. Para saber si existe un faltante hay que verificar las unidades y conversiones. El detalle de mayonesa muestra 6 solicitadas y 7,56 despachadas y recibidas.

### Entradas de compra desde Softland

Las compras llegan solo a tres bodegas centrales: **Retail, AABB y Karibu**. Los locales se abastecen desde ellas con traspasos internos.

```mermaid
flowchart LR
    ERP["Softland"] -->|ETL de entradas| MY[("MySQL · líneas pendientes")]
    MY --> SE["Servicio de entrega"]
    SE -->|Una línea por petición| T["tamboPOS"]
    T --> R["Bodega central Retail"]
    T --> A["Bodega central AABB"]
    T --> K["Bodega central Karibu"]
    R -->|Traspaso| LR["Tiendas"]
    A -->|Traspaso| LA["Locales de AABB"]
    K -->|Traspaso| LK["Restaurante Karibu"]
```

1. El ETL lee las entradas del ERP y deja las líneas pendientes en MySQL.
2. El servicio de entrega se autentica y envía una línea por petición.
3. tamboPOS lee periódicamente las entradas pendientes y las carga en la bodega central que corresponde.

| Dato de la línea | Condición |
|---|---|
| Código interno de Softland, cantidad, unidad de medida y precio | Siempre presentes. La cantidad se recibe con dos decimales. |
| Proveedor, guía y orden de compra | Opcionales. Su ausencia no detiene la carga. |

Repetir una línea conserva un solo ingreso. Si la misma línea llega con otra cantidad u otro precio, queda en revisión sin cambiar el saldo. Una compra entra por Softland y un traspaso mueve existencias que ya están en tamboPOS, por lo que cada movimiento se cuenta una vez.

---

## 🎟️ Motor de descuentos

El **motor de descuentos del backoffice** maneja todas las reglas de descuento de Alimentos y Bebidas y de Retail. Es el único servicio que tamboPOS consulta para aplicar una rebaja.

```mermaid
flowchart LR
    BO["Backoffice"] -->|Reglas, locales, vigencia y cupos| M["Motor de descuentos"]
    P["Caja y aplicación Getnet"] -->|Consultar y reservar| M
    M -->|Rebaja y total| P
    P -->|Confirmar el uso| M
```

| Quién | Qué hace |
|---|---|
| Motor de descuentos | Decide a quién, en qué local y sobre qué productos se aplica la rebaja. Controla el porcentaje, la vigencia, la acumulación y los cupos. |
| tamboPOS | Envía el código y la cuenta, muestra el total rebajado, cobra e informa el uso. |

### Cómo se cobra con un descuento

1. La persona en caja pulsa **Descuento**, ingresa el código y consulta el motor.
2. El motor responde con la rebaja de esa cuenta. Si cambia un producto, se vuelve a consultar.
3. Antes de cobrar, la caja reserva el uso. Si queda uno solo, la segunda caja que lo pida recibe el aviso de que ya no está disponible.
4. Al cerrar la venta se confirma el uso. Un rechazo definitivo lo libera. Un pago sin respuesta mantiene la reserva hasta conocer el resultado.

**Ejemplo.** Con un 30 % sobre $10.000, la caja informa $3.000 de rebaja y envía $7.000 a la máquina. Si la confirmación se repite, queda una venta y un uso.

---

## 📋 Historias de usuario

El trabajo se ordena en épicas. Cada historia describe lo que una persona debe poder hacer en su puesto y se construye en el sprint indicado. Las condiciones para aceptarla están en [Historias y criterios de aceptación](docs/Criterios.md).

| Épica | Historia | Sprint |
|---|---|---:|
| **Accesos y maestras** | Como responsable de un local, quiero que cada persona entre a su puesto con los productos, precios y permisos que le corresponden. | 1 |
| **Caja y turno** | Como cajera, quiero contar el fondo, abrir mi turno y entregar el vuelto correcto. | 2 |
| | Como supervisora, quiero autorizar cada devolución y dejar constancia de lo que vuelve a bodega. | 8 |
| **Bodegas y costos** | Como encargado de bodega central, quiero que cada línea de compra de Softland aumente las existencias una sola vez. | 3 |
| | Como encargada de inventario, quiero saber qué salió de la central, qué recibió cada local y qué sigue en tránsito. | 4 |
| **Pagos y continuidad** | Como cajera, quiero seguir vendiendo durante un corte y recuperar un cobro sin respuesta sin cobrar dos veces. | 5 |
| | Como responsable de emisión, quiero recuperar una boleta si falta papel o se interrumpe la comunicación después del pago. | 6 |
| **Descuentos** | Como cajera de Retail o AABB, quiero consultar el descuento vigente y mostrar el total que el cliente pagará. | 7 |
| **Finanzas y ERP** | Como analista de Finanzas, quiero explicar cada diferencia y enviar al ERP los importes conciliados. | 8 |
| **Piloto de Retail** | Como responsable de la tienda piloto, quiero completar un turno con equipos reales y comprobar la venta, el cierre y las existencias. | 9 |
| **Recetas y producción** | Como responsable de producción, quiero conocer el costo de cada porción y conservar la receta con la que se preparó. | 9 |
| **Cocina de AABB** | Como encargado de cocina, quiero que cada pedido pagado llegue a las estaciones correctas, aunque una impresora falle. | 10 |
| **Salón de Karibu** | Como garzón, quiero agregar una ronda y entregar la precuenta sin volver a pedir platos que ya se prepararon. | 11 |
| | Como cajera, quiero registrar quién cobró la mesa y comprobar el pago antes de cerrarla. | 11 |
| **Canje por QR** | Como encargado del mesón, quiero entregar una compra ya pagada una sola vez, incluso si dos cajas leen el mismo QR. | 12 |
| **Despliegue** | Como responsable de AABB, Retail o TI, quiero habilitar cada local cuando su equipo pueda vender, cerrar y recuperarse de una interrupción. | 13 |

### Cuándo una historia entra a un sprint y cuándo se termina

| Lista para empezar | Terminada |
|---|---|
| Tiene una persona usuaria y un resultado que se puede observar. | Quien hace la tarea la probó y aceptó el resultado. |
| Sus criterios de aceptación incluyen un ejemplo con cantidades o montos. | Se repitió después de una interrupción sin duplicar ventas, pagos ni existencias. |
| Están disponibles el equipo, el acceso y los datos de prueba que necesita. | El otro desarrollador revisó el código y se probó con el equipo real que corresponde. |
| Cabe en un sprint. Si no cabe, se divide. | Se puede volver a la versión anterior sin perder operaciones. |

### Cómo atienden cocina y restaurante

En **AABB** la preparación empieza al confirmar el pago. En **Karibu** empieza cuando el garzón envía cada ronda y la mesa paga al final.

| Situación | Regla | Sprint |
|---|---|---:|
| El cliente cambia un producto antes de pagar | Volver a calcular el descuento y mostrar el nuevo total, aunque el producto cueste lo mismo. | 7 |
| Un plato lleva extras gratuitos | Rebajar también los ingredientes de precio cero. | 9 |
| Falla un equipo de cocina, por ejemplo una freidora | Pausar los productos afectados solo en ese local. El saldo de bodega se mantiene. | 10 |
| Se acaba el papel de una impresora térmica | Reimprimir la copia que falta. No se crea otra preparación. | 10 |
| La mesa pide otra ronda | Enviar a cada estación solo los platos nuevos. Se conservan los precios y opciones de las rondas anteriores. | 11 |
| Se anula un plato ya preparado | Registrar el motivo y quién autorizó, y enviar la merma a revisión. Los ingredientes no vuelven solos a bodega. | 11 |

### Permisos por perfil

| Perfil | Qué hace | Límite |
|---|---|---|
| Cajero | Vende, declara el efectivo y cierra cuentas de Karibu. | Declara lo contado y los importes del cierre del terminal. No ve el efectivo esperado. |
| Supervisor | Autoriza devoluciones con nota de crédito, con o sin devolución de mercadería. Hace retiros de efectivo, arqueos sorpresa y el arqueo final. | Cada autorización, retiro y arqueo queda registrado con su nombre. |
| Garzón | Abre mesas, envía rondas, emite la precuenta y registra el cobro en mesa. | No aplica descuentos ni cierra caja. |
| Cocina y armado | Consulta pedidos confirmados y registra el inicio y el término. | Opera solo las estaciones habilitadas de su local. |
| Inventario | Gestiona artículos, recetas, producción y traspasos. | No opera caja ni ve las ventas por medio de pago. |
| Finanzas | Compara venta, declaración y entrega de efectivo. Revisa diferencias. | No modifica existencias ni recetas. |
| TI | Administra locales, integraciones, impresoras y auditoría. | Sus permisos se separan del manejo de valores y existencias. |

---

## 🛠️ Stack tecnológico

**Equipamiento previsto.** Las 68 cajas fijas funcionan de manera independiente. Cada una usa Windows, Intel Core i5 de 14.ª generación, 8 GB de RAM DDR5, una impresora térmica para las boletas y su propio DTE Monitor. **Las cocinas tienen impresoras térmicas** para las comandas y/o pantallas Android para seguir los pedidos. El equipo tiene experiencia en Android Studio.

| Capa | Recomendación para el prototipo | Qué validar |
|---|---|---|
| Portal y acceso | Angular y TypeScript. Microsoft Entra ID para el backoffice y RUT con clave para el cajero | Probar ingreso directo, selector, cambio de usuario y bloqueo de accesos ajenos. |
| Caja | Electron, Angular y TypeScript | Arranque y recuperación con el monitor e impresoras reales. |
| Persistencia local | SQLite por caja y cola de sincronización | Proteger el último folio disponible y recuperar el pago tras un reinicio. |
| Administración y API | Angular, Node.js, Express y TypeScript | Un backend modular con contratos comunes para los dos desarrolladores. |
| Impresión de cocina | Impresoras térmicas en cocina y armado, con una cola de trabajos por estación | Imprimir una copia en cocina y dos en armado. Recuperar solo la copia que falta. |
| Nube AWS | RDS MySQL, ECS con Fargate, S3, CloudFront y CloudWatch en la región `us-east-2` | RDS MySQL permite reutilizar los conectores vigentes. |
| Aplicaciones Android | Kotlin en Android Studio para Getnet y cocina | Dos APK independientes. La boleta de la venta originada en Getnet se imprime en esa máquina. |

**Capacidad de diseño.** La punta indicada es de 10 transacciones por minuto por caja. Con todas las cajas simultáneas son 680 por minuto, unas 11,33 ventas por segundo. La prueba de reconexión debe agregar operaciones pendientes a la carga nueva. Las ventas móviles requieren una medición aparte.

---

## 🏗️ Arquitectura

**Propuesta para dos desarrolladores.** Un núcleo común de ventas, cobros y turnos con módulos por rubro. En AWS, una aplicación modular y una base relacional. En cada caja, almacenamiento persistente y una cola de operaciones por sincronizar. Las integraciones se aíslan en conectores para que el cambio de proveedor no altere las reglas de venta.

```mermaid
flowchart TD
    subgraph Local["Punto de venta"]
        POS["Caja Windows"] --> IMP["Impresora térmica de caja"]
        POS --> COC["Impresoras térmicas de cocina y armado"]
        POS <--> DB[("SQLite por caja")]
        DB --> DTE["Conector y DTE Monitor"]
        DTE --> SAL["XML, impresión y control del resultado"]
        MOV["Android Getnet"] <--> G["App de pago e impresora del equipo"]
        KIT["Android de cocina"]
    end
    DB -->|Publicar y conciliar| API["API en AWS"]
    MOV <--> API
    KIT <--> API
    API <--> CORE["Ventas, pedidos, pagos e inventario"]
    CORE <--> DATA[("RDS MySQL")]
    BO["Administración"] <--> CORE
    CORE <--> PAG["Getnet C2C y Point"]
    API -->|Maestros y acuses| DB
    CORE <--> BEN["Motor de descuentos del backoffice"]
    API -->|Comandas de ventas en Getnet| COC
```

---

## 📡 Operación sin internet

Con **Pago offline** el cajero cobra en una máquina Transbank u otro terminal externo y registra el número del comprobante aprobado. Se exige ese dato para cerrar la venta. El terminal necesita su propio medio para autorizar el pago. La contingencia del POS queda limitada a boletas con este medio. Las ventas normales en efectivo se prueban por separado.

| Situación | Acción y evidencia |
|---|---|
| Cae internet | Cada caja trabaja con sus maestros y su cola local. No necesita comunicarse con otra caja. Cocina usa las comandas disponibles. |
| Antes de cobrar | Comprobar capacidad de emisión, saldo utilizable y ausencia de otro pago incierto. Bloquear nuevas ventas afectadas si no quedan folios. |
| Terminal externo aprobado | Registrar proveedor, terminal, importe y comprobante como texto. Preservar ceros iniciales. Una falta de respuesta obliga a conciliar antes de cobrar de nuevo. |
| Se pierde el resultado del DTE | Conservar el pago. Recuperar o conciliar el original antes de reenviar. Si falta papel, reimprimir el documento conocido. |
| Descuento con cupo | Sin conexión al motor, no aplicar descuentos nuevos. Conservar intentos pendientes y confirmar con el cliente cualquier cambio de importe antes de cobrar. |
| Vuelve internet | Reanudar envío tributario y sincronizar con AWS por caja. Verificar un solo cobro, venta, documento y efecto en inventario. Conciliar comprobantes de distintos equipos. |

**El saldo de folios define la autonomía.** A 10 boletas por minuto, 600 folios utilizables representan una hora de punta y 1.200 representan dos. Son equivalencias para dimensionar alertas. La caja no se bloquea por tiempo transcurrido. La asignación de rangos, la firma local y el envío posterior se prueban con Blueline en el sprint 6.

---

## 🔄 Integración ETL con el ERP Softland

Un proceso de extracción, transformación y carga (ETL) lleva las **ventas de tamboPOS al ERP Softland**. Lee cinco vistas de solo lectura, consolida los datos en MySQL y los envía al ERP por razón social. Las compras hacen el camino contrario, desde Softland hasta las bodegas centrales.

```mermaid
flowchart LR
    T["tamboPOS"] --> V["Cinco vistas de solo lectura"]
    V --> E["ETL de ventas"]
    E --> M[("MySQL de ventas")]
    M --> ERP["ERP Softland"]
    ERP --> C["ETL de entradas de compra"]
    C --> B[("MySQL de bodega")]
    B --> T
```

El envío comienza con la primera venta de cada local en tamboPOS. La venta histórica no se migra.

| Vista lógica | Campos | Qué debe preservar por local |
|---|---:|---|
| `etl_ventas_cabecera` | 17 | Un documento por tipo y número. Notas de crédito con total negativo. |
| `etl_ventas_items` | 6 | Un registro por documento, tipo y SKU consolidado. |
| `etl_ventas_pagos` | 5 | Un registro por documento, tipo, forma y comprobante, con monto firmado. |
| `etl_cajas_usuarios` | 11 | Un registro por turno, con caja, operador, apertura y cierre. |
| `etl_ventas_efectivo` | 12 | Una comanda con efectivo positivo, incluidos los pagos mixtos. |

**Condición para habilitar el envío.** Las cinco vistas suman 51 campos. Se debe poder releer una ventana completa `[inicio, fin)`, recuperar una venta tardía, aplicar una corrección sin duplicar y conciliar por local y flujo (`parque`, `comercializadora` o `karibu`). Las ventas de comercio electrónico siguen su propio circuito de emisión.

---

## 📅 Plan de entrega

Son **13 sprints de dos semanas, del 1 de marzo al 27 de agosto de 2027**. Cada uno termina con una demostración a las personas que usarán esa parte del sistema.

| Sprint | Fechas | Qué se construye | Qué se demuestra al cierre |
|---:|---|---|---|
| 1 | 1–12 mar | Accesos y primeras maestras | Una cajera entra a su tienda y ve sus productos y precios. |
| 2 | 15–26 mar | Apertura y venta en efectivo | Abre con $20.000, vende $8.000 y el cajón queda en $28.000. |
| 3 | 29 mar–9 abr | Entradas a las bodegas centrales | Una línea de compra de Softland se envía dos veces y el saldo aumenta una sola vez. |
| 4 | 12–23 abr | Traspasos y costos | Un local recibe mercadería y se explica lo que quedó en tránsito. |
| 5 | 26 abr–7 may | Getnet desde caja, Point y venta sin internet | La caja sigue vendiendo durante un corte y recupera un cobro sin respuesta. |
| 6 | 10–21 may | Boletas de Blueline y cobro en la máquina Getnet | Se emite la boleta y se reimprime con el mismo folio. |
| 7 | 24 may–4 jun | Motor de descuentos | Dos cajas piden el último uso y solo una lo obtiene. |
| 8 | 7–18 jun | Devoluciones, cierre y ventas al ERP | Finanzas explica un cierre y las ventas cuadran con las cinco vistas. |
| 9 | 21 jun–2 jul | **Piloto de Retail**, recetas y producción | Una tienda completa un turno real de principio a fin. |
| 10 | 5–16 jul | AABB, impresoras térmicas y/o pantallas de cocina | Un combo pagado sale impreso en cocina y armado, y avanza en pantalla. |
| 11 | 19–30 jul | Mesas, rondas y pago en Karibu | Una mesa pide dos rondas, recibe la precuenta y paga. |
| 12 | 2–13 ago | Canje por QR y **piloto gastronómico** | Dos cajas leen el mismo QR y el producto se entrega una vez. |
| 13 | 16–27 ago | Despliegue gradual y retorno | Se habilita un grupo de locales y se ensaya la vuelta a la caja de respaldo. |

El 30 y 31 de agosto se revisan los resultados por local y se decide qué habilitaciones continúan. El reparto del trabajo de cada sprint está en el [Plan de entrega](docs/Plan-de-entrega.md).

---

## 🚀 Cómo empezamos en marzo

| Sprint | Semana 1 | Semana 2 |
|---|---|---|
| **1 · Accesos y maestras** | Preparar los ambientes en AWS `us-east-2`. Construir el ingreso con Microsoft Entra ID y con RUT y clave. Cargar locales, bodegas, usuarios y permisos. | Cargar artículos, unidades, rubros, subrubros y precios. Publicar un cambio de precio a una sola tienda. Demostrar el ingreso con tres perfiles distintos. |
| **2 · Apertura y venta** | Instalar la caja en un equipo Windows real. Elegir tienda y caja, contar el fondo y abrir el turno. | Escanear, cobrar en efectivo y calcular el vuelto. Reiniciar la caja y comprobar que la venta sigue registrada una sola vez. |

Al terminar marzo, una cajera podrá entrar con su RUT, abrir un turno y vender en efectivo con los precios de su tienda.

---

## Decisiones de producto

| Asunto | Decisión |
|---|---|
| Identidad | Dos proveedores. El backoffice entra con Microsoft Entra ID. El cajero entra con su RUT y una clave de letras y números. La autenticación del cajero es código propio de tamboPOS, entre el front y el backend, y todo vive en AWS. Una API de Buk identifica al usuario con su foto y su cargo y corrige nombres y apellidos. El usuario se puede dar de alta antes en tamboPOS, porque Recursos Humanos tarda hasta 3 semanas en crearlo en Buk, y los honorarios no pasan por Buk. |
| Bodegas | Las bodegas son todos los restaurantes. Su numeración se exporta del sistema actual. Además hay 4 locales de los que solo se usan sus bodegas. |
| Abastecimiento | Las compras de Softland llegan a las bodegas centrales de Retail, AABB y Karibu. Los locales se abastecen solo con traspasos internos. |
| Datos del sistema actual | Se migran las maestras: artículos, unidades, recetas, menús, rubros, subrubros, usuarios, locales y bodegas. La venta histórica no se migra. |
| Descuentos | El motor de descuentos del backoffice define todas las reglas de AABB y Retail. Es el único servicio de descuentos que se comunica con tamboPOS. |
| Nube | AWS en la región `us-east-2`. |
| Perfil Supervisor | Autoriza la devolución con nota de crédito, con o sin devolución de mercadería. Hace los retiros de efectivo con autenticación combinada. Puede hacer un arqueo sorpresa en el local, sin aviso, contando y dejando registro de ese arqueo anticipado. También hace el arqueo al final del día. |
| Aviso de folios | La caja avisa cuando quedan 50 boletas o 2 notas de crédito. Ambos umbrales se irán ajustando. |
| Terminales Getnet | TI ya recibió los equipos, el acceso UAT y lo necesario para C2C y la certificación. |
| Cocina | Cada cocina trabaja con impresoras térmicas y/o pantallas Android. Los responsables por estación y el manejo de anulaciones se definen en el sprint 10. |

---

## Derechos de uso

© 2026 Bioparque Buinzoo. Todos los derechos reservados. El código y la documentación se publican para consulta. Su uso, copia, modificación o distribución requieren autorización escrita de Bioparque Buinzoo. Las dependencias y las tipografías de terceros conservan sus respectivas licencias.
