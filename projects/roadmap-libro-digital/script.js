const stages = [
  {
    n: '00', category: 'estrategia', title: 'Descubrimiento',
    summary: 'Determinar si realmente existe un libro y qué debería lograr.',
    tasks: ['Entrevistar al autor', 'Definir objetivo del libro', 'Identificar lector ideal'],
    decisions: ['Libro comercial, gratuito o mixto', 'Alcance inicial', 'Nivel de acompañamiento'],
    deliverables: ['Documento de visión', 'Perfil del lector', 'Promesa central del libro']
  },
  {
    n: '01', category: 'estrategia', title: 'Investigación',
    summary: 'Analizar libros similares, preguntas frecuentes, mercado y oportunidad.',
    tasks: ['Revisar competencia', 'Detectar vacíos de contenido', 'Reunir referencias'],
    decisions: ['Diferencial del libro', 'Profundidad del contenido', 'Fuentes permitidas'],
    deliverables: ['Mapa de referencias', 'Análisis de oportunidad', 'Lista de temas clave']
  },
  {
    n: '02', category: 'estrategia', title: 'Definición editorial',
    summary: 'Fijar título tentativo, subtítulo, tono, extensión y categoría.',
    tasks: ['Proponer títulos', 'Definir tono', 'Estimar longitud'],
    decisions: ['Formal o conversacional', 'Categoría principal', 'Promesa de venta'],
    deliverables: ['Ficha editorial', 'Título tentativo', 'Subtítulo tentativo']
  },
  {
    n: '03', category: 'estrategia', title: 'Arquitectura del libro',
    summary: 'Diseñar índice, capítulos, subtemas, ejemplos y anexos.',
    tasks: ['Crear índice', 'Ordenar capítulos', 'Definir objetivo por capítulo'],
    decisions: ['Capítulos obligatorios', 'Anexos', 'Material complementario'],
    deliverables: ['Índice expandido', 'Mapa narrativo', 'Plan capítulo por capítulo']
  },
  {
    n: '04', category: 'estrategia', title: 'Sistema documental',
    summary: 'Organizar carpetas, versiones, fuentes, imágenes y control de cambios.',
    tasks: ['Crear estructura de carpetas', 'Registrar referencias', 'Definir nomenclatura'],
    decisions: ['Herramienta de escritura', 'Formato maestro', 'Sistema de backups'],
    deliverables: ['Carpeta del proyecto', 'Registro de fuentes', 'Control de versiones']
  },
  {
    n: '05', category: 'escritura', title: 'Primer borrador',
    summary: 'Escribir hasta terminar, sin buscar perfección en esta etapa.',
    tasks: ['Redactar capítulos', 'Completar introducción provisoria', 'Registrar dudas'],
    decisions: ['Ritmo de escritura', 'Fecha de cierre del borrador', 'Criterio de avance'],
    deliverables: ['Manuscrito inicial', 'Lista de partes débiles', 'Notas para edición']
  },
  {
    n: '06', category: 'escritura', title: 'Segunda versión',
    summary: 'Mejorar orden, coherencia, fluidez, ejemplos y transiciones.',
    tasks: ['Reordenar secciones', 'Eliminar repeticiones', 'Mejorar transiciones'],
    decisions: ['Qué queda fuera', 'Qué necesita ampliarse', 'Qué se simplifica'],
    deliverables: ['Manuscrito reestructurado', 'Capítulos consistentes', 'Versión de revisión']
  },
  {
    n: '07', category: 'escritura', title: 'Revisión técnica',
    summary: 'Verificar datos, fechas, citas, enlaces, permisos y afirmaciones.',
    tasks: ['Validar información', 'Revisar enlaces', 'Comprobar citas'],
    decisions: ['Fuentes confiables', 'Nivel de evidencia', 'Qué afirmar y qué no'],
    deliverables: ['Lista de verificaciones', 'Bibliografía preliminar', 'Correcciones técnicas']
  },
  {
    n: '08', category: 'escritura', title: 'Corrección de estilo',
    summary: 'Pulir gramática, puntuación, claridad, ritmo y consistencia de voz.',
    tasks: ['Corregir ortografía', 'Eliminar muletillas', 'Unificar terminología'],
    decisions: ['Voz final del autor', 'Normas de estilo', 'Tratamiento al lector'],
    deliverables: ['Manuscrito corregido', 'Guía de estilo breve', 'Texto listo para beta readers']
  },
  {
    n: '09', category: 'escritura', title: 'Beta readers',
    summary: 'Enviar el libro a lectores de prueba y recoger feedback estructurado.',
    tasks: ['Seleccionar lectores', 'Preparar formulario', 'Recoger comentarios'],
    decisions: ['Qué feedback aplicar', 'Qué feedback descartar', 'Si falta claridad'],
    deliverables: ['Informe de feedback', 'Lista de mejoras', 'Versión ajustada']
  },
  {
    n: '10', category: 'escritura', title: 'Versión final del contenido',
    summary: 'Congelar el manuscrito antes de entrar en diseño y maquetación.',
    tasks: ['Aplicar últimos ajustes', 'Cerrar anexos', 'Revisar índice'],
    decisions: ['No agregar más capítulos', 'Fecha de congelamiento', 'Versión final'],
    deliverables: ['Manuscrito final', 'Índice definitivo', 'Contenido aprobado']
  },
  {
    n: '11', category: 'produccion', title: 'Diseño editorial',
    summary: 'Definir tipografías, márgenes, títulos, índice, notas e imágenes.',
    tasks: ['Diseñar páginas', 'Aplicar estilos', 'Preparar índice navegable'],
    decisions: ['Formato eBook', 'Formato PDF', 'Estilo visual'],
    deliverables: ['Maqueta editorial', 'Plantilla del libro', 'Archivo maquetado']
  },
  {
    n: '12', category: 'produccion', title: 'Portada',
    summary: 'Crear una portada legible en miniatura y coherente con la categoría.',
    tasks: ['Diseñar portada', 'Probar miniatura', 'Preparar versiones'],
    decisions: ['Imagen principal', 'Tipografía', 'Colores'],
    deliverables: ['Portada eBook', 'Portada PDF', 'Portada impresa si aplica']
  },
  {
    n: '13', category: 'produccion', title: 'Conversión de archivos',
    summary: 'Generar EPUB, PDF y archivos compatibles con las plataformas elegidas.',
    tasks: ['Exportar EPUB', 'Exportar PDF', 'Revisar enlaces'],
    decisions: ['Formatos finales', 'Calidad de imágenes', 'Compatibilidad'],
    deliverables: ['EPUB final', 'PDF final', 'Archivo fuente editable']
  },
  {
    n: '14', category: 'produccion', title: 'Aspectos legales',
    summary: 'Definir copyright, licencias, permisos de imágenes, citas y uso de fuentes.',
    tasks: ['Revisar derechos', 'Documentar licencias', 'Preparar aviso legal'],
    decisions: ['Registro de obra', 'Licencia de distribución', 'Uso de material externo'],
    deliverables: ['Checklist legal', 'Página de copyright', 'Registro de permisos']
  },
  {
    n: '15', category: 'publicacion', title: 'ISBN',
    summary: 'Decidir si se usará ISBN propio, gratuito de plataforma o ninguno para eBook.',
    tasks: ['Ver requisitos por país', 'Consultar plataforma', 'Registrar edición'],
    decisions: ['ISBN propio o de plataforma', 'Edición digital', 'Edición impresa'],
    deliverables: ['Decisión de ISBN', 'Datos bibliográficos', 'Identificador registrado si aplica']
  },
  {
    n: '16', category: 'publicacion', title: 'Cuenta bancaria e IBAN',
    summary: 'Configurar el método de cobro para recibir regalías de la plataforma.',
    tasks: ['Revisar cuenta bancaria', 'Cargar IBAN o datos bancarios', 'Validar moneda'],
    decisions: ['Cuenta receptora', 'Moneda de pago', 'Titularidad'],
    deliverables: ['Método de pago configurado', 'Datos bancarios validados', 'Cuenta lista para cobrar']
  },
  {
    n: '17', category: 'publicacion', title: 'Datos fiscales',
    summary: 'Completar residencia fiscal, identificación tributaria y formularios requeridos.',
    tasks: ['Cargar datos fiscales', 'Completar formularios', 'Revisar retenciones'],
    decisions: ['País fiscal', 'Tipo de contribuyente', 'Información requerida'],
    deliverables: ['Perfil fiscal completo', 'Formulario aceptado', 'Retenciones conocidas']
  },
  {
    n: '18', category: 'publicacion', title: 'Publicación',
    summary: 'Subir archivos, portada, descripción, precio, categorías y palabras clave.',
    tasks: ['Crear ficha del libro', 'Subir archivos', 'Configurar precio'],
    decisions: ['Plataforma principal', 'Precio', 'Territorios de venta'],
    deliverables: ['Libro publicado', 'Página de venta', 'Configuración inicial']
  },
  {
    n: '19', category: 'publicacion', title: 'Página del libro',
    summary: 'Optimizar descripción, biografía, palabras clave, categorías y argumentos de venta.',
    tasks: ['Escribir descripción', 'Optimizar bio', 'Elegir keywords'],
    decisions: ['Mensaje comercial', 'Prueba social', 'Llamada a la acción'],
    deliverables: ['Descripción final', 'Metadatos optimizados', 'Página más convincente']
  },
  {
    n: '20', category: 'publicacion', title: 'Lanzamiento',
    summary: 'Preparar landing, redes sociales, newsletter, LinkedIn, YouTube o blog.',
    tasks: ['Crear calendario', 'Preparar piezas', 'Coordinar publicación'],
    decisions: ['Canales', 'Fecha de lanzamiento', 'Oferta inicial'],
    deliverables: ['Plan de lanzamiento', 'Material promocional', 'Calendario de difusión']
  },
  {
    n: '21', category: 'publicacion', title: 'Marketing continuo',
    summary: 'Mantener visibilidad con reseñas, entrevistas, videos, artículos y contenido derivado.',
    tasks: ['Pedir reseñas', 'Crear contenido', 'Buscar entrevistas'],
    decisions: ['Frecuencia', 'Canales prioritarios', 'Presupuesto'],
    deliverables: ['Plan mensual', 'Contenido reutilizable', 'Estrategia de visibilidad']
  },
  {
    n: '22', category: 'publicacion', title: 'Métricas y mantenimiento',
    summary: 'Analizar ventas, reseñas, ranking, comentarios y futuras actualizaciones.',
    tasks: ['Revisar métricas', 'Corregir errores', 'Planear nueva edición'],
    decisions: ['Actualizar o no', 'Cambiar precio', 'Mejorar descripción'],
    deliverables: ['Reporte de resultados', 'Lista de mejoras', 'Plan de segunda edición']
  }
];

