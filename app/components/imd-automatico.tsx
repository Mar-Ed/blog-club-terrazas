'use client';

import { useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { imdQuestionnaire } from '../data/cuestionario-imd';
import { imdItems, imdMethodVersion, imdNumber, imdScale, imdStatements, invalidImdItems, scoreImd, type ImdAnswers, type ImdSubmission } from '../lib/imd-scoring';
import { imdHistoryServerSnapshot, imdHistorySnapshot, parseImdHistory, saveImdSubmission, subscribeImdHistory } from '../lib/imd-storage';
import { downloadImdExcel } from '../lib/imd-excel';

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-corporate-accent';
const button = `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-corporate-blue transition-colors hover:bg-corporate-light disabled:cursor-wait disabled:opacity-60 ${focus}`;
const primary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-corporate-accent px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-corporate-blue disabled:cursor-wait disabled:opacity-60 ${focus}`;
const input = `mt-2 min-h-11 w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-base text-slate-900 ${focus}`;

type ImdResult = ReturnType<typeof scoreImd>;

function Radar({ result }: { result: ImdResult }) {
  const point = (index: number, score: number) => {
    const angle = -Math.PI / 2 + index * Math.PI / 3;
    return [240 + Math.cos(angle) * 145 * score / 100, 200 + Math.sin(angle) * 145 * score / 100];
  };
  const polygon = (scores: number[]) => scores.map((score, index) => point(index, score).map(value => value.toFixed(2)).join(',')).join(' ');
  return <figure className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><figcaption className="font-bold text-slate-900">Perfil de las seis dimensiones · 0–100</figcaption><svg viewBox="0 0 480 400" className="mx-auto block h-auto w-full max-w-xl" role="img" aria-labelledby="imd-radar-title imd-radar-desc"><title id="imd-radar-title">Radar del resultado IMD frente a la meta de 4/5</title><desc id="imd-radar-desc">{result.dimensions.map(dimension => `${dimension.code}, ${dimension.title}: ${imdNumber(dimension.index)} de 100`).join('. ')}. La línea discontinua marca 75/100, equivalente a 4/5. Los valores completos están en la tabla de dimensiones.</desc>{[25, 50, 75, 100].map(level => <g key={level}><polygon points={polygon(Array(6).fill(level))} fill="none" stroke="#cbd5e1" strokeWidth="1" /><text x="247" y={200 - 145 * level / 100 - 4} fontSize="11" fill="#64748b">{level}</text></g>)}{result.dimensions.map((dimension, i) => { const outer = point(i, 100); const label = point(i, 119); return <g key={dimension.code}><line x1="240" y1="200" x2={outer[0]} y2={outer[1]} stroke="#e2e8f0" /><text x={label[0]} y={label[1] + 5} textAnchor="middle" fontSize="16" fontWeight="700" fill="#1e3a8a">{dimension.code}</text></g>; })}<polygon points={polygon(Array(6).fill(75))} fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="6 5" /><polygon points={polygon(result.dimensions.map(d => d.index))} fill="rgba(37,99,235,0.16)" stroke="#2563eb" strokeWidth="3" />{result.dimensions.map((dimension, i) => { const [x, y] = point(i, dimension.index); return <circle key={dimension.code} cx={x} cy={y} r="5" fill="#2563eb" stroke="white" strokeWidth="2"><title>{dimension.title}: {imdNumber(dimension.mean)}/5 · {imdNumber(dimension.index)}/100</title></circle>; })}<text x="247" y="215" fontSize="11" fill="#64748b">0</text></svg><div className="flex flex-wrap gap-4 text-sm text-slate-700"><span><span className="mr-2 inline-block h-1 w-6 bg-corporate-accent align-middle" />Resultado</span><span><span className="mr-2 inline-block w-6 border-t-2 border-dashed border-amber-700 align-middle" />Meta: 75/100</span></div><p className="mt-3 text-xs leading-relaxed text-slate-600">E estrategia · P procesos · T tecnología · C personas · A datos · S servicio. La meta y las bandas corresponden a la metodología del proyecto.</p></figure>;
}

function Result({ record }: { record: ImdSubmission }) {
  const result = scoreImd(record.answers);
  const priorities = [...result.dimensions].filter(d => d.gap > 0).sort((a, b) => b.gap - a.gap).slice(0, 2);
  return <div className="space-y-5">
    <div className="rounded-2xl bg-corporate-blue p-5 text-white sm:p-7"><p className="text-sm font-semibold text-blue-100">Resultado individual · {record.methodVersion}</p><div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3"><p className="text-5xl font-extrabold tracking-tight tabular-nums">{imdNumber(result.index)}<span className="ml-2 text-xl font-semibold text-blue-100">/100</span></p><span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-lg font-bold">{result.band.name}</span></div><h4 className="mt-5 font-bold">¿Qué significa?</h4><p className="mt-2 max-w-3xl text-base leading-relaxed text-blue-100">{result.band.meaning}</p><p className="mt-3 text-sm leading-relaxed text-blue-100">{result.band.recommendation}</p><p className="mt-4 break-all text-xs text-blue-200">Evaluación {record.id} · {record.createdAt.slice(0, 19).replace('T', ' ')} UTC</p></div>
    <dl className="grid gap-3 sm:grid-cols-3">{[
      ['Promedio global', `${imdNumber(result.mean)}/5`, 'Promedio de las 24 valoraciones.'],
      ['Brecha frente a 4/5', `${imdNumber(result.gap)} puntos`, `${imdNumber(result.indexGap)} puntos de índice hasta la meta de 75/100.`],
      ['Valoraciones favorables', `${imdNumber(result.favorablePercent)} %`, `${result.favorableCount} de 24 respuestas están en 4 o 5.`],
    ].map(([label, value, detail]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-5"><dt className="text-sm font-semibold text-slate-600">{label}</dt><dd className="mt-2"><span className="block text-2xl font-extrabold text-corporate-blue tabular-nums">{value}</span><span className="mt-2 block text-sm leading-relaxed text-slate-600">{detail}</span></dd></div>)}</dl>
    <Radar result={result} />
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white"><table className="w-full min-w-[850px] text-left text-sm leading-relaxed"><caption className="p-4 text-left font-bold text-slate-900">Puntaje, banda, brecha y valoraciones favorables por dimensión</caption><thead className="border-y border-slate-200 bg-slate-50"><tr>{['Dimensión', 'Promedio 1–5', 'Índice 0–100', 'Banda', 'Brecha a 4/5', 'Favorables'].map(title => <th key={title} scope="col" className="p-3">{title}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{result.dimensions.map(dimension => <tr key={dimension.code}><th scope="row" className="p-3 font-semibold text-slate-900">{dimension.code} · {dimension.title}</th><td className="p-3 tabular-nums">{imdNumber(dimension.mean)}</td><td className="p-3 font-bold tabular-nums text-corporate-blue">{imdNumber(dimension.index)}</td><td className="p-3">{dimension.band.name}</td><td className="p-3 tabular-nums">{imdNumber(dimension.gap)}{dimension.gap === 0 && <span className="mt-1 block text-xs text-emerald-800">Meta alcanzada</span>}</td><td className="p-3 tabular-nums">{imdNumber(dimension.favorablePercent)} %<span className="block text-xs text-slate-600">{dimension.favorableCount}/4 valoraciones</span></td></tr>)}</tbody></table></div>
    <div className="rounded-xl border border-blue-200 bg-corporate-light p-5 text-sm leading-relaxed text-slate-700"><h4 className="font-bold text-corporate-blue">Lectura para la mejora</h4><p className="mt-2">{priorities.length ? `Las mayores brechas de esta evaluación están en ${priorities.map(d => `${d.title} (${imdNumber(d.gap)} puntos)`).join(' y ')}. Contrasta esas valoraciones con evidencias y prioriza las acciones por impacto y riesgo.` : 'Las seis dimensiones alcanzan la meta de referencia de 4/5. Mantén la medición y el contraste con evidencia para sostener la mejora.'}</p><p className="mt-2">El índice utiliza las 24 respuestas con igual peso. La banda se determina antes del redondeo. Este resultado es una autoevaluación individual y no certifica un nivel CMMI/DMM ni representa por sí solo la madurez institucional del club.</p></div>
  </div>;
}

export default function ImdAutomatico() {
  const [answers, setAnswers] = useState<ImdAnswers>({});
  const [step, setStep] = useState(0);
  const [role, setRole] = useState('');
  const [period, setPeriod] = useState('');
  const [autoExcel, setAutoExcel] = useState(true);
  const [invalid, setInvalid] = useState<string[]>([]);
  const [record, setRecord] = useState<ImdSubmission | null>(null);
  const [working, setWorking] = useState(false);
  const [notice, setNotice] = useState('');
  const [warning, setWarning] = useState('');
  const sending = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const resultPanel = useRef<HTMLDivElement>(null);
  const snapshot = useSyncExternalStore(subscribeImdHistory, imdHistorySnapshot, imdHistoryServerSnapshot);
  const history = useMemo(() => parseImdHistory(snapshot), [snapshot]);
  const dimension = imdQuestionnaire.dimensions[step];
  const completed = imdItems.filter(item => Number.isInteger(answers[item.code]) && answers[item.code] >= 1 && answers[item.code] <= 5).length;
  const selectedDescription = (code: string) => imdScale.find(value => value.value === answers[code]);

  function moveTo(index: number) {
    setStep(index);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function nextStep() {
    const missing = invalidImdItems(answers).filter(code => dimension.items.some(item => item.code === code));
    setInvalid(missing);
    if (missing.length) { requestAnimationFrame(() => document.getElementById(`imd-${missing[0]}-1`)?.focus()); return; }
    moveTo(Math.min(5, step + 1));
  }

  async function exportRecords(records: ImdSubmission[], all = false) {
    if (working || sending.current) return;
    setWorking(true);
    setNotice('Preparando el archivo Excel…');
    try {
      await downloadImdExcel(records, all ? 'Club-Terrazas-IMD-historial.xlsx' : `Club-Terrazas-IMD-${records[0].id}.xlsx`);
      setNotice('Excel preparado. Revisa las descargas del navegador. Puedes volver a descargarlo con este botón.');
    } catch { setNotice('No se pudo generar el Excel. El resultado sigue disponible; puedes intentar la descarga otra vez.'); }
    finally { setWorking(false); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || working) return;
    if (step < 5) { nextStep(); return; }
    const missing = invalidImdItems(answers);
    if (missing.length) {
      setInvalid(missing);
      moveTo(imdQuestionnaire.dimensions.findIndex(group => group.items.some(item => item.code === missing[0])));
      requestAnimationFrame(() => document.getElementById(`imd-${missing[0]}-1`)?.focus());
      return;
    }
    sending.current = true;
    setWorking(true);
    setNotice('');
    setWarning('');
    const submission: ImdSubmission = {
      id: globalThis.crypto?.randomUUID?.() ?? `imd-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
      createdAt: new Date().toISOString(), role, period, methodVersion: imdMethodVersion,
      answers: Object.fromEntries(imdItems.map(item => [item.code, answers[item.code]])),
    };
    try {
      scoreImd(submission.answers);
      try {
        saveImdSubmission(submission);
        setNotice('Resultado calculado y guardado en el historial de este navegador.');
      } catch (error) {
        setWarning(error instanceof Error && !(error instanceof DOMException) ? error.message : 'El navegador no permitió guardar el historial local. Conserva el resultado descargando el Excel.');
      }
      setRecord(submission);
      requestAnimationFrame(() => resultPanel.current?.focus());
      if (autoExcel) {
        try {
          await downloadImdExcel([submission], `Club-Terrazas-IMD-${submission.id}.xlsx`);
          setNotice('Resultado calculado. Se preparó la descarga de Excel; revisa las descargas del navegador.');
        } catch { setNotice('Resultado calculado. La descarga de Excel no pudo completarse; usa «Descargar este resultado» para reintentar.'); }
      }
    } catch { setWarning('No se pudo completar el cálculo. Revisa que los 24 valores estén entre 1 y 5.'); }
    finally { sending.current = false; setWorking(false); }
  }

  function startAgain() {
    setAnswers({}); setRecord(null); setStep(0); setInvalid([]); setNotice(''); setWarning('');
    requestAnimationFrame(() => heading.current?.focus());
  }

  return <section id="formulario-imd" aria-labelledby="formulario-imd-titulo" className="min-w-0 scroll-mt-24 space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
    <header><p className="text-xs font-bold uppercase tracking-wider text-corporate-accent">Evaluación automática · {imdMethodVersion}</p><h3 id="formulario-imd-titulo" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">Responder y conocer mi nivel de madurez</h3><p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">Responde las 24 afirmaciones del cuestionario. Al enviar obtendrás el radar, el IMD global, su banda y significado, la brecha a la meta de 4/5 y las valoraciones favorables. Esta versión funciona en el blog y conserva los envíos en este navegador.</p></header>
    <div className="rounded-xl border border-blue-200 bg-corporate-light p-4 text-sm leading-relaxed text-slate-700"><strong className="text-corporate-blue">Guardado y Excel:</strong> cada envío se guarda en este equipo si el navegador permite almacenamiento local. El Excel es una copia descargable; el historial y los archivos no se sincronizan con Google Forms, Google Sheets ni con otros equipos. Las respuestas no se envían a un servidor del blog. Si se borran los datos del navegador, conserva los Excel descargados.</div>

    {!record ? <form onSubmit={submit} noValidate className="space-y-5" aria-label="Cuestionario automático de madurez digital">
      <div className="grid gap-4 sm:grid-cols-2"><label htmlFor="imd-rol" className="text-sm font-semibold text-slate-800">Rol de quien responde (opcional)<select id="imd-rol" value={role} onChange={event => setRole(event.target.value)} className={input}><option value="">No indicado</option>{['Directiva', 'Oficina de Deportes', 'Caja / Tesorería', 'TI', 'Socio', 'Otro'].map(value => <option key={value} value={value}>{value}</option>)}</select></label><label htmlFor="imd-periodo" className="text-sm font-semibold text-slate-800">Periodo de referencia (opcional)<input id="imd-periodo" type="month" value={period} onChange={event => setPeriod(event.target.value)} className={input} /></label></div>
      <div className="space-y-2"><div className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-slate-700"><span>Dimensión {step + 1} de 6</span><span aria-live="polite">{completed} de 24 respuestas</span></div><progress max={24} value={completed} aria-label="Preguntas respondidas" className="block h-3 w-full accent-blue-600" /></div>
      <ol aria-label="Dimensiones del cuestionario" className="grid grid-cols-2 gap-2 lg:grid-cols-3">{imdQuestionnaire.dimensions.map((group, index) => {
        const count = group.items.filter(item => !!answers[item.code]).length;
        return <li key={group.code}><button type="button" onClick={() => moveTo(index)} aria-current={step === index ? 'step' : undefined} className={`min-h-16 w-full rounded-lg border px-3 py-3 text-left text-sm transition-colors ${step === index ? 'border-blue-600 bg-corporate-light text-corporate-blue' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'} ${focus}`}><span className="font-bold">{group.code} · {group.title}</span><span className="mt-1 block text-xs">{count}/4 respondidas{count === 4 ? ' · completa' : ''}</span></button></li>;
      })}</ol>
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><h4 ref={heading} tabIndex={-1} className="scroll-mt-24 text-xl font-extrabold text-slate-900">{dimension.code} · {dimension.title}</h4><p className="mt-2 text-sm leading-relaxed text-slate-600">{dimension.measures}</p><p className="mt-2 text-xs leading-relaxed text-slate-600">Valora la situación actual del periodo elegido. Todos los ítems son obligatorios; si desconoces una práctica, solicita orientación antes de elegir un valor.</p></div>
      <details className="rounded-xl border border-slate-200 bg-white p-4"><summary className={`min-h-11 cursor-pointer font-semibold text-corporate-blue ${focus}`}>¿Qué significa cada valor de 1 a 5?</summary><ol className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">{imdScale.map(value => <li key={value.value}><strong>{value.value} · {value.title}:</strong> {value.description}</li>)}</ol><p className="mt-3 text-xs text-slate-600">Anclajes definidos por el proyecto. En C3, una valoración alta significa menos tiempo de digitación manual.</p></details>
      {dimension.items.map(item => {
        const description = selectedDescription(item.code);
        const isInvalid = invalid.includes(item.code);
        return <fieldset key={item.code} aria-describedby={`imd-help-${item.code}${isInvalid ? ` imd-error-${item.code}` : ''}`} className={`min-w-0 rounded-xl border bg-white p-4 sm:p-5 ${isInvalid ? 'border-red-500' : 'border-slate-200'}`}><legend className="max-w-full px-2 text-base font-bold leading-relaxed text-slate-900">{item.code}. {imdStatements[item.code]}<span className="ml-1 text-red-700" aria-label="obligatorio">*</span></legend><div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">{imdScale.map(value => <label key={value.value} htmlFor={`imd-${item.code}-${value.value}`} title={value.description} className={`flex min-h-20 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border p-2 text-center text-sm ${answers[item.code] === value.value ? 'border-blue-600 bg-corporate-light text-corporate-blue' : 'border-slate-300 text-slate-700 hover:bg-slate-50'} focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-corporate-accent`}><span className="flex items-center gap-2"><input id={`imd-${item.code}-${value.value}`} type="radio" name={`imd-${item.code}`} value={value.value} checked={answers[item.code] === value.value} onChange={() => { setAnswers(current => ({ ...current, [item.code]: value.value })); setInvalid(current => current.filter(code => code !== item.code)); }} required className="h-4 w-4 accent-blue-600" /><span className="text-lg font-extrabold">{value.value}</span></span><span className="text-xs font-semibold">{value.title}</span></label>)}</div><p id={`imd-help-${item.code}`} className="mt-3 text-sm leading-relaxed text-slate-600">{description ? `${description.value} · ${description.title}: ${description.description}` : 'Selecciona el valor que describe mejor la práctica actual.'}</p>{isInvalid && <p id={`imd-error-${item.code}`} role="alert" className="mt-2 text-sm font-semibold text-red-700">Selecciona una respuesta de 1 a 5.</p>}</fieldset>;
      })}
      <label className="flex min-h-11 items-start gap-3 text-sm leading-relaxed text-slate-700"><input type="checkbox" checked={autoExcel} onChange={event => setAutoExcel(event.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-blue-600" /><span>Preparar y descargar mi resultado en Excel al enviar. También podré descargarlo después.</span></label>
      <div className="flex flex-wrap items-center justify-between gap-3"><button type="button" onClick={() => moveTo(Math.max(0, step - 1))} disabled={step === 0 || working} className={button}>Anterior</button>{step < 5 ? <button type="button" onClick={nextStep} className={primary}>Siguiente dimensión<i className="fas fa-arrow-right" aria-hidden="true" /></button> : <button type="submit" disabled={working} className={primary}>{working ? 'Calculando…' : 'Enviar y ver mi resultado'}<i className="fas fa-chart-pie" aria-hidden="true" /></button>}</div>
    </form> : <div ref={resultPanel} tabIndex={-1} className="scroll-mt-24 space-y-5"><Result record={record} /><div className="flex flex-wrap gap-3"><button type="button" disabled={working} onClick={() => exportRecords([record])} className={primary}><i className="fas fa-file-excel" aria-hidden="true" />{working ? 'Preparando Excel…' : 'Descargar este resultado (.xlsx)'}</button><button type="button" disabled={working} onClick={startAgain} className={button}>Nueva evaluación</button></div></div>}

    {notice && <p role="status" className="rounded-lg border border-blue-200 bg-white p-4 text-sm leading-relaxed text-slate-700">{notice}</p>}
    {warning && <p role="alert" className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-slate-800">{warning}</p>}
    <details className="overflow-hidden rounded-xl border border-slate-200 bg-white"><summary className={`min-h-14 cursor-pointer px-4 py-4 font-bold text-corporate-blue ${focus}`}>Historial de este navegador · {history.records.length} evaluaciones</summary><div className="space-y-4 border-t border-slate-200 p-4 sm:p-5"><p className="text-sm leading-relaxed text-slate-600">Los registros pertenecen a este navegador y dispositivo. Puedes consultar un resultado o descargar todas las evaluaciones guardadas en un Excel con cinco hojas: Resumen, Respuestas, Dimensiones, Escala y Diccionario. Las fórmulas permiten recalcular al editar los valores 1–5 en Excel.</p>{history.unreadable && <p role="alert" className="text-sm text-amber-800">El historial existente no se puede leer y se conserva sin sobrescribirlo. Descarga los resultados nuevos en Excel.</p>}{history.records.length ? <><button type="button" onClick={() => exportRecords(history.records, true)} disabled={working} className={button}><i className="fas fa-file-excel" aria-hidden="true" />Descargar historial completo (.xlsx)</button><div className="overflow-x-auto rounded-lg border border-slate-200"><table className="w-full min-w-[650px] text-left text-sm"><caption className="sr-only">Evaluaciones individuales guardadas en este navegador</caption><thead className="bg-slate-50"><tr><th scope="col" className="p-3">Fecha UTC / rol</th><th scope="col" className="p-3">Periodo</th><th scope="col" className="p-3">IMD</th><th scope="col" className="p-3">Banda</th><th scope="col" className="p-3">Resultado</th></tr></thead><tbody className="divide-y divide-slate-100">{[...history.records].reverse().map(item => {
        const score = scoreImd(item.answers);
        return <tr key={item.id}><th scope="row" className="p-3 font-normal"><span className="block font-semibold">{item.createdAt.slice(0, 19).replace('T', ' ')}</span><span className="mt-1 block text-slate-600">{item.role || 'Rol no indicado'}</span></th><td className="p-3">{item.period || 'No indicado'}</td><td className="p-3 font-semibold tabular-nums">{imdNumber(score.index)}/100</td><td className="p-3">{score.band.name}</td><td className="p-3"><button type="button" disabled={working} onClick={() => { setRecord(item); setWarning(''); setNotice('Mostrando una evaluación guardada en este navegador.'); requestAnimationFrame(() => resultPanel.current?.focus()); }} className={button} aria-label={`Ver resultado del ${item.createdAt.slice(0, 10)}: ${score.band.name}`}>Ver</button></td></tr>;
      })}</tbody></table></div></> : <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">Todavía no hay evaluaciones guardadas en este navegador.</p>}</div></details>
  </section>;
}
