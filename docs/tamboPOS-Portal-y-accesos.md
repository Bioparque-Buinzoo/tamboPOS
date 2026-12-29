# tamboPOS · Portal e inicio de sesión

**Diseño de acceso y navegación** · actualizado el 29 de diciembre de 2026

La portada de tamboPOS permite explorar el producto y elegir **Iniciar sesión**. En la demostración, el formulario valida el formato de los campos y borra la clave sin autenticar a nadie. El acceso operativo requiere verificar la identidad y consultar los permisos vigentes.

En el diseño del portal, cada destino reúne un módulo y su ámbito de trabajo. Si la persona tiene uno solo, tamboPOS lo abre directamente. Si tiene varios, pregunta **¿Dónde quieres entrar?** y presenta únicamente las opciones autorizadas.

**Aspectos por validar.** Probar la agrupación por módulo, local y estación, el tratamiento de cuentas sin asignaciones y la apertura del cliente de caja desde el navegador. Los permisos de los ejemplos sirven para reproducir esos casos.

## Mapa de accesos

| Dirección prevista | Nombre en pantalla | Para qué se usa |
|---|---|---|
| `tambopos.app` | tamboPOS | Sitio público, presentación del producto e inicio de sesión común. |
| `admin.tambopos.app` | Administración | Gestionar menús, productos, precios y configuración por local. Cada perfil ve sus funciones permitidas. |
| `kds.tambopos.app` | Cocina · KDS | Visualizar pedidos del restaurante por local y estación. El personal autorizado avanza la preparación. |
| `aabb.tambopos.app` | AABB · Mesón | Venta de alimentos y bebidas con entrega en el mesón o llamado por número de pedido. |
| `retail.tambopos.app` | Retail | Venta de artículos de tienda, búsqueda por código y devoluciones sujetas a permiso. |
| `rest.tambopos.app` | Restaurante | Atención de mesas, garzones, rondas, precuentas y cobro en salón. |

**Módulos y ámbitos.** Los cinco módulos comparten el dominio de tamboPOS. AABB identifica la venta en mesón de Alimentos y Bebidas. KDS identifica la pantalla de pedidos de una estación de cocina.

**Ejemplo en el parque.** En Karibu, el garzón abre Restaurante para enviar una ronda. Parrilla la recibe en Cocina. En un local de mesón, AABB envía el pedido después de confirmar el pago. La misma operación puede pasar por dos pantallas sin convertirse en dos ventas.

## Sitio público y acceso en línea

La demostración pública está disponible sin cuenta. Permite recorrer las tres rutas y observar cómo se registrarían los pedidos, pagos y boletas. Los ejemplos no envían operaciones a caja, a Getnet ni al facturador Blueline.

| Ruta | Qué encuentra el visitante |
|---|---|
| `/` | Sobre la foto de la caja de Retail, «Ponle play a un día completo en tamboPOS» y **Reproducir**. La marca y **Un día** vuelven a la portada y restablecen el recorrido. |
| `/producto` | Comienza en Inventario. **Lo que hace** abre `/producto#inventario`. **Rubros** abre `/producto#rubros` para comparar Retail, AABB, Restaurante, Cocina, Bodega y Administración. **Preguntas** abre `/producto#preguntas`. El cierre ofrece **Iniciar sesión** y **Ver preguntas**. |
| `/ingresar` | **Iniciar sesión** pide correo y después contraseña. **Cambiar** permite revisar el correo. Con datos válidos, **Entrar** borra la clave y responde «Este usuario no existe en el sistema.». La maqueta no envía credenciales. El ingreso con RUT y clave que aparece en el recorrido corresponde a la caja. |

Verificar en escritorio y móvil que el acceso siga visible en la cabecera mientras carga el recorrido, durante la jornada y en la despedida. En pantalla completa solo se ve el reproductor. Reservar los precios, los testimonios y las condiciones comerciales para una oferta aprobada de tamboPOS.

