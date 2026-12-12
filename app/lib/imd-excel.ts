import type { CellValue, Worksheet } from 'exceljs';
import { imdBands, imdItems, imdScale, imdStatements, isImdSubmission, scoreImd, type ImdSubmission } from './imd-scoring';
import { imdQuestionnaire } from '../data/cuestionario-imd';

function columnName(number: number): string {
  let label = '';
  while (number > 0) { number--; label = String.fromCharCode(65 + number % 26) + label; number = Math.floor(number / 26); }
  return label;
}

function table(sheet: Worksheet, headers: string[], widths: number[]) {
  sheet.columns = headers.map((header, index) => ({ header, key: `c${index}`, width: widths[index] ?? 19 }));
  sheet.views = [{ state: 'frozen', ySplit: 1, xSplit: 1 }];
  sheet.autoFilter = `A1:${columnName(headers.length)}1`;
  sheet.getRow(1).height = 34;
  sheet.getRow(1).eachCell(cell => {
    cell.font = { name: 'Calibri', bold: true, color: { argb: 'FFFFFFFF' }, size: 11 };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A8A' } };
    cell.alignment = { vertical: 'middle', wrapText: true };
  });
}

function body(sheet: Worksheet) {
  sheet.eachRow((row, index) => {
    if (index === 1) return;
    row.height = 48;
    row.eachCell(cell => {
      cell.font = { name: 'Calibri', size: 11 };
      cell.alignment = { vertical: 'middle', wrapText: true };
      if (index % 2 === 0) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
    });
  });
}

