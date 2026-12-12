import { imdQuestionnaire } from '../data/cuestionario-imd';

export const imdMethodVersion = 'IMD-CT-1.0';
export const imdScale = [
  { value: 1, title: 'Ausente', description: 'La práctica no existe o depende totalmente de acciones manuales e individuales.' },
  { value: 2, title: 'Parcial', description: 'Hay iniciativas aisladas; su aplicación es irregular y con poca formalización.' },
  { value: 3, title: 'Establecida', description: 'La práctica está definida y se aplica de forma habitual, con evidencia identificable.' },
  { value: 4, title: 'Integrada', description: 'Se aplica de forma consistente entre las áreas involucradas, con responsables y seguimiento.' },
  { value: 5, title: 'Medida y mejorada', description: 'La práctica se mide, se revisa y mejora sistemáticamente con evidencia de resultados.' },
] as const;

export const imdBands = [
  { minimum: 0, maximum: 20, name: 'Incipiente', meaning: 'Predominan prácticas ausentes o aisladas y una alta dependencia del trabajo manual.', recommendation: 'Definir responsables, documentar el proceso y ordenar el registro antes de automatizar.' },
  { minimum: 20, maximum: 40, name: 'Básico', meaning: 'Existen iniciativas digitales parciales, con aplicación irregular y poca integración.', recommendation: 'Estandarizar las prácticas existentes, capacitar y centralizar la información.' },
  { minimum: 40, maximum: 60, name: 'En desarrollo', meaning: 'Varias prácticas están establecidas; persisten brechas de integración y consistencia.', recommendation: 'Conectar sistemas y áreas, verificar la calidad de los datos y medir el desempeño.' },
  { minimum: 60, maximum: 80, name: 'Integrado', meaning: 'La mayoría de prácticas se aplica de manera coordinada, con responsables y seguimiento.', recommendation: 'Cerrar las brechas restantes frente a la meta y usar indicadores para mejorar.' },
  { minimum: 80, maximum: 100, name: 'Optimizado', meaning: 'Las valoraciones reflejan prácticas ampliamente desarrolladas, medidas y mejoradas.', recommendation: 'Sostener la mejora continua y contrastar las valoraciones con resultados y evidencias.' },
] as const;

export type ImdAnswers = Record<string, number>;
export type ImdSubmission = {
  id: string;
  createdAt: string;
  role: string;
  period: string;
  methodVersion: string;
  answers: ImdAnswers;
};

export const imdItems = imdQuestionnaire.dimensions.flatMap(dimension => dimension.items.map(item => ({ ...item, dimensionCode: dimension.code, dimensionTitle: dimension.title })));

export function invalidImdItems(answers: ImdAnswers) {
  return imdItems.filter(item => !Number.isInteger(answers[item.code]) || answers[item.code] < 1 || answers[item.code] > 5).map(item => item.code);
}

export function imdBand(score: number) {
  if (!Number.isFinite(score) || score < 0 || score > 100) throw new RangeError('El índice debe estar entre 0 y 100.');
  // Use unrounded scores: a value below 20/40/60/80 stays in the lower band.
  return imdBands.find((band, i) => score < band.maximum || i === imdBands.length - 1)!;
}

export function scoreImd(answers: ImdAnswers) {
  if (invalidImdItems(answers).length) throw new RangeError('Complete los 24 ítems con valores enteros de 1 a 5.');
  const dimensions = imdQuestionnaire.dimensions.map(dimension => {
    const values = dimension.items.map(item => answers[item.code]);
    const total = values.reduce((sum, value) => sum + value, 0);
    const mean = total / 4;
    const index = (mean - 1) * 25;
    const favorableCount = values.filter(value => value >= 4).length;
    return { code: dimension.code, title: dimension.title, total, mean, index, band: imdBand(index), gap: Math.max(0, 4 - mean), indexGap: Math.max(0, 75 - index), favorableCount, favorablePercent: favorableCount / 4 * 100 };
  });
  const total = dimensions.reduce((sum, dimension) => sum + dimension.total, 0);
  const mean = total / 24;
  const index = (total - 24) / 96 * 100;
  const favorableCount = dimensions.reduce((sum, dimension) => sum + dimension.favorableCount, 0);
  return { dimensions, total, mean, index, band: imdBand(index), gap: Math.max(0, 4 - mean), indexGap: Math.max(0, 75 - index), favorableCount, favorablePercent: favorableCount / 24 * 100 };
}

export function isImdSubmission(value: unknown): value is ImdSubmission {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  if (typeof item.id !== 'string' || !item.id || item.id.length > 100 || typeof item.createdAt !== 'string' || !Number.isFinite(Date.parse(item.createdAt))) return false;
  if (typeof item.role !== 'string' || item.role.length > 80 || typeof item.period !== 'string' || item.period.length > 40 || item.methodVersion !== imdMethodVersion) return false;
  if (!item.answers || typeof item.answers !== 'object' || Array.isArray(item.answers)) return false;
  return Object.keys(item.answers).length === imdItems.length && invalidImdItems(item.answers as ImdAnswers).length === 0;
}

export const imdStatements: Record<string, string> = {
  E1: 'La Junta Directiva tiene objetivos de transformación digital aprobados y por escrito.',
  E2: 'Existe un presupuesto asignado a tecnología y digitalización.',
  E3: 'Hay un responsable formal, dueño del proceso de la inscripción a talleres.',
  E4: 'La Directiva revisa periódicamente indicadores del avance digital.',
  P1: 'La inscripción y matrícula se pueden hacer completamente en línea.',
  P2: 'El flujo de inscripción, pago y comprobante está documentado y estandarizado.',
  P3: 'El proceso no depende de la memoria o pericia del personal de ventanilla.',
  P4: 'Se mide el tiempo de ciclo de la inscripción y se usa para mejorar.',
  T1: 'El software administrativo está integrado con caja y contabilidad.',
  T2: 'Existe pasarela de pago en línea: tarjeta, Yape u otros.',
  T3: 'Hay respaldos, plan de recuperación y control de accesos por roles.',
  T4: 'Existe un inventario actualizado de equipos, red y licencias.',
  C1: 'El personal ha sido capacitado en las herramientas digitales que usa.',
  C2: 'El personal acepta y promueve el uso de sistemas en lugar del papel.',
  C3: 'El personal de Deportes dedica poco tiempo a digitar fichas manualmente.',
  C4: 'Se gestiona el cambio con comunicación y soporte cuando se introduce tecnología.',
  A1: 'Los datos de socios, talleres y pagos están en una única fuente centralizada.',
  A2: 'Los cupos se actualizan en tiempo real y no hay sobrecupos ni duplicados.',
  A3: 'Hay responsables de datos y se protegen los datos personales.',
  A4: 'Se generan reportes e indicadores para tomar decisiones.',
  S1: 'El socio puede inscribirse sin acudir a ventanilla.',
  S2: 'El socio ve los cupos disponibles y recibe confirmación inmediata.',
  S3: 'Se emiten comprobantes electrónicos automáticamente sin papel ni sellos.',
  S4: 'Existe soporte ágil y se mide la satisfacción del socio.',
};

// Formatting is deterministic in browser/server and never changes the band calculation.
export const imdNumber = (value: number) => value.toFixed(2).replace('.', ',');
