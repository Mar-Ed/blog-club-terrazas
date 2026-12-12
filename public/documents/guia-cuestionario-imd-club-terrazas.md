# Guía del cuestionario IMD · Club Tennis Las Terrazas Miraflores

Formulario original: https://forms.gle/pLufJKbrY2ZUjH9fA

La guía documenta un protocolo de análisis propuesto para el proyecto. Los indicadores siguientes resumen las afirmaciones; su redacción original se conserva en Google Forms. Este archivo no contiene respuestas ni resultados del club.

## Elección y formato

24 afirmaciones cerradas, cuatro en cada una de seis dimensiones. Se escoge por su relación con inscripción, pago, comprobantes, cupos y servicio al socio, y por equilibrar estrategia, operación, tecnología, personas y datos. Es un instrumento de percepción informada que debe contrastarse con evidencia.

Respondentes principales: Directiva, Deportes, Caja/Tesorería y TI con conocimiento del proceso. Separar perfiles y periodos. La opinión del socio sobre servicio es complementaria; no mezclar muestras diferentes en un índice sin explicarlo.

## Escala de referencia propuesta

Google Forms presenta solamente los números 1–5. Los anclajes de esta guía deben comunicarse y acordarse antes de la aplicación; no se atribuyen al formulario original ni reinterpretan respuestas históricas sin contexto.

1. Ausente: práctica inexistente o totalmente manual y personal.
2. Parcial: iniciativas aisladas y aplicación irregular.
3. Establecida: práctica definida, habitual y con evidencia.
4. Integrada: aplicación consistente entre áreas, con responsables y seguimiento.
5. Medida y mejorada: medición, revisión y mejora sistemáticas.

Todos los ítems se orientan favorablemente. En C3 una mayor valoración significa menos tiempo de digitación manual. No invertirlo automáticamente.

## Dimensiones e indicadores resumidos

### E · Estrategia y liderazgo

- E1. Objetivos de transformación digital aprobados y escritos.
- E2. Presupuesto para tecnología y digitalización.
- E3. Responsable formal del proceso de inscripción a talleres.
- E4. Revisión periódica de indicadores por la Directiva.

### P · Procesos y operaciones

- P1. Inscripción y matrícula completamente en línea.
- P2. Flujo de inscripción, pago y comprobante documentado y estandarizado.
- P3. Proceso independiente de la memoria o pericia individual de ventanilla.
- P4. Medición del tiempo de inscripción y uso del indicador para mejorar.

### T · Tecnología e infraestructura

- T1. Software administrativo integrado con caja y contabilidad.
- T2. Pasarela de pago en línea, con tarjeta, Yape u otros medios.
- T3. Respaldos, recuperación y control de accesos por roles.
- T4. Inventario actualizado de equipos, red y licencias.

### C · Personas y cultura

- C1. Personal capacitado en sus herramientas digitales.
- C2. Aceptación y promoción de sistemas frente al uso de papel.
- C3. Menor tiempo del personal de Deportes dedicado a digitar fichas manualmente.
- C4. Comunicación y soporte al introducir tecnología.

### A · Datos y analítica

- A1. Datos de socios, talleres y pagos en una fuente centralizada.
- A2. Cupos en tiempo real, sin sobrecupos ni duplicados.
- A3. Responsables de datos y protección de la información personal.
- A4. Reportes e indicadores utilizados para tomar decisiones.

### S · Experiencia y servicios

- S1. Inscripción del socio sin acudir a ventanilla.
- S2. Consulta de cupos y confirmación inmediata.
- S3. Emisión automática de comprobantes electrónicos, sin papel ni sellos.
- S4. Soporte ágil y medición de satisfacción del socio.

## Métricas

- x_ri: valoración de la persona r al ítem i; n: número de respuestas completas y válidas del mismo grupo.
- Promedio por ítem = suma de sus valoraciones / n. Acompañar con mediana y distribución de frecuencias.
- Promedio por dimensión D = suma de las 4 × n valoraciones / (4 × n). Rango 1–5.
- Dimensión normalizada I = ((D − 1) / 4) × 100. Rango 0–100.
- IMD global = suma de los seis I / 6. Peso de cada dimensión: 1/6; peso de cada ítem: 1/24.
- Brecha = máximo(0; 4 − D). La meta 4/5, equivalente a 75/100, es una referencia propuesta del proyecto.
- Valoraciones favorables por dimensión = número de valoraciones 4 o 5 / (4 × n) × 100.
- Completitud = respuestas completas válidas / respuestas recibidas × 100.

