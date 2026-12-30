# Entradas de compra desde Softland a tamboPOS

Las compras se registran en Softland y aumentan las existencias de tres bodegas centrales: **Retail, AABB y Karibu**. Los locales se abastecen desde esas bodegas con [traspasos internos](Traspasos.md). Una compra nunca ingresa directamente a la bodega de un local.

La integración se construye en el **sprint 3, del 29 de marzo al 9 de abril de 2027**. La salida de [ventas hacia el ERP](ETL-ventas.md) es otro proceso.

## 1. Recorrido de una compra

```mermaid
flowchart TD
    S["Entrada registrada en Softland"] --> E["ETL de entradas"]
    E --> M[("MySQL · líneas pendientes")]
    M --> D["Servicio de entrega"]
    D -->|Autenticarse y enviar una línea| N["API de tamboPOS"]
    N --> P["Entradas por cargar"]
    P -->|Lectura periódica| B{"Bodega central"}
    B --> R["Retail"]
    B --> A["AABB"]
    B --> K["Karibu"]
    N -->|Acuse por línea| M
```

1. **El ETL lee el ERP.** Busca las entradas nuevas y deja cada línea pendiente en MySQL.
2. **El servicio de entrega envía.** Se autentica en tamboPOS y manda una línea por petición.
3. **tamboPOS carga.** Lee periódicamente las entradas pendientes y las suma a la bodega central que corresponde. La frecuencia se configura.

### Qué trae cada línea

| Dato | ¿Siempre viene? | Regla |
|---|---|---|
| Código interno de Softland | Sí | Se conserva como texto, con sus ceros iniciales. |
| Cantidad | Sí | Número con dos decimales. |
| Unidad de medida | Sí | Debe existir en la maestra de unidades. |
| Precio | Sí | Costo unitario de la compra. Se usa para el costo promedio. |
| Proveedor | No | Si falta, la línea se carga igual. |
| Guía | No | Si falta, la línea se carga igual. |
| Orden de compra | No | Si falta, la línea se carga igual. |

Si falta un dato obligatorio, la línea queda observada con su motivo. El saldo y el costo se mantienen.

### Rutas por bodega central

| Bodega central | Empresa y bodega en Softland | Tabla en MySQL | Sucursal enviada |
|---|---|---|---:|
| AABB | `COMERCIALIZ` · `AyB` | `ifc_bodega_ayb` | 91 |
| Karibu | `KARIBUSPA` · `BK` | `ifc_bodega_karibu` | 38 |
| Retail | Se agrega en el sprint 3 | Se agrega en el sprint 3 | Se asigna en el sprint 3 |

### Cómo lee hoy el ETL

- Recorre hoy y los siete días anteriores para los proveedores habilitados.
- Lee los movimientos de tipo `E` en `softland.iw_gmovi` y los une con la orden de compra, la cabecera, el producto y la unidad de medida.
- Publica `factura.Folio` como `NroInt`. El campo `gm.NroInt` solo une el movimiento con su cabecera. Cambiar ese orden modificaría identificadores ya enviados.
- Guarda cada línea como pendiente y la marca como cargada, con su fecha, después de recibir el acuse.
- Envía hasta 1.000 líneas pendientes por ejecución.

