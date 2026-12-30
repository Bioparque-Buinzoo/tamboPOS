# Motor de descuentos y tamboPOS

El **motor de descuentos del backoffice** maneja todas las reglas de descuento de Alimentos y Bebidas (AABB) y de Retail. tamboPOS se comunica solo con ese servicio. Consulta la rebaja, reserva el uso antes de cobrar y lo confirma al cerrar la venta.

La integración se construye en el **sprint 7, del 24 de mayo al 4 de junio de 2027**.

## Qué hace cada sistema

| Motor de descuentos | tamboPOS |
|---|---|
| Define porcentajes, productos, locales, vigencia, acumulación y cupos. | Identifica el local, la caja, la cuenta y sus productos. |
| Comprueba si el código corresponde a un descuento vigente. | Envía el código que ingresa o lee la persona en caja. |
| Calcula la rebaja y el total. | Muestra ambos importes y cobra ese total. |
| Lleva la cuenta de usos y evita entregar dos veces el último. | Confirma el uso con la venta cerrada o lo libera si no hubo cobro. |

Las reglas se administran en el backoffice. Un cambio de porcentaje o de local no requiere instalar otra versión de la caja.

## Recorrido de una venta con descuento

```mermaid
sequenceDiagram
    participant C as Caja o Getnet
    participant T as tamboPOS
    participant M as Motor de descuentos
    C->>T: Ingresar código
    T->>M: Consultar con local, cuenta y productos
    M-->>T: Rebaja, total o motivo del rechazo
    T-->>C: Mostrar nuevo total
    C->>T: Cobrar
    T->>M: Reservar el uso y proteger el importe
    M-->>T: Reserva aceptada
    T->>T: Cobrar el total rebajado
    alt Pago aprobado
        T->>M: Confirmar el uso con la venta
    else Rechazo definitivo
        T->>M: Liberar la reserva
    else Sin respuesta
        T->>T: Mantener la reserva y verificar el pago
    end
```

1. La persona en caja selecciona **Descuento**, ingresa el código y pulsa **Consultar descuento**.
2. Si el motor lo acepta, la caja muestra la rebaja y el nuevo total. Si lo rechaza, muestra el motivo.
3. Si cambia un producto o una cantidad, la caja consulta otra vez. El total puede variar aunque el producto nuevo cueste lo mismo.
4. Antes de enviar el importe a Getnet o recibir efectivo, tamboPOS reserva el uso.
5. Al cerrar la venta, confirma el uso. Una boleta que llega después se vincula a la misma venta sin consumir otro.

En Karibu, el garzón no aplica descuentos. Lo hace el cajero sobre la precuenta.

## Ejemplos

| Caso | Cuenta | Resultado |
|---|---|---|
| Retail | Compra de $27.980 con un 20 %. | Rebaja de $5.596 y cobro de $22.384. |
| AABB | Consumo de $10.000 con un 30 %. | Rebaja de $3.000 y cobro de $7.000. |
| Producto excluido | Plato de $8.000 con un 30 % y bebida de $2.000 sin descuento. | Rebaja de $2.400 y cobro de $7.600. |
| Cambio de producto | El plato anterior se cambia por otro de $8.000 fuera de la promoción. | Sin rebaja. El cliente confirma el total de $10.000 antes de pagar. |

## Operaciones entre tamboPOS y el motor

El [contrato propuesto](../contratos/beneficios.openapi.json) reúne estas operaciones. Las que modifican una reserva llevan una clave propia. Si se repite la clave con los mismos datos, el motor devuelve el resultado anterior. Si cambian los datos, responde con un conflicto.

| Operación | Cuándo se usa | Resultado |
|---|---|---|
| Consultar | Al ingresar un código o cambiar la cuenta. | Rebaja y total, o motivo del rechazo. No consume un uso. |
| Reservar | Antes de cobrar. | Un uso queda apartado para esa cuenta. |
| Proteger el pago | Al iniciar el cobro. | La reserva no vence mientras el pago siga sin resolver. |
| Consultar la reserva | Al reconectar o reiniciar. | Estado e importes de la reserva. |
| Confirmar | Al cerrar la venta. | Un uso registrado con local, caja, cajero, rebaja y total. |
| Liberar | Si se abandona la venta o el pago se rechaza. | El uso vuelve a estar disponible. |
| Revertir | Al autorizar una devolución. | Se conserva el historial. La regla del motor decide si el uso se devuelve. |
| Vincular la boleta | Al conocer el folio. | Tipo y folio asociados a la venta. |

## Qué ocurre si algo falla

| Situación | Comportamiento |
|---|---|
| El motor no responde | No se aplica un descuento nuevo. La caja muestra el total sin rebaja y el cliente decide si continúa. |
| Dos cajas piden el último uso | Solo una obtiene la reserva. La otra muestra que ya no está disponible. |
| El pago queda sin respuesta | Se mantiene la reserva y se bloquea otro cobro hasta conocer el resultado. |
| Se cae la conexión después de cobrar | La confirmación queda guardada en la caja y se envía al volver internet. |
| La confirmación llega dos veces | Se conserva un solo uso. |
| Cambia el mes durante una venta | El motor aplica la vigencia del cupo y respeta las reservas en curso. |

## Cómo llega la rebaja al ERP

La venta conserva el precio, la rebaja y el pago. En el ejemplo de $10.000, el ERP recibe un pago de $7.000. El descuento no se registra como un medio de pago.

## Qué se construye en el sprint 7

- Las operaciones de consulta, reserva y confirmación en el motor del backoffice.
- El botón y la pantalla de descuento en la caja y en la máquina Getnet.
- La cola que conserva las confirmaciones pendientes en cada caja.
- Las reglas de prueba para una tienda de Retail y un local de AABB.
- La consulta de usos por local, cajero y venta en el backoffice.

La historia y sus condiciones de aceptación están en [Historias y criterios](Criterios.md#sprint-7--descuentos-y-cupos).
