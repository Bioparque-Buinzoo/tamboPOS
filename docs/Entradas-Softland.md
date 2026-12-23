# Entradas de bodega desde Softland a tamboPOS

**RT-ERP-02 y RF-INV-06.** Cada línea de compra de Softland debe aumentar una sola vez las existencias de la bodega correspondiente en tamboPOS. El ingreso queda asociado al costo, al documento de origen y a los consumos. La extracción de ventas hacia el ERP (RT-ERP-01) se ejecuta por separado.

La migración conserva dos etapas y la interfaz HTTP del emisor. El diseño del receptor, los errores HTTP y las reglas de conciliación son propuestas. Falta verificar el esquema físico de MySQL, los horarios de ejecución, la configuración desplegada y la respuesta del servidor en homologación.

## 1. Recorrido de una compra

```mermaid
flowchart TD
    A["Softland COMERCIALIZ · AyB"] --> X["Extraer movimientos de entrada"]
    K["Softland KARIBUSPA · BK"] --> X
    P["Proveedores habilitados"] --> X
    X --> M[("MySQL · tablas de interfaz")]
    M -->|Filas pendientes| C["Emisor de compras"]
    C -->|Iniciar sesión y enviar una línea| R{"Destino activo de la ruta"}
    R -->|Antes del cambio| V["Restô"]
    R -->|Después del cambio| N["API de tamboPOS"]
    N --> S["Ingreso, kardex y costo"]
    V --> U["Resultado al emisor"]
    S --> U
    U -->|Confirmación por línea| M
```

| Flujo | Empresa y bodega de origen | Proveedores habilitados | Tabla intermedia | `nro_sucursal` en el cliente | `tipo` |
|---|---|---|---|---:|---:|
| A&B | `COMERCIALIZ` · `AyB` | `prov_etl_bodega_ayb` | `ifc_bodega_ayb` | 91 | 33 |
| Karibu | `KARIBUSPA` · `BK` | `prov_etl_bodega_karibu` | `ifc_bodega_karibu` | 38 | 33 |

**Retail está pendiente.** La sucursal de la API identifica el destino de la carga. Verificar qué bodega de tamboPOS le corresponde. No asignar automáticamente la 91 a Retail ni asumir que la 38 corresponde a la bodega de consumo de una mesa. Antes del piloto, confirmar si Retail recibe compras por otra vía o se abastece por traspasos.

### Paso 1 · SQL Server a MySQL

- Cada flujo selecciona en su tabla los proveedores con `enable = 'Y'`. Por ejecución recorre hoy y los siete días anteriores, fecha por fecha y proveedor por proveedor. Esta ventana no determina la frecuencia del proceso.
- La consulta lee `softland.iw_gmovi` y une `owordencom` por orden, `iw_gsaen` por `NroInt`, `iw_tprod` por producto e `iw_tumed` por unidad. Filtra `CodAux`, movimiento y cabecera de tipo `E`, `CodBode` de la ruta, fecha exacta y folio de cabecera positivo.
- En la consulta **`factura.Folio AS NroInt`** alimenta el identificador de la interfaz. `gm.NroInt` se usa en la unión. Sustituir el alias por el número interno cambiaría los identificadores que ya conoce el destino. `factura.AuxDocNum` se guarda como `Folio_Factura`.
- Se insertan por fila `NroInt`, `Linea`, `Tipo`, `CodProd`, `Fecha_Inv`, `CantIngresada`, `PreUniMB`, `DetProd`, `CodUMed`, `DesUMed`, `CodAux`, `Orden`, `CodEstado`, `FecFinalOC`, `Folio_Factura`, `Usuario` y `Glosa`. El control parte en `INSERT_RESTO = 'N'` y `FECHA_CARGA = NULL`.
- Cada inserción confirma por separado. MySQL 1062 se trata como duplicado. Verificar el índice único real antes de dar por cubierta la deduplicación. Una corrección del ERP sobre la misma clave puede no propagarse. El proceso contempla un reporte por correo ante actividad.

### Paso 2 · MySQL a la API del POS

- El emisor de cada flujo obtiene un token y selecciona en la tabla intermedia hasta 1.000 filas `INSERT_RESTO = 'N'` por ejecución, sin orden explícito.
- Cada POST contiene **un documento con un ítem**. Dos líneas del mismo ingreso viajan en dos peticiones. No hay señal de fin del documento en el mensaje. El lote puede quedar aplicado en parte. Ante un error, conciliar por línea y contar las faltantes por guía.
- El emisor omite la línea si falta el identificador de interfaz, el cuerpo del RUT o su dígito verificador calculado. Prepara un reporte por lote. Una línea rechazada por duplicación puede figurar como fallida y a la vez quedar marcada como cargada.
- Luego de confirmar se actualiza la tabla de la ruta con `INSERT_RESTO = 'Y'` y `FECHA_CARGA = NOW()`, filtrando por `NroInt` y `Linea`. El cliente no comprueba cuántas filas cambió. Verificar unicidad por tabla y comparar pendientes con recepciones del POS.