### Escenas de «Un día»

La jornada va de las **08:00 a las 20:12** y dura **3 min 22 s (202 s)** a velocidad normal. La barra divide la reproducción en **9 capítulos**. El índice **Escenas** contiene 16 entradas, las **15 escenas de operación** y **una despedida** al final del capítulo Finanzas. La primera columna indica dónde saltar en el reproductor. La hora en la tercera columna corresponde al día de trabajo.

| Inicio y duración | Capítulo | Hora y título del índice | Qué ocurre |
|---|---|---|---|
| 00:00 · 12 s | Apertura | 08:00 · Ingreso a caja | Camila entra con RUT y clave, elige tienda y Caja 1 en Retail y cuenta $20.000 de fondo. |
| 00:12 · 8 s | Ventas | 08:01 · Primera venta | Escanea un peluche de jaguar y una botella. La cuenta suma $21.980. |
| 00:20 · 9 s | Ventas | 08:02 · Pago en efectivo | Con $20.000 faltan $1.980. Al recibir $30.000 entrega $8.020 de vuelto y la boleta `000124`. |
| 00:29 · 15 s | Sin internet | 11:42 · Pago sin conexión | Hay dos ventas guardadas. Para la nueva venta de $9.990, Camila registra el comprobante `000123` del terminal de respaldo en Pago offline. La boleta `000127` corresponde a la venta `#1051`. Quedan tres ventas en el equipo. |
| 00:44 · 9 s | Sin internet | 12:25 · Sincronización | El encabezado muestra los envíos confirmados, de cero a tres. Camila atiende otra venta sin cerrar la cuenta ni repetir los cobros. |
| 00:53 · 12 s | Cambios | 12:40 · Devolución | Camila elige «Regalo repetido». El visitante puede cambiar el motivo antes de la autorización de la supervisora. La nota de crédito `000041` queda ligada a la boleta `000119` y el peluche vuelve a inventario. |
| 01:05 · 10 s | Mesón y cocina | 13:05 · Pedido en el mesón | La caja de AABB envía el importe a la máquina Getnet por C2C y espera su confirmación. Al aprobarse el pago, cocina y armado reciben el pedido 47. |
| 01:15 · 11 s | Mesón y cocina | 13:20 · Venta en Getnet | Martín toma el pedido 48, cobra e imprime la boleta `000319` en la misma máquina con App to App. |
| 01:26 · 20 s | Beneficios | 16:11 · Consulta de descuento | En **Descuento** → **Beneficios**, Camila consulta el código. El beneficio de colaborador rebaja un 20 % y deja el total en $22.384. |
| 01:46 · 9 s | Cierre de caja | 17:30 · Retiro de efectivo | Camila y su supervisora autorizan un retiro de $40.000 hacia la caja fuerte. |
| 01:55 · 20 s | Cierre de caja | 18:31 · Cierre de turno | Camila cuenta $48.450 sin ver el esperado. El cierre de Getnet imprime el voucher y completa los importes de débito y crédito antes de confirmar la declaración. |
| 02:15 · 12 s | Restaurante | 18:40 · Las rondas de la mesa 7 | Diego agrega una ronda. Cocina recibe únicamente los platos nuevos. |
| 02:27 · 12 s | Restaurante | 19:05 · Comandas desde la mesa | El garzón se identifica en Getnet y elige la mesa 12. La ronda llega a Parrilla y Barra y queda visible en caja. |
| 02:39 · 18 s | Restaurante | 19:50 · Cierre de mesa | Caja elige a Diego y muestra dos alternativas para la mesa 7. En efectivo calcula el vuelto. Con tarjeta registra el voucher `000187` y emite la boleta `000321`. La mesa se cierra una sola vez. |
| 02:57 · 14 s | Finanzas | 20:05 · Cuadre del día | Sobran $3.490. Finanzas corrige la venta `#1050` de **Pago offline** a **Efectivo** con autorización de la supervisora. El comprobante `000123` de la `#1051` se conserva. |
| 03:11 · 11 s | Finanzas | 20:12 · Más de tamboPOS | La despedida resume bodega, efectivo, permisos y cifras por local. **Explorar el producto** abre `/producto#inventario`. **Volver a ver** repite la jornada desde las 08:00. |

