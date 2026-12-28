export const habilidades = [
  'HTML', 'CSS', 'Microsoft Power Platform', 'Visual Basic', 'C#', 'Node.js',
  'React', 'React Native', '.NET Web API', 'JavaScript', 'SQL', 'Docker',
  'Vue.js', 'Git/GitHub', 'Symfony', 'Power BI', 'Tailwind CSS', 'Firebase',
  'Supabase', 'Python', 'Unity', 'Google OAuth', 'Framer',
]

export const proyectos = [
  {
    id: 'space-app',
    nombre: 'Space App',
    titulo: 'Space App · NASA Space Apps Challenge',
    categoria: 'Simulación',
    fecha: 'UNAQ · Noviembre 2026',
    tecnologias: ['C#', 'Unity'],
    resumen: 'Desarrollé la lógica de un simulador de misiones espaciales en Unity. Cada decisión del jugador afecta en tiempo real los recursos disponibles y el resultado de la misión.',
    detalles: [
      'Traduje a código C# los modelos y datos matemáticos del equipo de diseño e ingeniería. Definí las reglas del presupuesto, los recursos, el desempeño de la nave y las restricciones de cada misión.',
      'Implementé el motor de evaluación, la gestión de matrices de datos en JSON y la validación por fases para calcular si la misión termina con éxito.',
    ],
  },
  {
    id: 'incidencias',
    nombre: 'Sistema de incidencias',
    titulo: 'Sistema para captura de incidencias en equipos de cómputo',
    categoria: 'Web',
    tecnologias: ['C#', '.NET Web API', 'Vue.js', 'TypeScript', 'Docker', 'Supabase', 'GitHub'],
    resumen: 'Aplicación web full stack para registrar y modificar tickets de soporte, diagnosticar equipos, consultar su historial y dar seguimiento hasta su liberación.',
    detalles: [
      'El proyecto comenzó con el levantamiento de requisitos funcionales y no funcionales, incluidos seguridad, cifrado y límites de solicitudes. Diseñé los flujos de trabajo, el modelo entidad-relación en Lucidchart y los prototipos en Framer.',
      'La propuesta inicial en Razor Pages evolucionó hacia una arquitectura desacoplada con React y Tailwind CSS en el frontend, ASP.NET Core Web API en el backend, PostgreSQL en Supabase y Docker para estandarizar los entornos.',
      'El entorno en Docker ya está configurado y el módulo de inicio de sesión está en desarrollo.',
    ],
  },
  {
    id: 'doni-app',
    nombre: 'Doni App',
    titulo: 'Doni App · App para artesanos en Tequisquiapan',
    categoria: 'Móvil',
    tecnologias: ['React Native', 'JavaScript', 'Tailwind CSS', 'Supabase', 'Google OAuth', 'Framer'],
    resumen: 'Plataforma móvil para conectar a los artesanos de Tequisquiapan con compradores y exhibir sus productos en línea. Es un proyecto colaborativo del Instituto Tecnológico de Querétaro, Unidad Tequisquiapan.',
    detalles: [
      'Participé desde el prototipado inicial hasta la programación de la aplicación móvil con React Native, JavaScript y Tailwind CSS.',
      'Diseñé el modelo entidad-relación e implementé la infraestructura en Supabase. Configuré la autenticación de usuarios, el control de accesos y el almacenamiento de archivos multimedia.',
    ],
  },
]

export const formacion = [
  {
    periodo: '2021 — 2026',
    titulo: 'Ingeniería en Sistemas Computacionales',
    escuela: 'Instituto Tecnológico de Querétaro',
  },
  {
    periodo: '2018 — 2021',
    titulo: 'Técnico en Soporte y Mantenimiento a Equipos de Cómputo',
    escuela: 'Colegio de Estudios Científicos y Tecnológicos, Plantel 07',
  },
]

export const cursos = [
  'Core Tools Overview',
  'Implementing APQP, Control Plan and PPAP',
  'AIAG and VDA FMEA: Essentials e-Learning',
  'Desarrollo de apps con Firebase',
  'Introducción a Power BI',
  'Terminal Version Control',
  'Terminal Introduction to Kubernetes',
  'Terminal Introduction to Docker',
]
