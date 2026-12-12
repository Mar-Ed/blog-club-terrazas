import Image from 'next/image';

const dimensiones = [
  {
    titulo: 'Estrategia y liderazgo',
    alcance: 'Visión, objetivos, gobernanza y patrocinio directivo.',
    hoy: 'Proceso reactivo, sostenido por la pericia del personal de ventanilla.',
    meta: 'La Junta Directiva y el Comité de Deportes aprueban reglas, tarifas y cancelaciones; la Oficina de Deportes supervisa.',
    icono: 'fa-compass',
  },
  {
    titulo: 'Procesos y operaciones',
    alcance: 'Digitalización, automatización, integración y mejora.',
    hoy: 'Ficha física, cobro en caja y digitación posterior en Excel o software legacy.',
    meta: 'Flujo estandarizado de inscripción, pago y comprobante, disponible 24/7 y en menos de 2 minutos.',
    icono: 'fa-gears',
  },
  {
    titulo: 'Tecnología e infraestructura',
    alcance: 'Aplicaciones, arquitectura, interoperabilidad y ciberseguridad.',
    hoy: 'Módulo OnDepor para consultar turnos, sin inscripción ni pago en línea.',
    meta: 'Portal web y app, nube, API y pasarela de pago: Niubiz, Izipay o Culqi.',
    icono: 'fa-server',
  },
  {
    titulo: 'Personas y cultura',
    alcance: 'Competencias, colaboración, innovación y gestión del cambio.',
    hoy: 'Personal calificado pierde horas transcribiendo fichas.',
    meta: 'Deportes pasa a supervisar la calidad docente y el rendimiento, con capacitación para el personal y los socios.',
    icono: 'fa-users',
  },
  {
    titulo: 'Datos y analítica',
    alcance: 'Calidad, gobierno, disponibilidad e inteligencia de datos.',
    hoy: 'Datos fragmentados en papel y hojas locales, con riesgo de sobrecupos y duplicados.',
    meta: 'Fuente única de datos, bloqueo de vacantes en tiempo real y protección de datos según la Ley N.º 29733.',
    icono: 'fa-database',
  },
  {
    titulo: 'Experiencia y servicios',
    alcance: 'Accesibilidad, facilidad de uso y valor para los usuarios.',
    hoy: 'Colas en ventanilla, WhatsApp y llamadas saturadas en temporada de verano.',
    meta: 'Autoservicio, confirmación inmediata, cupos visibles, chatbot y soporte ágil.',
    icono: 'fa-handshake',
  },
];

const imagen = '/images/infografia-club-terrazas.webp';
const documento = '/documents/infografia-club-terrazas.pdf';
const foco = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-corporate-accent';