## 2. Contrato de compatibilidad

Ambas operaciones reciben JSON mediante POST. Configurar por ambiente un único servidor de destino para cada empresa y bodega. La sesión entrega el token que se usa para registrar cada entrada.

| Operación | Solicitud | Condición de éxito |
|---|---|---|
| `POST /satelite/api/buinzoo/login` | `username` y `password`. Hasta tres intentos y tiempo de espera de 15 s por intento. | HTTP exitoso con `status` igual a `success` y `token` no vacío. Si falla, se interrumpe la carga. |
| `POST /satelite/api/buinzoo/entrada` | Cabecera `X-Token` con el valor devuelto y `Content-Type: application/json`. Tiempo de espera de 15 s. | Evalúa el JSON recibido aun ante error HTTP. Requiere `status = success` y `procesados > 0` para la ruta normal de éxito. |

### Ejemplo de una petición de entrada

```json
{
  "documentos": [{
    "nro_sucursal": 91,
    "tipo": 33,
    "folio": "NroInt 8001 Linea 2",
    "guia": "8001",
    "oc": "0057",
    "factura": "009063",
    "usuario": "prueba",
    "fecha": "2026-12-12",
    "rut_proveedor": "12345678-5",
    "glosa": "Documento ficticio de laboratorio",
    "observacion": "",
    "items": [{"sku": "DEMO-001", "linea": 2, "cantidad": 1.25, "costo_unitario": 1450.0}]
  }]
}
```

| Campo JSON | Origen o conversión del cliente |
|---|---|
| `nro_sucursal`, `tipo` | Constantes por emisor. El tipo 33 es distinto del tipo de movimiento E de la extracción. |
| `folio` | Cadena exacta `NroInt {NroInt} Linea {Linea}`. Conservar espacios, mayúsculas y grafía. |
| `guia`, `oc`, `factura` | `NroInt`, `Orden` y `Folio_Factura` llevados a texto. Conservar los ceros disponibles. |
| `usuario`, `fecha` | `Usuario` y `Fecha_Inv` en formato AAAA-MM-DD. No confundir fecha del movimiento con fecha de carga. |
| `rut_proveedor` | `CodAux` más guion y dígito verificador calculado por el emisor. |
| `glosa`, `observacion` | Glosa de la cabecera y texto vacío. |
| `items[0].sku`, `items[0].linea` | `CodProd` y `Linea` convertida a entero. |
| `items[0].cantidad`, `items[0].costo_unitario` | `CantIngresada` y `PreUniMB` enviados como números. Las unidades guardadas en MySQL quedan fuera del JSON. |

### Qué hace que una fila deje de reintentarse

| Respuesta | Efecto en el proceso actual | Respuesta propuesta para el POS |
|---|---|---|
| `{"status":"success","procesados":1}` | Intenta marcar Y y registrar la fecha. | Devolver después de confirmar la transacción. Si se reenvía idéntica, recuperar el acuse original sin sumar otra entrada. |
| Rechazo cuyo motivo contiene `ya existe`, sin distinguir mayúsculas | Intenta marcar Y y cuenta un fallo. Lee primero `rechazados[0].motivo` si existe, o usa `message`. | Reservar esa expresión exclusivamente para una línea idéntica que efectivamente se aplicó. Preferir el acuse original. |
| Clave repetida con SKU, cantidad, costo u otros datos distintos | Podría ocultarse una corrección si el motivo contiene la expresión anterior. | Proponer HTTP 409 y `{"status":"error","procesados":0,"message":"Folio con datos distintos"}`. Mantener pendiente y alertar. |
| `procesados = 0` sin duplicado reconocido, token vencido, rechazo de validación, timeout o JSON ilegible | La línea queda pendiente si nadie más la marcó. | Entregar error estructurado sin la frase reservada, identificar la causa y conciliar antes de corregir. |

**Riesgo crítico.** Un texto como «el SKU ya existe» puede dejar marcada una recepción que nunca ingresó. Para el cliente actual importa el contenido del mensaje, aun si el HTTP indica error. Definir un código estable para una futura versión del emisor y mantener la compatibilidad hasta completar su transición.

