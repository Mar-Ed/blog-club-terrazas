export const imdQuestionnaire = {
  title: 'Cuestionario de Índice de Madurez Digital (IMD)',
  url: 'https://forms.gle/pLufJKbrY2ZUjH9fA',
  embeddedUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScFAICzmbJP-M8rXmaqfJBqttmUvcgKWMVgFFeXajdkgKGAMg/viewform?embedded=true',
  dimensions: [
    {
      code: 'E', title: 'Estrategia y liderazgo', icon: 'fa-compass',
      measures: 'La dirección que orienta la transformación: objetivos, recursos, responsabilidad y seguimiento.',
      purpose: 'Permite identificar si digitalizar la inscripción es una decisión institucional respaldada y supervisada.',
      evidence: 'Plan aprobado por la Directiva, presupuesto, designación del dueño del proceso y actas de seguimiento.',
      items: [
        { code: 'E1', indicator: 'Objetivos de transformación digital aprobados y escritos.' },
        { code: 'E2', indicator: 'Presupuesto para tecnología y digitalización.' },
        { code: 'E3', indicator: 'Responsable formal del proceso de inscripción a talleres.' },
        { code: 'E4', indicator: 'Revisión periódica de indicadores por la Directiva.' },
      ],
    },
    {
      code: 'P', title: 'Procesos y operaciones', icon: 'fa-gears',
      measures: 'La digitalización y estandarización del recorrido de inscripción, pago y comprobante, junto con su medición.',
      purpose: 'Revela la dependencia del papel o de la memoria del personal y la capacidad de repetir y mejorar el proceso.',
      evidence: 'Procedimiento de matrícula, mapa del flujo, registros de transacciones y tiempos de ciclo.',
      items: [
        { code: 'P1', indicator: 'Inscripción y matrícula completamente en línea.' },
        { code: 'P2', indicator: 'Flujo de inscripción, pago y comprobante documentado y estandarizado.' },
        { code: 'P3', indicator: 'Proceso independiente de la memoria o pericia individual de ventanilla.' },
        { code: 'P4', indicator: 'Medición del tiempo de inscripción y uso del indicador para mejorar.' },
      ],
    },
    {
      code: 'T', title: 'Tecnología e infraestructura', icon: 'fa-server',
      measures: 'La integración de sistemas, pagos digitales, continuidad, accesos e inventario tecnológico.',
      purpose: 'Distingue disponer de computadoras de contar con una plataforma integrada y mantenible para prestar el servicio.',
      evidence: 'Integraciones de OnDepor/caja, pasarela de pago, respaldos probados, permisos e inventario de activos.',
      items: [
        { code: 'T1', indicator: 'Software administrativo integrado con caja y contabilidad.' },
        { code: 'T2', indicator: 'Pasarela de pago en línea, con tarjeta, Yape u otros medios.' },
        { code: 'T3', indicator: 'Respaldos, recuperación y control de accesos por roles.' },
        { code: 'T4', indicator: 'Inventario actualizado de equipos, red y licencias.' },
      ],
    },
    {
      code: 'C', title: 'Personas y cultura', icon: 'fa-users',
      measures: 'Las capacidades del personal, la adopción de herramientas, la carga manual y la gestión del cambio.',
      purpose: 'Identifica si la mejora cuenta con personas capacitadas y si libera tiempo para atender y supervisar el servicio.',
      evidence: 'Registros de capacitación, uso del sistema, horas de digitación y comunicaciones de soporte al cambio.',
      items: [
        { code: 'C1', indicator: 'Personal capacitado en sus herramientas digitales.' },
        { code: 'C2', indicator: 'Aceptación y promoción de sistemas frente al uso de papel.' },
        { code: 'C3', indicator: 'Menor tiempo del personal de Deportes dedicado a digitar fichas manualmente.' },
        { code: 'C4', indicator: 'Comunicación y soporte al introducir tecnología.' },
      ],
    },
    {
      code: 'A', title: 'Datos y analítica', icon: 'fa-database',
      measures: 'La centralización, actualización, calidad, responsabilidad y uso de los datos para decidir.',
      purpose: 'Permite detectar riesgos de sobrecupos, duplicados, desactualización y falta de trazabilidad entre socios, talleres y pagos.',
      evidence: 'Padrón único, registros de cupos, controles de duplicados, permisos, responsables y reportes de gestión.',
      items: [
        { code: 'A1', indicator: 'Datos de socios, talleres y pagos en una fuente centralizada.' },
        { code: 'A2', indicator: 'Cupos en tiempo real, sin sobrecupos ni duplicados.' },
        { code: 'A3', indicator: 'Responsables de datos y protección de la información personal.' },
        { code: 'A4', indicator: 'Reportes e indicadores utilizados para tomar decisiones.' },
      ],
    },
    {
      code: 'S', title: 'Experiencia y servicios', icon: 'fa-handshake',
      measures: 'El autoservicio del socio, la visibilidad de cupos, la confirmación, los comprobantes y la atención.',
      purpose: 'Relaciona la transformación interna con el valor que recibe el socio al inscribirse y resolver una consulta.',
      evidence: 'Recorrido del portal, confirmaciones, comprobantes, tickets de soporte y mediciones de satisfacción.',
      items: [
        { code: 'S1', indicator: 'Inscripción del socio sin acudir a ventanilla.' },
        { code: 'S2', indicator: 'Consulta de cupos y confirmación inmediata.' },
        { code: 'S3', indicator: 'Emisión automática de comprobantes electrónicos, sin papel ni sellos.' },
        { code: 'S4', indicator: 'Soporte ágil y medición de satisfacción del socio.' },
      ],
    },
  ],
} as const;