Ejemplo didáctico: 2, 3, 3, 4 da D = 3; I = 50; brecha = 1; favorables = 25 %. Si las seis dimensiones tuvieran D = 3, el IMD sería 50. No son resultados del club.

## Interpretación y calidad

Bandas locales propuestas, aplicadas antes del redondeo: 0 ≤ IMD < 20 incipiente; 20 ≤ IMD < 40 básico; 40 ≤ IMD < 60 en desarrollo; 60 ≤ IMD < 80 integrado; 80 ≤ IMD ≤ 100 optimizado. No son niveles oficiales CMMI/DMM.

La escala es ordinal. El promedio es una convención operativa; conservar medianas, distribución y perfiles para evitar que el índice oculte desacuerdos.

Una respuesta completa válida contiene los 24 valores entre 1 y 5. Vacíos no son ceros. Registrar recibidas, válidas y excluidas con motivo. La información parcial se reporta por separado con su denominador; mantener la misma base n en las seis dimensiones del índice global. Con n = 0 no publicar un IMD.

Revisar duplicados mediante código de aplicación, sin publicar identidad de respondentes. No adivinar una respuesta cuando se desconoce una práctica.

Comparar antes/después con el mismo instrumento, anclajes, población y ponderación; documentar cambios de muestra. Una diferencia de puntuación no prueba causalidad.

## Evidencia y métricas operativas

Contrastar valoraciones con ficha N.º 8281, procedimientos, puesto de trabajo, registros, conciliaciones y reportes. El IMD no sustituye una evaluación de capacidad CMMI o gestión de datos DMM.

- Tiempo de inscripción: confirmación menos inicio de solicitud; mediana de completadas y abandonos aparte. Meta del blog: menos de 2 minutos.
- Inscripciones digitales: digitales completadas / total del periodo × 100. Meta: 100 %.
- Sobrecupos y duplicados: incidencias confirmadas por periodo. Meta: 0.
- Pagos conciliados: pagos correctamente vinculados a matrícula / pagos recibidos × 100. Meta: 100 %.
- Con denominador cero, reportar no aplicable. Las metas son propuestas; no resultados observados.

## Fuente metodológica general

OECD/JRC. (2008). Handbook on Constructing Composite Indicators: Methodology and User Guide. https://www.oecd.org/en/publications/handbook-on-constructing-composite-indicators-methodology-and-user-guide_9789264043466-en.html

La referencia orienta normalización y ponderación. No valida este formulario particular, sus anclajes, sus bandas ni su fiabilidad estadística.

## Versión automática del blog · IMD-CT-1.0

El cuestionario se completa en seis pasos, con cuatro afirmaciones por dimensión y las mismas 24 afirmaciones del formulario de referencia. Al enviar una evaluación completa se calcula automáticamente:

- El promedio 1–5 y el índice 0–100 de cada dimensión.
- El radar frente a una meta común de 75/100, equivalente a 4/5.
- El IMD global 0–100 y su banda: Incipiente, Básico, En desarrollo, Integrado u Optimizado.
- La brecha frente a 4/5 y el porcentaje de valoraciones favorables 4 o 5, por dimensión y globales.
- El significado de la banda y orientaciones para priorizar las brechas.

El historial se guarda en el almacenamiento local de este navegador y equipo. Si el almacenamiento falla, el resultado permanece en pantalla para descargarlo. No es una base compartida ni envía respuestas a Google Forms, Google Sheets o un servidor del blog. Borrar los datos del navegador elimina ese historial; los Excel descargados se conservan aparte.

La descarga automática en Excel está activada al iniciar y puede desmarcarse. Hay botones para volver a descargar una evaluación o exportar el historial completo. Cada descarga genera una copia nueva; no modifica archivos Excel ya descargados.

El archivo XLSX contiene Resumen, Respuestas, Dimensiones, Escala y Diccionario. Las celdas de cálculo usan fórmulas con resultados iniciales incluidos. Al editar los valores 1–5 de Respuestas en Excel, los promedios, índices, bandas, brechas y favorables se recalculan. Los porcentajes se guardan como proporciones y se muestran en formato porcentual.

Cada fila corresponde a una evaluación individual; no se agrupan automáticamente perfiles o periodos distintos para atribuir una madurez institucional. Las bandas se asignan usando el valor sin redondear.