La voz pregrabada, el relato en pantalla y la maqueta siguen la posición del reproductor. Se puede saltar a una escena, arrastrar la barra, cambiar la velocidad o silenciar el audio. Al ocultar la pestaña se pausa la jornada. A los 03:22 quedan visibles las dos acciones de la despedida y el sitio espera la elección del visitante.

**Atajos del recorrido.** Espacio y K alternan reproducción y pausa. J y flecha izquierda retroceden diez segundos. L y flecha derecha avanzan diez. Inicio y Fin van a los extremos, M controla el sonido, F cambia la pantalla completa y Esc cierra el panel abierto.

## Del inicio de sesión al módulo

```mermaid
flowchart TD
    A["Iniciar sesión"] --> B{"¿Identidad verificada?"}
    B -->|No| C["Permitir reintento"]
    B -->|Sí| D["Consultar accesos vigentes"]
    D -->|Error| E["Reintentar consulta"]
    D -->|Respuesta| F{"¿Cuántos destinos hay?"}
    F -->|Ninguno| G["Informar falta de acceso"]
    F -->|Uno| H["Tomar el único destino"]
    F -->|Varios| I["¿Dónde quieres entrar?"]
    H --> J{"¿Sigue autorizado?"}
    I -->|Elegir| J
    J -->|Sí| K["Abrir módulo y local"]
    J -->|No| L["Actualizar opciones"]
```

**Regla de ingreso.** El portal determina los destinos disponibles en cada inicio de sesión. Si hay más de una opción, la persona elige cada vez que inicia sesión en el portal. No usar una preferencia anterior para saltar este paso.

**Criterio propuesto para contar destinos.** Agrupar los permisos que llevan al mismo módulo, local y estación. Los roles indican lo que una persona puede hacer dentro de un destino. Dos permisos de Administración sobre el mismo ámbito producen una sola opción. Dos locales de Retail que la persona puede elegir libremente producen dos. En una caja o pantalla vinculada a un local, aplicar primero la asignación del dispositivo. Para Administración se admite un ámbito de varios locales si fue concedido expresamente.

| Resultado | Qué ve la persona | Qué hace tamboPOS |
|---|---|---|
| Identidad pendiente o inválida | La opción de volver a iniciar sesión. | Mantener los destinos privados ocultos. |
| Error al consultar los accesos | «No pudimos consultar tus accesos. Reintentar». | Conservar la diferencia entre fallo del servicio y lista vacía. |
| Cero destinos | «Tu cuenta aún no tiene accesos habilitados. Contacta a Sistemas». | Permitir salir o cambiar de cuenta. No abrir un módulo por defecto. |
| Un destino | Una transición breve al módulo asignado. | Abrirlo directamente, sin un segundo inicio de sesión en el flujo normal. |
| Varios destinos | «¿Dónde quieres entrar?» con tarjetas autorizadas. | Esperar la selección, volver a validar y abrir solo la opción elegida. |

**Cuándo mostrar una opción.** Para una sesión nueva, mostrar los módulos con permisos vigentes y un ámbito compatible con el equipo. En las tarjetas, mostrar el módulo como título y el local y la estación como contexto. Cuando se repita el módulo, ordenar por local y luego por estación. El servidor entrega las opciones válidas. Evitar que se vean por un instante módulos de otra persona mientras carga la consulta.

### Ejemplo del selector

**¿Dónde quieres entrar?**

Selecciona el área en la que vas a trabajar.

| Opción de ejemplo | Ámbito visible | Acción |
|---|---|---|
| Restaurante | Karibu · Salón | Entrar a Restaurante |
| Cocina · KDS | Karibu · Parrilla | Entrar a Cocina |