export async function downloadImdExcel(records: ImdSubmission[], filename = 'Club-Terrazas-IMD.xlsx') {
  if (!records.length || !records.every(isImdSubmission)) throw new Error('No hay evaluaciones válidas para exportar.');
  // Loaded only when exporting: the survey and SSR do not load the workbook bundle.
  const { Workbook } = await import('exceljs');
  const workbook = new Workbook();
  workbook.creator = 'Club Terrazas · Proyecto IMD';
  workbook.subject = 'Cuestionario de madurez digital: respuestas, dimensiones y metodología';
  workbook.created = new Date();
  workbook.calcProperties.fullCalcOnLoad = true;
  const summary = workbook.addWorksheet('Resumen');
  const responses = workbook.addWorksheet('Respuestas');
  const dimensions = workbook.addWorksheet('Dimensiones');
  const scale = workbook.addWorksheet('Escala');
  const dictionary = workbook.addWorksheet('Diccionario');

  table(summary, ['Evaluación', 'Fecha UTC', 'Rol', 'Periodo', 'IMD 0–100', 'Banda', 'Significado de la banda', 'Promedio 1–5', 'Brecha a 4/5', 'Valoraciones favorables', 'Versión'], [40, 26, 24, 16, 18, 22, 76, 19, 19, 24, 18]);
  table(responses, ['Evaluación', 'Fecha UTC', 'Rol', 'Periodo', 'Versión', ...imdItems.map(item => item.code), 'Promedio global 1–5', 'IMD 0–100', 'Banda', 'Brecha a 4/5', 'Favorables', 'Brecha a 75/100'], [40, 26, 24, 16, 18, ...imdItems.map(() => 10), 21, 18, 22, 19, 18, 21]);
  table(dimensions, ['Evaluación', 'Fecha UTC', 'Código', 'Dimensión', 'Promedio 1–5', 'Índice 0–100', 'Banda', 'Brecha a 4/5', 'Favorables', 'Cantidad de favorables', 'Brecha a 75/100'], [40, 26, 12, 32, 20, 20, 22, 19, 19, 23, 21]);
  table(dictionary, ['Dimensión', 'Código', 'Afirmación', 'Indicador resumido', 'Escala'], [32, 12, 100, 90, 52]);

  // Fixed lookup ranges in this sheet also drive the recalculating band formulas.
  scale.addRow(['Valor 1–5', 'Anclaje del proyecto', 'Significado']);
  imdScale.forEach(item => scale.addRow([item.value, item.title, item.description]));
  scale.addRow([]);
  scale.addRow(['Bandas del proyecto: mínimo incluido; máximo excluido, salvo 100.']);
  scale.addRow(['Desde', 'Hasta', 'Banda', 'Significado']);
  imdBands.forEach(band => scale.addRow([band.minimum, band.maximum, band.name, band.meaning]));
  scale.addRow([]);
  const notes: CellValue[][] = [
    ['Metodología', 'Índice = (promedio − 1) × 25; seis dimensiones con igual peso, cuatro ítems por dimensión.'],
    ['Meta', '4/5, equivalente a 75/100. Brecha = máximo(0; meta − resultado).'],
    ['Favorables', 'Respuestas 4 o 5 / total de ítems. Las celdas de porcentaje guardan una proporción entre 0 y 1.'],
    ['Lectura', 'Las bandas y anclajes son del proyecto. No certifican un nivel CMMI/DMM ni representan una evaluación institucional formal.'],
    ['Recalcular', 'Puede editar las respuestas 1–5 de la hoja Respuestas. Los promedios, bandas, brechas y favorables se recalculan con fórmulas.'],
    ['Base', 'Cada fila es una evaluación individual completa de 24 ítems. No se mezclan perfiles o periodos para estimar un resultado institucional.'],
    ['Origen', 'Respuestas introducidas en el blog; no son envíos al formulario de Google ni una sincronización con Google Sheets.'],
    ['Conservación', 'Historial del navegador de origen y copia descargable. El archivo exportado no se actualiza después de nuevos envíos; se genera una nueva copia.'],
    ['Formulario de referencia', { text: 'Cuestionario original IMD', hyperlink: imdQuestionnaire.url }],
  ];
  notes.forEach(row => scale.addRow(row));
  scale.columns = [{ width: 27 }, { width: 70 }, { width: 82 }, { width: 90 }];
  scale.views = [{ state: 'frozen', ySplit: 1 }];
  for (const rowIndex of [1, 9]) {
    scale.getRow(rowIndex).font = { bold: true, color: { argb: 'FFFFFFFF' } };
    scale.getRow(rowIndex).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A8A' } };
  }
  scale.eachRow(row => { row.height = 46; row.alignment = { wrapText: true, vertical: 'middle' }; });

  records.forEach((record, index) => {
    const result = scoreImd(record.answers);
    const row = index + 2;
    responses.addRow([record.id, record.createdAt, record.role || 'No indicado', record.period || 'No indicado', record.methodVersion, ...imdItems.map(item => record.answers[item.code])]);
    const range = `F${row}:AC${row}`;
    const setResponse = (column: number, formula: string, cached: number | string, percent = false) => {
      const cell = responses.getCell(row, column);
      cell.value = { formula, result: cached };
      if (typeof cached === 'number') cell.numFmt = percent ? '0.00%' : '0.00';
    };
    setResponse(30, `IFERROR(IF(AND(COUNT(${range})=24,MIN(${range})>=1,MAX(${range})<=5,SUMPRODUCT(MOD(${range},1))=0),AVERAGE(${range}),""),"")`, result.mean);
    setResponse(31, `IF(AD${row}="","",(AD${row}-1)*25)`, result.index);
    setResponse(32, `IF(AE${row}="","",VLOOKUP(AE${row},Escala!$A$10:$D$14,3,TRUE))`, result.band.name);
    setResponse(33, `IF(AD${row}="","",MAX(0,4-AD${row}))`, result.gap);
    setResponse(34, `IF(AD${row}="","",COUNTIF(${range},">=4")/24)`, result.favorablePercent / 100, true);
    setResponse(35, `IF(AE${row}="","",MAX(0,75-AE${row}))`, result.indexGap);
    for (let col = 6; col <= 29; col++) responses.getCell(row, col).dataValidation = { type: 'whole', operator: 'between', allowBlank: false, formulae: [1, 5], showErrorMessage: true, errorTitle: 'Valor fuera de escala', error: 'Use un número entero de 1 a 5.', showInputMessage: true, promptTitle: 'Escala IMD', prompt: '1 Ausente · 2 Parcial · 3 Establecida · 4 Integrada · 5 Medida y mejorada.' };

    summary.addRow([record.id, record.createdAt, record.role || 'No indicado', record.period || 'No indicado']);
    summary.getCell(row, 5).value = { formula: `Respuestas!AE${row}`, result: result.index };
    summary.getCell(row, 6).value = { formula: `Respuestas!AF${row}`, result: result.band.name };
    summary.getCell(row, 7).value = { formula: `IF(E${row}="","",VLOOKUP(E${row},Escala!$A$10:$D$14,4,TRUE))`, result: result.band.meaning };
    summary.getCell(row, 8).value = { formula: `Respuestas!AD${row}`, result: result.mean };
    summary.getCell(row, 9).value = { formula: `Respuestas!AG${row}`, result: result.gap };
    summary.getCell(row, 10).value = { formula: `Respuestas!AH${row}`, result: result.favorablePercent / 100 };
    summary.getCell(row, 11).value = record.methodVersion;
    for (const col of [5, 8, 9]) summary.getCell(row, col).numFmt = '0.00';
    summary.getCell(row, 10).numFmt = '0.00%';

    result.dimensions.forEach((dimension, dimensionIndex) => {
      const dimensionRow = dimensions.rowCount + 1;
      const from = columnName(6 + dimensionIndex * 4);
      const to = columnName(9 + dimensionIndex * 4);
      const input = `Respuestas!${from}${row}:${to}${row}`;
      dimensions.addRow([record.id, record.createdAt, dimension.code, dimension.title]);
      dimensions.getCell(dimensionRow, 5).value = { formula: `IF(Respuestas!AD${row}="","",AVERAGE(${input}))`, result: dimension.mean };
      dimensions.getCell(dimensionRow, 6).value = { formula: `IF(E${dimensionRow}="","",(E${dimensionRow}-1)*25)`, result: dimension.index };
      dimensions.getCell(dimensionRow, 7).value = { formula: `IF(F${dimensionRow}="","",VLOOKUP(F${dimensionRow},Escala!$A$10:$D$14,3,TRUE))`, result: dimension.band.name };
      dimensions.getCell(dimensionRow, 8).value = { formula: `IF(E${dimensionRow}="","",MAX(0,4-E${dimensionRow}))`, result: dimension.gap };
      dimensions.getCell(dimensionRow, 9).value = { formula: `IF(E${dimensionRow}="","",COUNTIF(${input},">=4")/4)`, result: dimension.favorablePercent / 100 };
      dimensions.getCell(dimensionRow, 10).value = { formula: `IF(E${dimensionRow}="","",COUNTIF(${input},">=4"))`, result: dimension.favorableCount };
      dimensions.getCell(dimensionRow, 11).value = { formula: `IF(F${dimensionRow}="","",MAX(0,75-F${dimensionRow}))`, result: dimension.indexGap };
      for (const col of [5, 6, 8, 11]) dimensions.getCell(dimensionRow, col).numFmt = '0.00';
      dimensions.getCell(dimensionRow, 9).numFmt = '0.00%';
    });
  });
  imdItems.forEach(item => dictionary.addRow([item.dimensionTitle, item.code, imdStatements[item.code], item.indicator, '1 Ausente · 2 Parcial · 3 Establecida · 4 Integrada · 5 Medida y mejorada']));
  [summary, responses, dimensions, dictionary].forEach(body);

  const bytes = new Uint8Array(await workbook.xlsx.writeBuffer());
  const payload = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(payload).set(bytes);
  const url = URL.createObjectURL(new Blob([payload], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.replace(/[^\w.-]/g, '_');
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