**Cambios del sprint 3.** Agregar la ruta de Retail, incluir la unidad de medida en el mensaje y leer el precio con decimales. Hoy la extracción convierte el precio a entero, por lo que $1.450,75 llega como $1.450. También se ajustará el envío para aceptar líneas sin proveedor.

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
    "items": [{"sku": "DEMO-001", "linea": 2, "cantidad": 1.25, "unidad_medida": "KG", "costo_unitario": 1450.0}]
  }]
}
```

| Campo JSON | Origen o conversión del cliente |
|---|---|
| `nro_sucursal`, `tipo` | Constantes por emisor. El tipo 33 es distinto del tipo de movimiento E de la extracción. |
| `folio` | Cadena exacta `NroInt {NroInt} Linea {Linea}`. Conservar espacios, mayúsculas y grafía. |
| `guia`, `oc`, `factura` | `NroInt`, `Orden` y `Folio_Factura` llevados a texto. Conservar los ceros disponibles. Son opcionales. |
| `usuario`, `fecha` | `Usuario` y `Fecha_Inv` en formato AAAA-MM-DD. No confundir fecha del movimiento con fecha de carga. |
| `rut_proveedor` | `CodAux` más guion y dígito verificador. Es opcional. |
| `glosa`, `observacion` | Glosa de la cabecera y texto vacío. |
| `items[0].sku`, `items[0].linea` | `CodProd` y `Linea` convertida a entero. |
| `items[0].cantidad`, `items[0].costo_unitario` | `CantIngresada`, con dos decimales, y `PreUniMB` enviados como números. |
| `items[0].unidad_medida` | `CodUMed`. Se agrega al mensaje en el sprint 3. |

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
2. Comprobar que `folio` contiene el identificador y la línea. Probar como clave de negocio la combinación de empresa, sucursal, tipo, `folio` y línea. Validar su unicidad histórica, incluidas posibles reutilizaciones por período o proveedor, antes de fijar el índice. No deduplicar solo por SKU, monto o número de factura.
3. Reservar la clave bajo una restricción única. Comparar los valores de negocio normalizados con el registro previo. Una repetición idéntica tendrá el mismo acuse. Una corrección con la misma clave requiere revisión y un ajuste trazable.
4. Guardar entrada, movimiento de kardex, saldo disponible, costo histórico y acuse en una transacción. Proteger la recepción concurrente del mismo SKU. Conservar cantidades y costos decimales, unidad base, factor efectivo y documento de origen. Una línea fallida no debe dejar stock huérfano.
5. Devolver el acuse después de la confirmación. Si se pierde la respuesta o el emisor falla al marcar Y, el próximo envío recupera el mismo resultado. Medir por sucursal líneas leídas, nuevas, repeticiones, conflictos, pendientes, antigüedad máxima y diferencias de cantidad y valor por SKU.

## 4. Controles antes de habilitar una ruta

| Riesgo | Comprobación |
|---|---|
| Identificación o fecha incorrecta | Comprobar que la tarea programada seleccione el día previsto y publique `factura.Folio` como `NroInt`. Usar `gm.NroInt` solo para relacionar movimiento y cabecera. |
| Configuración compartida | La extracción de Karibu usa la configuración de Comercializadora y selecciona `KARIBUSPA` y `BK`. Confirmar si se comparte intencionalmente. Probar conexión, destino y asunto de los avisos por empresa. |
| Pérdida de precisión | Guardar cantidad y precio como decimales en todo el recorrido. Comparar una misma línea en Softland, MySQL, el mensaje y el kardex. La API no puede recuperar decimales ya perdidos. |
| Bodega equivocada | Verificar que cada ruta cargue solo su bodega central. Enviar el token de sesión en `X-Token` sin prefijo. |
| Exposición de credenciales o datos | Separar los secretos de la aplicación, revisar su rotación, activar la validación de certificados TLS y enmascarar los datos sensibles de las peticiones en los registros de diagnóstico. Restringir los reportes. |
| Límite de 1.000 líneas sin orden explícito y relectura de ocho fechas. | Verificar que líneas inválidas no impidan el avance del resto, alertar por antigüedad y definir reproceso para correcciones o fechas fuera de ventana. |

**Ejemplo de reintento.** Partir con 10 unidades de `DEMO-001` y registrar la guía `8001`, línea 2, en la bodega central de AABB. El saldo queda en 11,25 unidades. Repetir la petición idéntica debe devolver el mismo acuse y conservar ese saldo. Reenviar la misma clave con cantidad 2,75, otro SKU o un costo distinto debe dejar la corrección pendiente sin alterar el saldo.

## 5. Puesta en marcha

- **Antes.** Probar una muestra con dos líneas de la misma entrada, precios con decimales, las tres bodegas centrales y una línea sin proveedor, guía ni orden de compra.
- **Inicio.** Fijar qué entradas ya están incluidas en el saldo inicial de cada bodega central y enviar solo las posteriores.
- **Primera carga.** Enviar una línea, comparar cantidad y costo en el kardex y comprobar su marca en MySQL. Continuar con el resto después de esa revisión.
- **Si hay una diferencia.** Pausar la ruta afectada, comparar por línea lo enviado con lo cargado y resolver antes de reanudar. Las otras bodegas centrales siguen recibiendo.
