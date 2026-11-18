# Plan de tracking — HYPE DISTRICT

> **Solo documentación.** Este plan define *qué* medir y *cómo nombrarlo*. No instala nada ni toca el sitio. La implementación se decide aparte.
> Herramientas: **Meta Pixel** (con Conversions API recomendada) y **Google Analytics 4**.
> **Última actualización:** 2026-11-17

---

## 1. Objetivos de medición

1. Saber **cuántas personas llegan, qué ven y cuántas compran**: el embudo de venta.
2. Saber **qué campañas y canales traen ventas**, para invertir mejor la pauta.
3. Medir el **interés que termina en WhatsApp**, porque muchas ventas se cierran ahí.
4. Crear **audiencias de remarketing**. Por ejemplo, quien vio un producto o lo agregó al carrito y no compró.

## 2. Embudo de eventos

```
Vista de producto → Agregar al carrito → Inicio de pago → Compra
        └──────────── Clic a WhatsApp (en cualquier paso) ────────────┘
```

## 3. Eventos a medir

| # | Acción del usuario | Meta Pixel (evento estándar) | GA4 (evento recomendado) | Cuándo se dispara |
|---|---|---|---|---|
| 1 | Ve un producto | `ViewContent` | `view_item` | Al cargar la página de un producto |
| 2 | Agrega al carrito | `AddToCart` | `add_to_cart` | Al hacer clic en "Agregar al carrito" con talla elegida |
| 3 | Inicia el pago | `InitiateCheckout` | `begin_checkout` | Al entrar a la página de pago (checkout) |
| 4 | Compra | `Purchase` | `purchase` | En la página de "Gracias por tu compra", **una sola vez por pedido** |
| 5 | Clic a WhatsApp | `Contact` | `generate_lead` o personalizado `click_whatsapp` | Al hacer clic en cualquier botón o enlace a WhatsApp |

### Eventos opcionales (fase 2)

| Acción | Meta Pixel | GA4 |
|---|---|---|
| Ve una lista o colección de productos | — | `view_item_list` |
| Selecciona un producto desde una lista | — | `select_item` |
| Agrega información de pago | `AddPaymentInfo` | `add_payment_info` |
| Busca en el sitio | `Search` | `search` |
| Se suscribe al newsletter | `Lead` | `sign_up` |

## 4. Parámetros de cada evento

Para que los reportes tengan valor, cada evento de comercio debe llevar:

| Dato | Meta Pixel | GA4 | Ejemplo |
|---|---|---|---|
| Moneda | `currency` | `currency` | `MXN` |
| Valor | `value` | `value` | `10000` |
| ID del producto | `content_ids` | `items[].item_id` | SKU **[PENDIENTE: convención de SKU]** |
| Nombre | `content_name` | `items[].item_name` | `Golden Goose Super-Star Blanco/Negro` |
| Marca | — | `items[].item_brand` | `Golden Goose` |
| Talla MX | — | `items[].item_variant` | `26 MX` |
| Categoría | `content_category` | `items[].item_category` | `Sneakers` |
| Tipo | `content_type` = `product` | — | — |
| ID del pedido (solo compra) | `event_id` (para deduplicar) | `transaction_id` | `1045` |

**Clic a WhatsApp:** agregar `ubicacion_boton` (`producto`, `header`, `flotante`, `checkout`) y, si aplica, el producto que se estaba viendo.

## 5. Reglas de calidad

- **Compra sin duplicados:** `purchase` debe dispararse una sola vez por pedido. Si se recarga la página de gracias, no debe contar otra compra.
- **Pixel + Conversions API:** si se usan ambos, deduplicar con el mismo `event_id`.
- **Valores en MXN** y con el mismo criterio de IVA siempre. **[PENDIENTE: definir si van con IVA o sin IVA.]**
- **Pedidos de prueba:** excluirlos de los reportes o hacerlos en modo de depuración.
- **Privacidad:** mencionar el uso de cookies y píxeles en el aviso de privacidad. **[PENDIENTE: aviso de privacidad.]**
- **Validar antes de lanzar pauta:** usar Meta Events Manager → Probar eventos y GA4 → DebugView.