Opción secundaria **Cambiar de cuenta**. El ejemplo usa una persona ficticia con dos permisos explícitos. Un garzón que solo tiene acceso al salón entra de inmediato a Restaurante. Un usuario con el mismo módulo en dos locales verá el nombre del local en ambas tarjetas.

- **Cambio de módulo.** Si existe más de un destino, ofrecer «Cambiar de módulo». Volver a consultar los permisos. No cerrar automáticamente una mesa, un turno o un intento de pago ni trasladarlos a otro local.
- **Enlace directo.** Antes de mostrar datos, comprobar sesión y permisos. Un marcador válido puede indicar la intención de entrar. Si se requiere iniciar sesión y hay varias opciones, mantener el selector. Denegar un destino ajeno y permitir volver a los accesos disponibles.
- **Permiso retirado.** Si cambia mientras el selector está abierto, descartar la elección anterior, actualizar opciones y explicar que el acceso cambió.
- **Cierre de sesión.** En equipos compartidos, retirar el contexto visible del usuario y terminar la sesión en línea de ese equipo. Cerrar la sesión de acceso y cerrar un turno son operaciones distintas.

## Sesión, permisos y dispositivos

**Personal administrativo.** Microsoft Entra ID autentica a quienes trabajan en Administración. Los permisos de tamboPOS delimitan los módulos, locales y operaciones disponibles para cada cuenta.

**Personal de caja.** El cajero usa su RUT y una clave alfanumérica. La aplicación y el servicio de autenticación de tamboPOS se comunican en AWS. La integración con Buk permite completar la foto y el cargo y corregir nombres y apellidos. El alta en tamboPOS puede preceder al registro en Buk para admitir contrataciones que tardan hasta tres semanas en aparecer allí y personal a honorarios sin ficha en Buk.

### Flujo propuesto para el prototipo

1. El sitio público inicia la autenticación. El servidor obtiene la identidad verificada y consulta las asignaciones activas de módulo, ámbito, rol y dispositivo.
2. El cliente recibe identificadores de opciones, etiquetas y contexto visible. Para elegir, devuelve el identificador de la opción. El servidor vuelve a comprobar la autorización y obtiene la dirección de un catálogo cerrado de destinos permitidos. Rechaza cualquier dirección ajena al catálogo.
3. Para Administración, usar inicio de sesión único con Microsoft Entra ID por OpenID Connect, flujo de código y PKCE. Registrar explícitamente los retornos admitidos. Cada aplicación mantiene su sesión local. Evitar credenciales o tokens de acceso en los enlaces. No depender de una cookie general compartida por los subdominios.
4. El módulo comprueba el contexto y la API valida cada operación sobre su recurso. Entrar a Administración no concede por sí solo permisos de Finanzas. El acceso a Cocina no habilita para cobrar.
5. Registrar fecha, usuario, módulo, local, dispositivo, estación cuando corresponda, resultado y motivo de denegación. Excluir credenciales y secretos de los registros.

| Superficie | Qué se propone en línea | Qué ocurre durante un corte |
|---|---|---|
| Portal y Administración | Presentación pública y sesión central. Publicar menús y precios según permisos. | No depender del portal para operar un turno de caja ya autorizado. No confirmar cambios centrales pendientes como si se hubieran publicado. |
| AABB, Retail y Restaurante | La dirección identifica el módulo. En la caja Windows registrada, asociar la sesión con el cliente local que controla SQLite, los periféricos y DTE Monitor de Blueline. | Conservar el turno y el ámbito ya habilitados. Solo boletas con Pago offline, folios válidos y comprobante del terminal externo. No cambiar de local sin validación. |
| Cocina | La dirección identifica la pantalla de pedidos del restaurante. La APK Android comparte local, estación, identidad del pedido y su estado. | Mantener las comandas impresas y conciliar al volver. Evitar que la pantalla vuelva a pedir una preparación terminada. |
| Getnet | La aplicación de la máquina conserva su local. App to App inicia el pago en el dispositivo y C2C lo solicita desde caja. Ambos controlan el mismo saldo. | Ante un resultado incierto, conciliar antes de volver a cobrar. El acceso a otro módulo no libera el intento. |