## 3. Cómo aplicar la entrada una vez

1. Autenticar el emisor y comprobar su autorización para la sucursal. Resolver empresa, bodega y SKU con un mapa versionado. Sin equivalencia de unidad o bodega se retiene la línea con un diagnóstico.
2. Comprobar que `folio` corresponde a la guía y línea. Probar como clave de negocio la combinación de empresa, sucursal, tipo, guía y línea. Validar su unicidad histórica, incluidas posibles reutilizaciones por período o proveedor, antes de fijar el índice. No deduplicar solo por SKU, monto o número de factura.
3. Reservar la clave bajo una restricción única. Comparar los valores de negocio normalizados con el registro previo. Una repetición idéntica tendrá el mismo acuse. Una corrección con la misma clave requiere revisión y un ajuste trazable.
4. Guardar entrada, movimiento de kardex, saldo disponible, costo histórico y acuse en una transacción. Proteger la recepción concurrente del mismo SKU. Conservar cantidades y costos decimales, unidad base, factor efectivo y documento de origen. Una línea fallida no debe dejar stock huérfano.
5. Devolver el acuse después de la confirmación. Si se pierde la respuesta o el emisor falla al marcar Y, el próximo envío recupera el mismo resultado. Medir por sucursal líneas leídas, nuevas, repeticiones, conflictos, pendientes, antigüedad máxima y diferencias de cantidad y valor por SKU.

## 4. Controles antes de habilitar una ruta

| Riesgo | Comprobación |
|---|---|
| Identificación o fecha incorrecta | Comprobar que la tarea programada seleccione el día previsto y publique `factura.Folio` como `NroInt`. Usar `gm.NroInt` solo para relacionar movimiento y cabecera. |
| Configuración compartida | La extracción de Karibu usa la configuración de Comercializadora y selecciona `KARIBUSPA` y `BK`. Confirmar si se comparte intencionalmente. Probar conexión, destino y asunto de los avisos por empresa. |
| Pérdida de precisión | La extracción convierte `CantIngresada` a `float` y `PreUniMB` a `int` antes de insertar. Un costo de 1450,75 podría llegar como 1450. Comparar SQL Server, MySQL, JSON y kardex. Acordar el redondeo y corregir el origen si corresponde. La API no recupera decimales ya perdidos. |
| Envíos a dos inventarios | Verificar el destino activo y enviar el token de sesión en `X-Token` sin prefijo. Desactivar la otra ruta de producción antes de cambiar de destino. |
| Exposición de credenciales o datos | Separar los secretos de la aplicación, revisar su rotación, activar la validación de certificados TLS y enmascarar los datos sensibles de las peticiones en los registros de diagnóstico. Restringir los reportes. |
| Límite de 1.000 líneas sin orden explícito y relectura de ocho fechas. | Verificar que líneas inválidas no impidan el avance del resto, alertar por antigüedad y definir reproceso para correcciones o fechas fuera de ventana. |

**Ejemplo de reintento.** Partir con 10 unidades de `DEMO-001` y registrar la guía `8001`, línea 2, en la sucursal 91. El saldo queda en 11,25 unidades. Repetir la petición idéntica debe devolver el mismo acuse y conservar ese saldo. Reenviar la misma clave con cantidad 2,75, otro SKU o un costo distinto debe dejar la corrección pendiente sin alterar el saldo.

## 5. Corte y retorno

- **Antes.** Comparar la misma muestra en una copia aislada, incluyendo dos líneas de una guía, costos fraccionarios, ambas sucursales y un reenvío después de perder el acuse. Revisar si los comprobantes de traslado aparecen también como ingreso de compra.
- **Corte.** Pausar el enviador de la ruta, conciliar las filas N e Y con comprobantes y existencias, registrar el último acuse y la lista completa de pendientes. Fijar qué entradas ya están incluidas en el saldo inicial. Asignar un único destino activo por empresa y bodega. Las tablas actuales tienen un solo indicador de envío por fila.
- **Primera recepción.** Enviar una línea controlada, contrastar la cantidad y el costo en kardex y verificar la marca de la interfaz. Continuar por lote solo tras conciliar. No considerar el correo como prueba única de recepción.
- **Retorno.** Pausar la ruta, listar por clave qué aplicó cada sistema y qué recibió acuse. Conciliar lo ya aplicado en el POS nuevo antes de volver a habilitar el destino anterior. No restablecer todas las marcas a N. Conservar diferencias abiertas y evidencia de la decisión.
