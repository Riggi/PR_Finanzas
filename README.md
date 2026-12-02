# Presupuesto de Capital · Evaluador Financiero

Aplicación web estática para la evaluación financiera de proyectos de inversión y estudios de reemplazo de activos. Calcula en tiempo real la **Inversión Neta**, **Depreciación**, **Flujos Netos de Efectivo**, **Flujo Terminal**, **VAN / VPN**, **TIR** (exacta e interpolada), **Índice de Rentabilidad (PI)** y **Método de Pago (Payback)**.

- **Aplicación en vivo:** https://riggi.github.io/PR_Finanzas/
- **Tecnología:** HTML5, CSS3 y JavaScript puro (sin dependencias externas ni servidor).

---

## 1. ¿Qué hace el programa?

El programa funciona con una interfaz de dos paneles: un **panel lateral izquierdo** donde se capturan los datos y un **área derecha de tablas contables** que se recalculan automáticamente ante cualquier cambio. Ofrece dos modos de trabajo:

### Modo 1 · Proyecto Individual
Evalúa un proyecto (reemplazo, expansión o modernización) y genera 8 bloques de resultados:

1. **Inversión Neta (Año 0):** suma el costo del equipo nuevo, flete/instalación y capital de trabajo inicial, y descuenta el ingreso neto por venta del equipo anterior (con cálculo automático de utilidad/pérdida e ISR o ahorro fiscal). El valor en libros anterior puede ingresarse directo o calcularse desde el historial (costo original, vida útil, valor residual y años de uso), y el precio de venta puede ser un monto fijo o un porcentaje del valor en libros.
2. **Depreciación Anual (Línea Recta):** calcula la depreciación del activo nuevo y permite activar la **depreciación incremental** (restando la depreciación anual del equipo anterior).
3. **Estado de Resultados y Flujo Operativo (Años 1 a N):** soporta 4 formas de captura:
   - *Tasas:* ingresos y gastos fijos con crecimiento anual + costos variables como porcentaje de ventas.
   - *Ahorros (año a año):* aumento en ventas, disminución en mano de obra (M.O.) y ahorro en materia prima (M.P.).
   - *Actual vs nueva:* compara ventas y costos de producción actuales frente a los propuestos.
   - *Directos:* captura directa del Flujo Neto de Efectivo Operativo (FNEO) por año.
4. **Flujo Terminal (Año N):** integra la recuperación del capital de trabajo y la venta/valor residual final (monto fijo o porcentaje del costo total) neta de ISR, con opción de restar el valor residual perdido del equipo anterior.
5. **Flujos Netos del Proyecto y Valor Presente:** construye la línea de tiempo (Año 0 a N), factores de descuento, valor presente por periodo y flujo acumulado.
6. **Resultados y Decisión:** presenta Suma de VP, VAN, TIR exacta, Índice de Rentabilidad (PI), Payback simple y descontado, y el dictamen automático (`ACEPTAR` o `RECHAZAR`).
7. **Perfil del VAN:** tabla interactiva con tasas de descuento editables para observar el cambio de signo del VAN alrededor de la TIR.
8. **Interpolación de TIR / TIU:** elabora tablas de descuento con dos tasas de referencia y calcula la TIR por interpolación lineal. Permite mostrar ambas tablas o decidir automáticamente qué tasa usar junto con el costo de capital para encerrar `VAN = 0`.

### Modo 2 · Comparativa de Alternativas (A vs B)
Compara dos propuestas mutuamente excluyentes lado a lado:

- **Propuestas completas:** comparte los datos del equipo actual y evalúa ambas propuestas de forma integral (inversión neta, depreciación, flujo terminal, flujos netos, VAN, TIR exacta e interpolada, PI y método de pago).
- **Flujos directos:** permite comparar inversión neta y flujos incrementales anuales directamente.
- **Análisis incremental y recomendación:** calcula el flujo diferencial (`Mayor inversión − Menor inversión`), la TIR incremental (tasa de cruce) y emite una recomendación basada en VAN, rendimiento mínimo y recuperación.

### Utilidades incluidas
- **5 casos precargados:** *Manufacturas del Bajío*, *ALFA · Equipos Selectos*, *ALFA · Máquinas del Bajío*, *ALFA · Comparativa (A vs B)* y *Pelusa vs Dieguito*.
- **Exportación a CSV:** descarga los resultados en formato compatible con Microsoft Excel (UTF-8 con BOM).
- **Impresión / PDF:** hoja de estilos `@media print` optimizada en formato horizontal que oculta controles y deja únicamente las tablas limpias.

---

## 2. Fórmulas financieras principales

| Concepto | Fórmula |
|---|---|
| **Ingreso neto venta de activo** | `Precio de venta − [(Precio de venta − Valor en libros) × Tasa ISR]` *(si hay pérdida, el ISR negativo actúa como ahorro fiscal)* |
| **Inversión Neta (Año 0)** | `Costo equipo + Instalación + Capital de trabajo − Ingreso neto venta anterior` |
| **Depreciación anual (Línea recta)** | `(Costo total activo − Valor en libros final) ÷ Vida útil` *(en reemplazo: `Dep. nueva − Dep. anterior`)* |
| **Flujo Operativo (FNEO)** | `(UAII × (1 − Tasa ISR)) + Depreciación` |
| **Flujo Terminal (Año N)** | `Capital de trabajo recuperado + Venta neta final (− Residual equipo anterior si aplica)` |
| **Factor de descuento y VP** | `Factor = 1 ÷ (1 + i)^n` · `VP = Flujo × Factor` |
| **VAN / VPN** | `−Inversión Neta + Σ VP(Años 1 a N)` |
| **TIR (Exacta)** | Tasa `r` que satisface `VAN(r) = 0` *(calculada por barrido de malla + bisección con precisión `1e-11`)* |
| **TIR (Interpolación lineal)** | `i₁ + (i₂ − i₁) × [VAN₁ ÷ (VAN₁ − VAN₂)]` |
| **Índice de Rentabilidad (PI)** | `Σ VP(Años 1 a N) ÷ Inversión Neta` |
| **Método de Pago (Payback)** | `(Año anterior a recuperar) + (Saldo pendiente ÷ Flujo del año de recuperación)` |

**Criterio de decisión:** se **ACEPTA** si `VAN > 0` y la `TIR` supera el costo de capital (y el mínimo de socios, si se captura). En comparativas mutuamente excluyentes se prioriza la alternativa aceptable con mayor VAN.

---

## 3. Estructura del proyecto

| Archivo | Función |
|---|---|
| `index.html` | Estructura de la aplicación: panel lateral de captura y tablas de resultados para ambos modos. |
| `styles.css` | Hoja de estilos sobria y boxy en paleta morada con tipografía `IBM Plex Sans` y soporte de impresión. |
| `finance.js` | Motor de cálculo financiero independiente de la interfaz (evaluación individual, comparativa, VAN, TIR, Payback e interpolación). |
| `app.js` | Controlador de estado, eventos en tiempo real, casos precargados, renderizado de tablas y exportación CSV. |
| `Documentacion_Presupuesto_Capital.docx` | Versión en documento Word de esta documentación. |

---

## 4. Cómo usar la aplicación

- **En línea:** abrir https://riggi.github.io/PR_Finanzas/ desde cualquier navegador moderno.
- **En local:** descargar los archivos y abrir `index.html` con doble clic (no requiere instalación ni conexión a internet para calcular).