### Cómo abrir el módulo de venta

En una caja Windows registrada, el cajero que elige **AABB · Mesón** debe llegar al local asignado. El cliente comprueba la identidad y que el dispositivo esté habilitado para ese destino antes de ofrecer **Abrir turno** o **Retomar turno**. Si no puede abrir el cliente instalado, mostrar «No se pudo abrir la caja en este equipo» y permitir reintentar o regresar al selector. No comenzar ventas en el navegador como alternativa automática.

En Cocina, la asignación vincula estación y local. El mismo pedido visible en la pantalla y en Android conserva un solo estado. Un cambio confirmado desde una vista actualiza la otra. Las reimpresiones no generan nuevas tareas.

**Puntos para el prototipo.** Validar la apertura o reanudación del cliente Windows desde el navegador. Una sesión web sola no equivale a una caja habilitada. Comprobar el retorno a Electron y Android mediante el navegador del sistema y el mecanismo autorizado para cada plataforma. En el reinicio sin red, proteger los pendientes. Acordar con Operaciones cómo verificar al operador si ya no existe una sesión recuperable, sin ampliar sus permisos ni fijar un límite de horas a la venta por folios.

**Despliegue pendiente.** Configurar por ambiente el catálogo de destinos permitido, confirmar dominio, DNS, certificados y retornos, y ensayar el cierre en equipos compartidos. Comprobar cada destino con un perfil de prueba antes de habilitarlo para operación.

## Pruebas del portal y los módulos

| Caso | Preparación | Resultado que debe observarse |
|---|---|---|
| ACC-01 | Cajero con una asignación Retail activa. | Abre Retail en el local autorizado, sin selector. |
| ACC-02 | Cuenta con acceso a Restaurante y Cocina. | Muestra dos opciones. Cada elección lleva al módulo correcto. |
| ACC-03 | Usuario verificado sin asignaciones. | Explica que no hay accesos y ofrece cambiar de cuenta. |
| ACC-04 | Mismo módulo y dos locales habilitados. | Permite elegir el local en un equipo libre. Una caja asignada filtra al local correspondiente. |
| ACC-05 | Dos permisos administrativos para el mismo ámbito. | Abre Administración una vez y conserva los permisos aplicables. |
| ACC-06 | Usuario de Cocina intenta entrar directamente en Administración. | No accede a la vista privada ni a sus datos. |
| ACC-07 | Retirar el acceso después de mostrar el selector. | La validación final impide el ingreso y renueva las opciones. |
| ACC-08 | La consulta de permisos falla. | Solo se ofrece reintentar o salir. No se abre un módulo alternativo. |
| ACC-09 | KDS con dos estaciones, equipo limitado a Parrilla. | La selección solo habilita Parrilla y la API mantiene esa restricción. |
| ACC-10 | La caja pierde internet con un turno local válido. | Conserva el ámbito activo y respeta el flujo de contingencia. La web no otorga accesos nuevos. |
| ACC-11 | Un usuario sale y otro inicia sesión en el mismo equipo. | El segundo ve solo sus opciones. El turno previo y las ventas pendientes conservan su atribución. |
| ACC-12 | Abrir la portada en escritorio y móvil. | «Iniciar sesión» está visible al comienzo y durante la navegación. La demostración comercial no emite operaciones. |

**Registro de prueba.** Conservar el caso, los perfiles de prueba, los destinos visibles, el equipo, el local y el resultado. Verificar por separado la selección de destinos, la autenticación efectiva, el retorno al cliente instalado y la recuperación del turno tras perder la conexión. Excluir credenciales y secretos.