export default function DiagnosticoVisual() {
  return (
    <section id="diagnostico-visual" aria-labelledby="diagnostico-visual-titulo" className="space-y-8 scroll-mt-24">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="bg-corporate-blue p-6 text-white sm:p-8">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-100">Infografía del proyecto · CMMI y DMM</p>
            <h2 id="diagnostico-visual-titulo" className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              De la ficha de papel al autoservicio
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100">
              Una síntesis del diagnóstico de inscripción, matrícula y cobranza de las academias deportivas del Club Tennis Las Terrazas.
            </p>
            <ol aria-label="Ruta de madurez propuesta" className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                { nivel: 'Nivel 1', estado: 'Inicial · hoy', estilo: 'border-white/30 bg-white/10 text-white' },
                { nivel: 'Nivel 2', estado: 'Gestionado', estilo: 'border-white/30 bg-white/10 text-white' },
                { nivel: 'Nivel 3', estado: 'Definido · meta', estilo: 'border-amber-300 bg-amber-300 text-slate-900' },
              ].map((paso) => (
                <li key={paso.nivel} className={`rounded-xl border p-4 ${paso.estilo}`}>
                  <p className="text-lg font-bold">{paso.nivel}</p>
                  <p className="mt-1 text-sm">{paso.estado}</p>
                </li>
              ))}
            </ol>
            <a href="#dimensiones-digitales" className={`mt-6 inline-flex min-h-11 items-center rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}>
              Explorar las seis dimensiones
            </a>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 bg-slate-100 p-6">
            <a href={documento} target="_blank" rel="noopener noreferrer" aria-label="Abrir la infografía completa en PDF (se abre en otra pestaña)" className={`block w-40 overflow-hidden rounded-md border border-slate-300 bg-white shadow-md transition-shadow hover:shadow-lg ${foco}`}>
              <Image src={imagen} alt="Vista previa de la infografía: diagnóstico, dimensiones de madurez, evidencia y ruta de mejora." width={1500} height={3888} sizes="160px" className="h-auto w-full" />
            </a>
            <a href={documento} download className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-corporate-blue shadow-sm ring-1 ring-slate-300 transition-colors hover:bg-blue-50 ${foco}`}>
              <i className="fas fa-download" aria-hidden="true" />
              Descargar PDF
            </a>
          </div>
        </div>
      </div>

      <div id="dimensiones-digitales" className="space-y-5 scroll-mt-24">
        <div>
          <h3 className="text-2xl font-extrabold tracking-tight text-slate-900">Seis dimensiones de madurez digital</h3>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600">
            La situación actual y la propuesta de mejora, organizadas en los seis ejes del cuestionario IMD: E, P, T, C, A y S. Cada eje se evalúa mediante cuatro ítems del formulario.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {dimensiones.map((dimension) => (
            <article key={dimension.titulo} className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-corporate-light text-corporate-accent">
                  <i className={`fas ${dimension.icono} text-lg`} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h4 className="text-lg font-bold leading-snug text-slate-900">{dimension.titulo}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{dimension.alcance}</p>
                </div>
              </div>
              <dl className="space-y-4 text-base leading-relaxed">
                <div className="border-l-2 border-rose-300 pl-3">
                  <dt className="font-semibold text-rose-800">Situación actual</dt>
                  <dd className="mt-1 text-slate-700">{dimension.hoy}</dd>
                </div>
                <div className="border-l-2 border-emerald-400 pl-3">
                  <dt className="font-semibold text-emerald-800">Propuesta de mejora</dt>
                  <dd className="mt-1 text-slate-700">{dimension.meta}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <p className="text-sm leading-relaxed text-slate-600">
          Estos seis ejes organizan el cuestionario IMD del proyecto; complementan el análisis de procesos CMMI y de gestión de datos DMM. Sus puntuaciones no se convierten automáticamente en niveles de esos modelos. Las situaciones descritas aquí proceden del diagnóstico documental, no de respuestas calculadas del formulario.
        </p>
        <a href="#cuestionario-imd" className={`inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-corporate-blue transition-colors hover:bg-corporate-light ${foco}`}>
          <i className="fas fa-clipboard-list" aria-hidden="true" />
          Consultar el instrumento, su escala y sus métricas
        </a>
      </div>

      <nav aria-label="Continuar con el diagnóstico" className="grid gap-3 sm:grid-cols-3">
        {[
          { href: '#evidencia', titulo: 'La evidencia', texto: 'Ficha física N.º 8281 y cobro de S/ 1,540.', icono: 'fa-file-invoice' },
          { href: '#ec2-estrategia', titulo: 'La ruta de mejora', texto: 'Estabilizar, automatizar, definir y medir.', icono: 'fa-route' },
          { href: '#ec2-indicadores', titulo: 'Los indicadores', texto: 'Tiempo, inscripciones, cupos y conciliación.', icono: 'fa-chart-line' },
        ].map((enlace) => (
          <a key={enlace.href} href={enlace.href} className={`rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300 hover:bg-corporate-light ${foco}`}>
            <i className={`fas ${enlace.icono} mb-3 text-corporate-accent`} aria-hidden="true" />
            <span className="block text-base font-bold text-slate-900">{enlace.titulo}</span>
            <span className="mt-1 block text-sm leading-relaxed text-slate-600">{enlace.texto}</span>
          </a>
        ))}
      </nav>

      <details id="infografia-original" className="group scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <summary className={`min-h-14 cursor-pointer px-5 py-4 text-base font-semibold text-corporate-blue transition-colors hover:bg-corporate-light sm:px-6 ${foco}`}>
          Ver la infografía completa en el blog
        </summary>
        <figure className="border-t border-slate-200 bg-slate-100 p-3 sm:p-6">
          <a href={documento} target="_blank" rel="noopener noreferrer" aria-label="Abrir la infografía en PDF para ampliar (se abre en otra pestaña)" className={`mx-auto block max-w-3xl rounded-sm ${foco}`}>
            <Image src={imagen} alt="Infografía completa del diagnóstico del Club Terrazas. Las seis dimensiones se describen arriba; la evidencia, la ruta de mejora y los indicadores se desarrollan en las secciones enlazadas." width={1500} height={3888} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-sm bg-white shadow-sm" />
          </a>
          <figcaption className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">
            Club Tennis Las Terrazas · Miraflores. Proyecto CMMI y DMM, Ingeniería de Sistemas, UNTELS.
            {' '}<a href={documento} target="_blank" rel="noopener noreferrer" className={`font-semibold text-corporate-blue underline underline-offset-4 ${foco}`}>Abrir PDF para ampliar (otra pestaña)</a>.
          </figcaption>
        </figure>
      </details>
    </section>
  );
}