const checklist = [
  'Definir objetivo del libro',
  'Identificar lector ideal',
  'Elegir objetivo comercial o gratuito',
  'Investigar libros similares',
  'Definir título y subtítulo tentativos',
  'Crear índice expandido',
  'Organizar carpeta del proyecto',
  'Escribir primer borrador completo',
  'Realizar segunda versión',
  'Verificar datos, citas y enlaces',
  'Corregir estilo y ortografía',
  'Enviar a beta readers',
  'Cerrar versión final del manuscrito',
  'Diseñar portada',
  'Maquetar el libro',
  'Exportar EPUB y PDF',
  'Revisar derechos, licencias y copyright',
  'Resolver ISBN si corresponde',
  'Configurar cuenta bancaria o IBAN',
  'Completar datos fiscales',
  'Subir libro a la plataforma',
  'Configurar precio, categorías y keywords',
  'Preparar lanzamiento',
  'Monitorear métricas y reseñas'
];

const timeline = document.getElementById('timeline');
const filterButtons = document.querySelectorAll('.filter-btn');
const checklistContainer = document.getElementById('checklistItems');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const resetButton = document.getElementById('resetChecklist');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function renderTimeline(filter = 'all') {
  timeline.innerHTML = '';
  stages
    .filter(stage => filter === 'all' || stage.category === filter)
    .forEach(stage => {
      const card = document.createElement('article');
      card.className = 'timeline-card';
      card.dataset.category = stage.category;
      card.innerHTML = `
        <button class="timeline-button" aria-expanded="false">
          <span class="timeline-number">${stage.n}</span>
          <span class="timeline-title">
            <h3>${stage.title}</h3>
            <p>${stage.summary}</p>
          </span>
          <span class="chevron">+</span>
        </button>
        <div class="timeline-detail">
          <div class="detail-grid">
            <div class="detail-box">
              <h4>Tareas</h4>
              <ul>${stage.tasks.map(item => `<li>${item}</li>`).join('')}</ul>
            </div>
            <div class="detail-box">
              <h4>Decisiones</h4>
              <ul>${stage.decisions.map(item => `<li>${item}</li>`).join('')}</ul>
            </div>
            <div class="detail-box">
              <h4>Entregables</h4>
              <ul>${stage.deliverables.map(item => `<li>${item}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      `;
      timeline.appendChild(card);
    });
}

function updateProgress() {
  const checks = [...document.querySelectorAll('.check-item input')];
  const completed = checks.filter(input => input.checked).length;
  const percent = checks.length ? Math.round((completed / checks.length) * 100) : 0;
  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${percent}% completado · ${completed} de ${checks.length} tareas`;
  localStorage.setItem('bookRoadmapChecklist', JSON.stringify(checks.map(input => input.checked)));
}

function renderChecklist() {
  const saved = JSON.parse(localStorage.getItem('bookRoadmapChecklist') || '[]');
  checklistContainer.innerHTML = '';
  checklist.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'check-item';
    const checked = saved[index] ? 'checked' : '';
    row.innerHTML = `
      <input type="checkbox" id="check-${index}" ${checked}>
      <label for="check-${index}">${item}</label>
    `;
    checklistContainer.appendChild(row);
  });
  checklistContainer.addEventListener('change', updateProgress);
  updateProgress();
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    renderTimeline(button.dataset.filter);
  });
});

document.addEventListener('click', event => {
  const button = event.target.closest('.timeline-button');
  if (!button) return;
  const card = button.closest('.timeline-card');
  const isOpen = card.classList.toggle('open');
  button.setAttribute('aria-expanded', String(isOpen));
});

resetButton.addEventListener('click', () => {
  localStorage.removeItem('bookRoadmapChecklist');
  renderChecklist();
});

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
});

renderTimeline();
renderChecklist();