## 6. Convención de UTMs para campañas

Formato: `utm_source` / `utm_medium` / `utm_campaign` / `utm_content`

| Caso | Ejemplo |
|---|---|
| Anuncio en Instagram | `utm_source=instagram&utm_medium=paid&utm_campaign=navidad-2026&utm_content=superstar-video1` |
| Link en bio | `utm_source=instagram&utm_medium=bio&utm_campaign=navidad-2026` |
| Historia con link (orgánica) | `utm_source=instagram&utm_medium=story&utm_campaign=navidad-2026&utm_content=semana1` |
| Mensaje de WhatsApp | `utm_source=whatsapp&utm_medium=chat&utm_campaign=navidad-2026` |

Reglas: todo en **minúsculas**, con **guiones** y sin espacios ni acentos.

## 7. KPIs semanales

Revisar **cada lunes** la semana anterior (lunes a domingo).

### Tráfico y embudo

| KPI | Cómo se calcula | Dónde verlo |
|---|---|---|
| Sesiones / usuarios | Total de la semana | GA4 |
| Vistas de producto | Conteo de `view_item` | GA4 |
| Tasa de agregar al carrito | `add_to_cart` ÷ `view_item` | GA4 |
| Tasa de inicio de pago | `begin_checkout` ÷ `add_to_cart` | GA4 |
| Abandono de checkout | 1 − (`purchase` ÷ `begin_checkout`) | GA4 |
| Tasa de conversión | Compras ÷ sesiones | GA4 / WooCommerce |
| Clics a WhatsApp | Conteo de `click_whatsapp` / `Contact` | GA4 / Meta |

### Ventas

| KPI | Cómo se calcula | Dónde verlo |
|---|---|---|
| Pedidos | Total de la semana | WooCommerce (fuente oficial) |
| Ingresos | Suma de pedidos pagados | WooCommerce |
| Ticket promedio | Ingresos ÷ pedidos | WooCommerce |
| Ventas por canal | Pedidos por `utm_source` / `utm_medium` | GA4 |
| Producto y talla más vistos y vendidos | Top 5 | GA4 / WooCommerce |

### Pauta (si hay anuncios activos)

| KPI | Cómo se calcula | Dónde verlo |
|---|---|---|
| Inversión | Gasto de la semana | Meta Ads |
| CTR | Clics ÷ impresiones | Meta Ads |
| CPC | Inversión ÷ clics | Meta Ads |
| Costo por compra (CPA) | Inversión ÷ compras | Meta Ads |
| ROAS | Ingresos atribuidos ÷ inversión | Meta Ads |

> **Fuente oficial de ventas:** WooCommerce. GA4 y Meta sirven para entender el *de dónde* y el *por qué*; sus números pueden diferir un poco.

### Plantilla de revisión semanal

```
Semana: __/__ al __/__
Sesiones: ___   Pedidos: ___   Ingresos: $___   Ticket prom.: $___
Conversión: ___%   Clics WhatsApp: ___
Embudo: vistas ___ → carrito ___ → checkout ___ → compras ___
Inversión: $___   CPA: $___   ROAS: ___
Lo que funcionó:
Lo que no funcionó:
Acción para la próxima semana:
```

## 8. Decisiones pendientes

- **[PENDIENTE]** Cómo se implementa (plugin, Google Tag Manager u otra vía). Lo decide Malco, fuera de este repositorio.
- **[PENDIENTE]** Si se usa Conversions API de Meta.
- **[PENDIENTE]** Convención de SKU de productos.
- **[PENDIENTE]** Valores con o sin IVA.
- **[PENDIENTE]** Si se agrega TikTok Pixel más adelante.
