export type Language = 'es' | 'en' | 'pt';

export type TrainingCategoryId =
  | 'all'
  | 'certifications'
  | 'tech'
  | 'education'
  | 'languages'
  | 'conferences'
  | 'publications';

export interface EducationItem {
  id: string;
  degree: string;
  status: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface SkillItem {
  id: string;
  title: string;
  category: string;
  detail: string;
}

export interface LanguageProficiency {
  name: string;
  level: string;
  credential: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  domain: string;
  description: string;
}

export interface TrainingItem {
  id: string;
  category: Exclude<TrainingCategoryId, 'all'>;
  title: string;
  institution: string;
  date: string;
  meta?: string;
  subItems?: string[];
}

export interface SiteContent {
  metaTitle: string;
  nav: {
    brand: string;
    education: string;
    skills: string;
    experience: string;
    training: string;
    contact: string;
    menuLabel: string;
    closeMenuLabel: string;
    languageSelectorLabel: string;
  };
  hero: {
    greetingLine1: string;
    greetingLine2: string;
    roleLine: string;
    bioBeforeCompany: string;
    companyName: string;
    bioMiddle: string;
    universityName: string;
    bioAfterUniversity: string;
    primaryCta: string;
    heroIllustrationAlt: string;
    quickLinksTitle: string;
    quickLinks: Array<{
      id: string;
      label: string;
      href: string;
    }>;
  };
  education: {
    windowTitle: string;
    heading: string;
    subtitle: string;
    illustrationAlt: string;
    illustrationCaption: string;
    footnotePrefix: string;
    footnoteLinkText: string;
    footnoteSuffix: string;
    items: EducationItem[];
  };
  skills: {
    windowTitle: string;
    heading: string;
    intro: string;
    illustrationAlt: string;
    illustrationCaption: string;
    coreHeading: string;
    languagesHeading: string;
    items: SkillItem[];
    languages: LanguageProficiency[];
  };
  experience: {
    windowTitle: string;
    heading: string;
    subtitle: string;
    illustrationAlt: string;
    illustrationCaption: string;
    items: ExperienceItem[];
  };
  training: {
    windowTitle: string;
    heading: string;
    subtitle: string;
    countLabel: (count: number) => string;
    categories: Record<TrainingCategoryId, string>;
    items: TrainingItem[];
  };
  contact: {
    windowTitle: string;
    heading: string;
    subtitle: string;
    copyEmail: string;
    copiedEmail: string;
    sendEmail: string;
    backToTop: string;
    copyright: string;
  };
}

export const ASSETS = {
  heroMascot: '/src/assets/images/hero_retro_data_anthropologist_1797808363504.jpg',
  educationIllust: '/src/assets/images/illust_education_thesis_1797808364112.jpg',
  skillsIllust: '/src/assets/images/illust_skills_pipeline_1797808364033.jpg',
  experienceIllust: '/src/assets/images/illust_experience_society_1797808365982.jpg',
} as const;

export const SOCIAL_LINKS = {
  linkedin: 'https://linkedin.com/in/analía-noemí-perez',
  github: 'https://github.com/AnaliaPerez',
  email: 'analianperez@outlook.com',
} as const;

export const SITE_CONTENT: Record<Language, SiteContent> = {
  es: {
    metaTitle: 'Analía Noemí Perez — Ingeniera de Datos & Antropóloga Sociocultural',
    nav: {
      brand: 'Analía Perez',
      education: 'Educación',
      skills: 'Conocimientos',
      experience: 'Experiencia',
      training: 'Formación',
      contact: 'Contacto',
      menuLabel: 'Abrir menú de navegación',
      closeMenuLabel: 'Cerrar menú de navegación',
      languageSelectorLabel: 'Seleccionar idioma',
    },
    hero: {
      greetingLine1: 'Hola.',
      greetingLine2: 'Soy Analía.',
      roleLine: 'Ingeniera de Datos · Profesora en Antropología Sociocultural',
      bioBeforeCompany: 'Me desempeño actualmente como ingeniera de datos en ',
      companyName: 'Pi Consulting Data & Strategy',
      bioMiddle: '. Me gradué como profesora en Antropología Sociocultural en la ',
      universityName: 'Universidad de Buenos Aires',
      bioAfterUniversity:
        ' y trabajé como docente. Mi interés por el impacto social de la ciencia y la tecnología me acercó al mundo de la programación y los datos.',
      primaryCta: 'Contactarme',
      heroIllustrationAlt:
        'Ilustración retro monocromática de una computadora clásica sosteniendo una lupa sobre un globo terráqueo y un pergamino con gráficos de datos',
      quickLinksTitle: 'Accesos rápidos',
      quickLinks: [
        { id: 'educacion', label: 'Educación', href: '#educacion' },
        { id: 'conocimientos', label: 'Conocimientos', href: '#conocimientos' },
        { id: 'experiencia', label: 'Experiencia', href: '#experiencia' },
        { id: 'formacion', label: 'Formación', href: '#formacion' },
      ],
    },
    education: {
      windowTitle: 'Educación',
      heading: 'Educación',
      subtitle: 'Recorrido académico entre las ciencias antropológicas, la ciencia de datos y Big Data.',
      illustrationAlt:
        'Ilustración retro en blanco y negro de libros académicos, birrete, cuaderno de campo antropológico y monitor con gráfico de barras',
      illustrationCaption: 'Investigación social y arquitectura de datos',
      footnotePrefix: 'En el apartado ',
      footnoteLinkText: 'Formación',
      footnoteSuffix:
        ' se encuentran todos los cursos realizados, incluidos algunos seminarios de posgrado que no figuran en esta sección.',
      items: [
        {
          id: 'unlp-maestria',
          degree: 'Maestría en Inteligencia de Datos orientada a Big Data',
          status: 'Todos los cursos aprobados. En proceso de inicio de investigación para la tesis final.',
          institution: 'Universidad Nacional de La Plata · Facultad de Informática',
          period: '2023 – Actualidad',
        },
        {
          id: 'ispc-tecnicatura',
          degree: 'Tecnicatura Superior en Ciencia de Datos e Inteligencia Artificial',
          status: 'Módulo de programación aprobado (primer año).',
          institution: 'Instituto Superior Politécnico de Córdoba',
          period: '2022',
        },
        {
          id: 'uba-antropologia',
          degree: 'Título de grado en Antropología Sociocultural',
          status: 'Profesora en Enseñanza Media y Superior en Ciencias Antropológicas, con orientación Sociocultural.',
          institution: 'Universidad de Buenos Aires',
          period: '2012 – 2018',
          detail: 'Promedio: 8,57',
        },
      ],
    },
    skills: {
      windowTitle: 'Conocimientos',
      heading: 'Conocimientos y aptitudes',
      intro:
        'Un resumen de mis capacidades técnicas y humanas. En cuanto a idiomas: además de inglés, cuento con conocimientos iniciales certificados de portugués (nivel A2 de portugués europeo) y buen nivel de lectocomprensión en francés.',
      illustrationAlt:
        'Ilustración retro monocromática con disquete clásico, engranajes en la nube, diagrama de flujo y globo terráqueo',
      illustrationCaption: 'Python, pipelines cloud y trabajo colaborativo',
      coreHeading: 'Capacidades clave',
      languagesHeading: 'Idiomas',
      items: [
        {
          id: 'python',
          title: 'Programación en Python',
          category: 'Desarrollo',
          detail: 'Automatización, procesamiento de datos, scripting y análisis.',
        },
        {
          id: 'data-eng',
          title: 'Ingeniería de datos (Azure, Spark y Databricks)',
          category: 'Arquitectura & Cloud',
          detail: 'Diseño de pipelines, lakehouse y procesamiento distribuido en la nube.',
        },
        {
          id: 'english',
          title: 'Inglés nivel intermedio / avanzado',
          category: 'Comunicación',
          detail: 'Documentación técnica, equipos distribuidos y entornos corporativos.',
        },
        {
          id: 'learning',
          title: 'Aprendizaje constante',
          category: 'Adaptabilidad',
          detail: 'Formación continua y exploración activa de nuevas tecnologías.',
        },
        {
          id: 'organization',
          title: 'Organizada y responsable',
          category: 'Metodología',
          detail: 'Planificación metódica, rigor analítico y seguimiento de objetivos.',
        },
        {
          id: 'empathy',
          title: 'Empatía y trabajo en colaboración',
          category: 'Equipos',
          detail: 'Comunicación clara entre perfiles técnicos, negocio y ciencias sociales.',
        },
      ],
      languages: [
        { name: 'Español', level: 'Nativo', credential: 'Lengua materna' },
        { name: 'Inglés', level: 'Intermedio / Avanzado', credential: 'EF Corporate English · Level 12 (93%)' },
        { name: 'Portugués', level: 'Inicial A2', credential: 'CIPLE Lisboa · Portugués europeo (88%)' },
        { name: 'Francés', level: 'Lectocomprensión', credential: 'Lectura de bibliografía académica' },
      ],
    },
    experience: {
      windowTitle: 'Experiencia',
      heading: 'Experiencia laboral',
      subtitle: 'Trayectoria profesional combinando consultoría en ingeniería de datos, docencia e investigación universitaria.',
      illustrationAlt:
        'Ilustración retro monocromática con libro abierto, red de nodos conectados, globo de diálogo y medalla de certificación',
      illustrationCaption: 'Tecnología, docencia e impacto social',
      items: [
        {
          id: 'pi-consulting',
          role: 'Ingeniera de Datos',
          organization: 'Pi Consulting Data & Strategy',
          period: 'Actualidad',
          domain: 'Ingeniería de Datos',
          description:
            'Desempeño actual en ingeniería de datos, diseñando y construyendo soluciones analíticas y arquitecturas de datos en la nube.',
        },
        {
          id: 'ntt-data',
          role: 'Consultoría en Ingeniería de Datos',
          organization: 'NTT',
          period: 'Desde junio de 2022',
          domain: 'Consultoría Tecnológica',
          description:
            'Participación en proyectos de consultoría en ingeniería de datos, integración y procesamiento de grandes volúmenes de información.',
        },
        {
          id: 'docencia-secundaria',
          role: 'Docente de Nivel Medio y Educación de Adultos',
          organization: 'Escuelas de la Provincia de Buenos Aires',
          period: '2019 – 2022 (inicios en 2015)',
          domain: 'Educación',
          description:
            'Primeros pasos en docencia secundaria en 2015. Entre 2019 y 2022 trabajé exclusivamente en nivel medio en la provincia de Buenos Aires, tanto con adolescentes como en educación de adultos, dictando materias como Sociología y Proyectos de Investigación en Ciencias Sociales.',
        },
        {
          id: 'uba-adscripta',
          role: 'Adscripta Universitaria',
          organization: 'Universidad de Buenos Aires',
          period: '2018 – marzo de 2020',
          domain: 'Docencia e Investigación',
          description:
            'Actividad académica de dos años en la cátedra "Epistemología y Métodos de la Investigación Social".',
        },
      ],
    },
    training: {
      windowTitle: 'Formación',
      heading: 'Formación',
      subtitle: 'Cursos, certificaciones, seminarios, congresos y publicaciones.',
      countLabel: (count) => `${count} ${count === 1 ? 'registro' : 'registros'}`,
      categories: {
        all: 'Todas',
        certifications: 'Certificaciones',
        tech: 'Programación y tecnología',
        education: 'Educación',
        languages: 'Idiomas',
        conferences: 'Jornadas y congresos',
        publications: 'Publicaciones',
      },
      items: [
        // Certificaciones
        {
          id: 'cert-db-de',
          category: 'certifications',
          title: 'Databricks Certified Data Engineer Associate',
          institution: 'Databricks',
          date: 'Abril 2026',
        },
        {
          id: 'cert-db-fund',
          category: 'certifications',
          title: 'Academy Accreditation Databricks Fundamentals',
          institution: 'Databricks Academy',
          date: 'Noviembre 2025',
        },
        {
          id: 'cert-db-ai',
          category: 'certifications',
          title: 'Academy Accreditation Databricks AI Agents Fundamentals',
          institution: 'Databricks Academy',
          date: 'Noviembre 2025',
        },
        {
          id: 'cert-db-lh',
          category: 'certifications',
          title: 'Academy Accreditation Databricks Lakehouse Fundamentals',
          institution: 'Databricks Academy',
          date: 'Octubre 2023',
        },
        {
          id: 'cert-dp900',
          category: 'certifications',
          title: 'DP-900 Microsoft Azure Data Fundamentals',
          institution: 'Microsoft',
          date: 'Septiembre 2022',
        },
        // Programación y tecnología
        {
          id: 'tech-ispc',
          category: 'tech',
          title: 'Programadora — Curso de Formación Profesional',
          institution: 'Instituto Superior Politécnico de Córdoba',
          date: '2023',
          meta: 'Cursada anual · 364 hs reloj · Aprobado',
        },
        {
          id: 'tech-argprog-2',
          category: 'tech',
          title: 'Argentina Programa — 2da etapa "#YoProgramo"',
          institution: 'INTI (Programa Nacional)',
          date: 'Noviembre 2021',
          meta: 'Cursada',
        },
        {
          id: 'tech-argprog-1',
          category: 'tech',
          title: 'Argentina Programa — 1ra etapa "#SéProgramar"',
          institution: 'Plataforma Mumuki',
          date: 'Agosto – Octubre 2021',
          meta: 'Aprobado',
        },
        {
          id: 'tech-humai',
          category: 'tech',
          title: 'Automatización y Web Scraping',
          institution: 'Instituto Humai',
          date: 'Octubre – Noviembre 2021',
          meta: 'Aprobado',
        },
        {
          id: 'tech-unsam-ia',
          category: 'tech',
          title: 'Deconstruyendo la Inteligencia Artificial (a cargo de Vanina Martínez)',
          institution: 'Universidad Nacional de San Martín',
          date: '5 al 26 de noviembre de 2020',
        },
        {
          id: 'tech-dt',
          category: 'tech',
          title: 'Curso de Design Thinking — Niveles I, II y III',
          institution: 'Academia BA Digital',
          date: 'Mayo – Agosto 2019',
        },
        {
          id: 'tech-flacso-bd',
          category: 'tech',
          title: 'Métodos de Big Data para Ciencias Sociales y Políticas Públicas',
          institution: 'FLACSO',
          date: 'Marzo – Mayo 2019',
          meta: 'Curso de posgrado · Aprobado',
        },
        // Idiomas
        {
          id: 'lang-ef',
          category: 'languages',
          title: 'General English — Level 12 · Upper Intermediate (CEFR Level B)',
          institution: 'EF Corporate English',
          date: '23 de diciembre de 2022',
          meta: 'Calificación: 93%',
        },
        {
          id: 'lang-ciple',
          category: 'languages',
          title: 'Certificado A2 Inicial de portugués lengua extranjera',
          institution: 'CIPLE Lisboa',
          date: '5 de septiembre de 2022',
          meta: 'Calificación: 88%',
        },
        // Relacionados con la educación
        {
          id: 'edu-ciie',
          category: 'education',
          title: 'Primeros pasos en la docencia: Enseñar en la cultura digital y después',
          institution: 'ABC, Provincia de Buenos Aires · CIIE',
          date: 'Agosto – Septiembre 2021',
          meta: 'Aprobado',
        },
        {
          id: 'edu-flacso-neuro',
          category: 'education',
          title: 'Seminario "Neurociencias y aprendizaje escolar: aportes y perspectivas críticas"',
          institution: 'FLACSO Argentina',
          date: '1/10 al 7/11 de 2020',
        },
        {
          id: 'edu-unq',
          category: 'education',
          title: 'Especialización en Docencia en Entornos Virtuales',
          institution: 'Universidad Nacional de Quilmes',
          date: 'Julio – Noviembre 2020',
          meta: 'Primer trimestre cursado con dos seminarios aprobados',
          subItems: [
            'Educación y sociedad de la información · Calificación: 10',
            'TIC y Enseñanza · Calificación: 9',
          ],
        },
        {
          id: 'edu-unc-est',
          category: 'education',
          title: 'Seminario-taller intensivo "Estadística aplicada a los procesos educativos"',
          institution: 'Maestría de Investigación Educativa · Universidad Nacional de Córdoba',
          date: '9, 10 y 11 de septiembre de 2020',
          meta: 'Calificación: 10',
        },
        {
          id: 'edu-infod',
          category: 'education',
          title: 'Cursos de formación docente 2020',
          institution: 'INFoD · Ministerio de Educación de la Nación Argentina',
          date: 'Abril – Junio 2020',
          subItems: [
            'Entornos colaborativos para la enseñanza y aprendizaje de las ciencias sociales · Calificación: 10',
            'Educar hoy. Niñas/os, adolescentes y jóvenes contemporáneos · Calificación: 9',
          ],
        },
        // Jornadas y congresos
        {
          id: 'conf-hackaton',
          category: 'conferences',
          title: 'Hackatón de datos educativos 2019',
          institution: 'Argentinos por la Educación · CABA',
          date: '1 y 2 de junio de 2019',
        },
        {
          id: 'conf-foss4g',
          category: 'conferences',
          title: 'Conferencia de Geomática Libre FOSS4G 2019',
          institution: 'Centro Cultural San Martín · CABA',
          date: '11 y 12 de abril de 2019',
          meta: 'Asistente',
        },
        {
          id: 'conf-wallace',
          category: 'conferences',
          title: 'IX Jornadas de Investigación en Antropología Social Santiago Wallace',
          institution: 'Universidad de Buenos Aires',
          date: '27 al 29 de noviembre de 2018',
          meta: 'Asistente',
        },
        {
          id: 'conf-rosario',
          category: 'conferences',
          title:
            'XIV Jornadas Rosarinas de Antropología Socio-cultural: "Antropología(s) en el contexto sociopolítico actual. Debates y desafíos en clave latinoamericana"',
          institution: 'Universidad Nacional de Rosario',
          date: '5 y 6 de octubre de 2017',
          meta: 'Asistente',
        },
        // Publicaciones
        {
          id: 'pub-hidalgo',
          category: 'publications',
          title:
            '"El papel de la reflexión metodológica y la actualidad de la observación-participante en la antropología contemporánea. Entrevista a Cecilia Hidalgo."',
          institution: 'Revista digital QueHaceres · Departamento de Antropología, UBA',
          date: '2019',
          meta: 'Número 4 · Coescrito con Liebling, Porsella y Villahoz',
        },
      ],
    },
    contact: {
      windowTitle: 'Contacto',
      heading: '¿Conversamos?',
      subtitle: 'Disponible para intercambiar sobre ingeniería de datos, ciencia y tecnología, o proyectos interdisciplinarios.',
      copyEmail: 'Copiar correo',
      copiedEmail: 'Correo copiado',
      sendEmail: 'Enviar correo',
      backToTop: 'Volver arriba',
      copyright: '© Analía Noemí Perez',
    },
  },

  en: {
    metaTitle: 'Analía Noemí Perez — Data Engineer & Sociocultural Anthropologist',
    nav: {
      brand: 'Analía Perez',
      education: 'Education',
      skills: 'Skills',
      experience: 'Experience',
      training: 'Training',
      contact: 'Contact',
      menuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageSelectorLabel: 'Select language',
    },
    hero: {
      greetingLine1: 'Hello.',
      greetingLine2: "I'm Analía.",
      roleLine: 'Data Engineer · Sociocultural Anthropology Professor',
      bioBeforeCompany: 'I currently work as a Data Engineer at ',
      companyName: 'Pi Consulting Data & Strategy',
      bioMiddle: '. I graduated as a Professor of Sociocultural Anthropology from the ',
      universityName: 'University of Buenos Aires',
      bioAfterUniversity:
        ' and worked as an educator. My interest in the social impact of science and technology drew me into programming and data engineering.',
      primaryCta: 'Get in touch',
      heroIllustrationAlt:
        'Retro monochrome illustration of a classic computer holding a magnifying glass over a globe and a scroll of data charts',
      quickLinksTitle: 'Quick links',
      quickLinks: [
        { id: 'educacion', label: 'Education', href: '#educacion' },
        { id: 'conocimientos', label: 'Skills', href: '#conocimientos' },
        { id: 'experiencia', label: 'Experience', href: '#experiencia' },
        { id: 'formacion', label: 'Training', href: '#formacion' },
      ],
    },
    education: {
      windowTitle: 'Education',
      heading: 'Education',
      subtitle: 'Academic path bridging sociocultural anthropology, data science, and Big Data.',
      illustrationAlt:
        'Retro black-and-white illustration of academic books, a graduation cap, an anthropology field notebook, and a vintage monitor showing a bar chart',
      illustrationCaption: 'Social research & data architecture',
      footnotePrefix: 'In the ',
      footnoteLinkText: 'Training',
      footnoteSuffix:
        ' section you will find all completed courses, including postgraduate seminars not listed here.',
      items: [
        {
          id: 'unlp-maestria',
          degree: "Master's Degree in Data Intelligence oriented to Big Data",
          status: 'All coursework completed. Beginning research phase for the final thesis.',
          institution: 'National University of La Plata · Faculty of Computer Science',
          period: '2023 – Present',
        },
        {
          id: 'ispc-tecnicatura',
          degree: 'Higher Technical Degree in Data Science and Artificial Intelligence',
          status: 'Programming module completed (first year).',
          institution: 'Instituto Superior Politécnico de Córdoba',
          period: '2022',
        },
        {
          id: 'uba-antropologia',
          degree: 'Degree in Sociocultural Anthropology',
          status: 'Professor of Secondary and Higher Education in Anthropological Sciences, Sociocultural track.',
          institution: 'University of Buenos Aires',
          period: '2012 – 2018',
          detail: 'GPA: 8.57 / 10',
        },
      ],
    },
    skills: {
      windowTitle: 'Skills',
      heading: 'Skills & aptitudes',
      intro:
        'A brief overview of my technical and interpersonal strengths. Regarding languages: in addition to English, I hold an A2 certification in European Portuguese and have strong reading comprehension in French.',
      illustrationAlt:
        'Retro monochrome illustration of a classic floppy disk, cloud gears, a flowchart window, and a wireframe globe',
      illustrationCaption: 'Python, cloud pipelines & collaboration',
      coreHeading: 'Core capabilities',
      languagesHeading: 'Languages',
      items: [
        {
          id: 'python',
          title: 'Python Programming',
          category: 'Development',
          detail: 'Automation, data processing, scripting, and analytical workflows.',
        },
        {
          id: 'data-eng',
          title: 'Data Engineering (Azure, Spark & Databricks)',
          category: 'Architecture & Cloud',
          detail: 'Lakehouse architecture, ETL pipelines, and distributed cloud processing.',
        },
        {
          id: 'english',
          title: 'Upper-Intermediate / Advanced English',
          category: 'Communication',
          detail: 'Technical documentation, distributed teams, and international environments.',
        },
        {
          id: 'learning',
          title: 'Continuous Learning',
          category: 'Adaptability',
          detail: 'Ongoing study and active exploration of emerging data and AI tools.',
        },
        {
          id: 'organization',
          title: 'Organized & Reliable',
          category: 'Methodology',
          detail: 'Structured planning, analytical rigor, and consistent delivery.',
        },
        {
          id: 'empathy',
          title: 'Empathy & Collaborative Teamwork',
          category: 'Teams',
          detail: 'Clear communication across engineering, strategy, and social research.',
        },
      ],
      languages: [
        { name: 'Spanish', level: 'Native', credential: 'First language' },
        { name: 'English', level: 'Upper-Intermediate / Advanced', credential: 'EF Corporate English · Level 12 (93%)' },
        { name: 'Portuguese', level: 'Beginner A2', credential: 'CIPLE Lisbon · European Portuguese (88%)' },
        { name: 'French', level: 'Reading comprehension', credential: 'Academic & research literature' },
      ],
    },
    experience: {
      windowTitle: 'Experience',
      heading: 'Work experience',
      subtitle: 'Professional journey combining data engineering consulting, secondary education, and university teaching.',
      illustrationAlt:
        'Retro monochrome illustration of an open book, connected node network, speech bubble, and award ribbon',
      illustrationCaption: 'Technology, teaching & social impact',
      items: [
        {
          id: 'pi-consulting',
          role: 'Data Engineer',
          organization: 'Pi Consulting Data & Strategy',
          period: 'Present',
          domain: 'Data Engineering',
          description:
            'Currently working as a Data Engineer building analytical solutions and cloud data architectures.',
        },
        {
          id: 'ntt-data',
          role: 'Data Engineering Consulting',
          organization: 'NTT',
          period: 'Since June 2022',
          domain: 'Tech Consulting',
          description:
            'Data engineering consulting focused on cloud data pipelines, integration, and large-scale data processing.',
        },
        {
          id: 'docencia-secundaria',
          role: 'Secondary & Adult Education Teacher',
          organization: 'Buenos Aires Province Schools',
          period: '2019 – 2022 (started in 2015)',
          domain: 'Education',
          description:
            'Began teaching at the secondary level in 2015. From 2019 to 2022, worked full-time teaching teenagers and adult learners in Buenos Aires Province, covering Sociology and Social Science Research Projects.',
        },
        {
          id: 'uba-adscripta',
          role: 'University Teaching Assistant (Adscripta)',
          organization: 'University of Buenos Aires',
          period: '2018 – March 2020',
          domain: 'Academia & Research',
          description:
            'Two-year academic appointment in the "Epistemology and Social Research Methods" course.',
        },
      ],
    },
    training: {
      windowTitle: 'Training',
      heading: 'Training',
      subtitle: 'Certifications, courses, seminars, conferences, and publications.',
      countLabel: (count) => `${count} ${count === 1 ? 'entry' : 'entries'}`,
      categories: {
        all: 'All',
        certifications: 'Certifications',
        tech: 'Programming & Tech',
        education: 'Education',
        languages: 'Languages',
        conferences: 'Conferences',
        publications: 'Publications',
      },
      items: [
        {
          id: 'cert-db-de',
          category: 'certifications',
          title: 'Databricks Certified Data Engineer Associate',
          institution: 'Databricks',
          date: 'April 2026',
        },
        {
          id: 'cert-db-fund',
          category: 'certifications',
          title: 'Academy Accreditation Databricks Fundamentals',
          institution: 'Databricks Academy',
          date: 'November 2025',
        },
        {
          id: 'cert-db-ai',
          category: 'certifications',
          title: 'Academy Accreditation Databricks AI Agents Fundamentals',
          institution: 'Databricks Academy',
          date: 'November 2025',
        },
        {
          id: 'cert-db-lh',
          category: 'certifications',
          title: 'Academy Accreditation Databricks Lakehouse Fundamentals',
          institution: 'Databricks Academy',
          date: 'October 2023',
        },
        {
          id: 'cert-dp900',
          category: 'certifications',
          title: 'DP-900 Microsoft Azure Data Fundamentals',
          institution: 'Microsoft',
          date: 'September 2022',
        },
        {
          id: 'tech-ispc',
          category: 'tech',
          title: 'Programmer — Professional Training Program',
          institution: 'Instituto Superior Politécnico de Córdoba',
          date: '2023',
          meta: 'Annual program · 364 clock hours · Passed',
        },
        {
          id: 'tech-argprog-2',
          category: 'tech',
          title: 'Argentina Programa — Stage 2 "#YoProgramo"',
          institution: 'INTI (National Program)',
          date: 'November 2021',
          meta: 'Completed coursework',
        },
        {
          id: 'tech-argprog-1',
          category: 'tech',
          title: 'Argentina Programa — Stage 1 "#SéProgramar"',
          institution: 'Mumuki Platform',
          date: 'August – October 2021',
          meta: 'Passed',
        },
        {
          id: 'tech-humai',
          category: 'tech',
          title: 'Automation and Web Scraping',
          institution: 'Instituto Humai',
          date: 'October – November 2021',
          meta: 'Passed',
        },
        {
          id: 'tech-unsam-ia',
          category: 'tech',
          title: 'Deconstructing Artificial Intelligence (taught by Vanina Martínez)',
          institution: 'National University of San Martín (UNSAM)',
          date: 'November 5–26, 2020',
        },
        {
          id: 'tech-dt',
          category: 'tech',
          title: 'Design Thinking Course — Levels I, II & III',
          institution: 'Academia BA Digital',
          date: 'May – August 2019',
        },
        {
          id: 'tech-flacso-bd',
          category: 'tech',
          title: 'Big Data Methods for Social Sciences and Public Policy',
          institution: 'FLACSO',
          date: 'March – May 2019',
          meta: 'Postgraduate course · Passed',
        },
        {
          id: 'lang-ef',
          category: 'languages',
          title: 'General English — Level 12 · Upper Intermediate (CEFR Level B)',
          institution: 'EF Corporate English',
          date: 'December 23, 2022',
          meta: 'Score: 93%',
        },
        {
          id: 'lang-ciple',
          category: 'languages',
          title: 'A2 Initial Certificate in Portuguese as a Foreign Language',
          institution: 'CIPLE Lisbon',
          date: 'September 5, 2022',
          meta: 'Score: 88%',
        },
        {
          id: 'edu-ciie',
          category: 'education',
          title: 'First Steps in Teaching: Teaching in Digital Culture and Beyond',
          institution: 'ABC, Buenos Aires Province · CIIE',
          date: 'August – September 2021',
          meta: 'Passed',
        },
        {
          id: 'edu-flacso-neuro',
          category: 'education',
          title: 'Seminar: "Neuroscience and School Learning: Contributions and Critical Perspectives"',
          institution: 'FLACSO Argentina',
          date: 'October 1 – November 7, 2020',
        },
        {
          id: 'edu-unq',
          category: 'education',
          title: 'Specialization in Teaching in Virtual Environments',
          institution: 'National University of Quilmes',
          date: 'July – November 2020',
          meta: 'First term completed with two seminars passed',
          subItems: [
            'Education and the Information Society · Grade: 10/10',
            'ICT and Teaching · Grade: 9/10',
          ],
        },
        {
          id: 'edu-unc-est',
          category: 'education',
          title: 'Intensive Seminar-Workshop: "Statistics Applied to Educational Processes"',
          institution: "Master's in Educational Research · National University of Córdoba",
          date: 'September 9–11, 2020',
          meta: 'Grade: 10/10',
        },
        {
          id: 'edu-infod',
          category: 'education',
          title: 'Teacher Training Courses 2020',
          institution: 'INFoD · Ministry of Education of Argentina',
          date: 'April – June 2020',
          subItems: [
            'Collaborative Environments for Teaching & Learning Social Sciences · Grade: 10/10',
            'Educating Today: Contemporary Children, Adolescents & Youth · Grade: 9/10',
          ],
        },
        {
          id: 'conf-hackaton',
          category: 'conferences',
          title: 'Educational Data Hackathon 2019',
          institution: 'Argentinos por la Educación · Buenos Aires',
          date: 'June 1–2, 2019',
        },
        {
          id: 'conf-foss4g',
          category: 'conferences',
          title: 'FOSS4G 2019 Free Geomatics Conference',
          institution: 'Centro Cultural San Martín · Buenos Aires',
          date: 'April 11–12, 2019',
          meta: 'Attendee',
        },
        {
          id: 'conf-wallace',
          category: 'conferences',
          title: 'IX Santiago Wallace Social Anthropology Research Conference',
          institution: 'University of Buenos Aires',
          date: 'November 27–29, 2018',
          meta: 'Attendee',
        },
        {
          id: 'conf-rosario',
          category: 'conferences',
          title:
            'XIV Rosario Sociocultural Anthropology Conference: "Anthropology(ies) in the Current Sociopolitical Context"',
          institution: 'National University of Rosario',
          date: 'October 5–6, 2017',
          meta: 'Attendee',
        },
        {
          id: 'pub-hidalgo',
          category: 'publications',
          title:
            '"El papel de la reflexión metodológica y la actualidad de la observación-participante en la antropología contemporánea. Entrevista a Cecilia Hidalgo."',
          institution: 'QueHaceres Digital Journal · Department of Anthropology, UBA',
          date: '2019',
          meta: 'Issue 4 · Co-authored with Liebling, Porsella & Villahoz',
        },
      ],
    },
    contact: {
      windowTitle: 'Contact',
      heading: "Let's connect",
      subtitle: 'Happy to connect on data engineering, technology and society, or interdisciplinary collaborations.',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
      sendEmail: 'Send email',
      backToTop: 'Back to top',
      copyright: '© Analía Noemí Perez',
    },
  },

  pt: {
    metaTitle: 'Analía Noemí Perez — Engenheira de Dados & Antropóloga Sociocultural',
    nav: {
      brand: 'Analía Perez',
      education: 'Educação',
      skills: 'Habilidades',
      experience: 'Experiência',
      training: 'Formação',
      contact: 'Contato',
      menuLabel: 'Abrir menu de navegação',
      closeMenuLabel: 'Fechar menu de navegação',
      languageSelectorLabel: 'Selecionar idioma',
    },
    hero: {
      greetingLine1: 'Olá.',
      greetingLine2: 'Sou Analía.',
      roleLine: 'Engenheira de Dados · Professora em Antropologia Sociocultural',
      bioBeforeCompany: 'Atuo atualmente como engenheira de dados na ',
      companyName: 'Pi Consulting Data & Strategy',
      bioMiddle: '. Sou graduada como professora em Antropologia Sociocultural pela ',
      universityName: 'Universidade de Buenos Aires',
      bioAfterUniversity:
        ' e trabalhei como docente. Meu interesse pelo impacto social da ciência e da tecnologia me aproximou do universo da programação e dos dados.',
      primaryCta: 'Entrar em contato',
      heroIllustrationAlt:
        'Ilustração retrô monocromática de um computador clássico segurando uma lupa sobre um globo e um pergaminho com gráficos de dados',
      quickLinksTitle: 'Acesso rápido',
      quickLinks: [
        { id: 'educacion', label: 'Educação', href: '#educacion' },
        { id: 'conocimientos', label: 'Habilidades', href: '#conocimientos' },
        { id: 'experiencia', label: 'Experiência', href: '#experiencia' },
        { id: 'formacion', label: 'Formação', href: '#formacion' },
      ],
    },
    education: {
      windowTitle: 'Educação',
      heading: 'Educação',
      subtitle: 'Trajetória acadêmica entre a antropologia sociocultural, a ciência de dados e o Big Data.',
      illustrationAlt:
        'Ilustração retrô em preto e branco de livros acadêmicos, capelo de formatura, caderno de campo antropológico e monitor clássico com gráfico de barras',
      illustrationCaption: 'Pesquisa social e arquitetura de dados',
      footnotePrefix: 'Na seção ',
      footnoteLinkText: 'Formação',
      footnoteSuffix:
        ' estão listados todos os cursos realizados, incluindo seminários de pós-graduação que não constam nesta seção.',
      items: [
        {
          id: 'unlp-maestria',
          degree: 'Mestrado em Inteligência de Dados orientada a Big Data',
          status: 'Todas as disciplinas aprovadas. Iniciando a etapa de pesquisa para a dissertação final.',
          institution: 'Universidade Nacional de La Plata · Faculdade de Informática',
          period: '2023 – Atualidade',
        },
        {
          id: 'ispc-tecnicatura',
          degree: 'Curso Técnico Superior em Ciência de Dados e Inteligência Artificial',
          status: 'Módulo de programação aprovado (primeiro ano).',
          institution: 'Instituto Superior Politécnico de Córdoba',
          period: '2022',
        },
        {
          id: 'uba-antropologia',
          degree: 'Graduação em Antropologia Sociocultural',
          status: 'Professora de Ensino Médio e Superior em Ciências Antropológicas, com orientação Sociocultural.',
          institution: 'Universidade de Buenos Aires',
          period: '2012 – 2018',
          detail: 'Média: 8,57',
        },
      ],
    },
    skills: {
      windowTitle: 'Habilidades',
      heading: 'Conhecimentos e aptidões',
      intro:
        'Um resumo das minhas capacidades técnicas e interpessoais. Quanto a idiomas: além de inglês, possuo certificação inicial em português europeu (nível A2) e boa compreensão leitora em francês.',
      illustrationAlt:
        'Ilustração retrô monocromática de um disquete clássico, engrenagens em nuvem, fluxograma e globo terrestre',
      illustrationCaption: 'Python, pipelines em nuvem e colaboração',
      coreHeading: 'Competências principais',
      languagesHeading: 'Idiomas',
      items: [
        {
          id: 'python',
          title: 'Programação em Python',
          category: 'Desenvolvimento',
          detail: 'Automação, processamento de dados, scripting e análise.',
        },
        {
          id: 'data-eng',
          title: 'Engenharia de dados (Azure, Spark e Databricks)',
          category: 'Arquitetura & Cloud',
          detail: 'Pipelines de dados, arquitetura lakehouse e processamento distribuído.',
        },
        {
          id: 'english',
          title: 'Inglês intermediário / avançado',
          category: 'Comunicação',
          detail: 'Documentação técnica, equipes distribuídas e ambientes corporativos.',
        },
        {
          id: 'learning',
          title: 'Aprendizado constante',
          category: 'Adaptabilidade',
          detail: 'Estudo contínuo e exploração ativa de novas ferramentas de dados e IA.',
        },
        {
          id: 'organization',
          title: 'Organizada e responsável',
          category: 'Metodologia',
          detail: 'Planejamento estruturado, rigor analítico e consistência nas entregas.',
        },
        {
          id: 'empathy',
          title: 'Empatia e trabalho colaborativo',
          category: 'Equipes',
          detail: 'Comunicação clara entre engenharia, negócios e pesquisa social.',
        },
      ],
      languages: [
        { name: 'Espanhol', level: 'Nativo', credential: 'Língua materna' },
        { name: 'Inglês', level: 'Intermediário / Avançado', credential: 'EF Corporate English · Level 12 (93%)' },
        { name: 'Português', level: 'Inicial A2', credential: 'CIPLE Lisboa · Português europeu (88%)' },
        { name: 'Francês', level: 'Compreensão leitora', credential: 'Leitura de bibliografia acadêmica' },
      ],
    },
    experience: {
      windowTitle: 'Experiência',
      heading: 'Experiência profissional',
      subtitle: 'Percurso profissional combinando consultoria em engenharia de dados, docência e pesquisa universitária.',
      illustrationAlt:
        'Ilustração retrô monocromática com livro aberto, rede de nós conectados, balão de diálogo e selo de certificação',
      illustrationCaption: 'Tecnologia, docência e impacto social',
      items: [
        {
          id: 'pi-consulting',
          role: 'Engenheira de Dados',
          organization: 'Pi Consulting Data & Strategy',
          period: 'Atualidade',
          domain: 'Engenharia de Dados',
          description:
            'Atuação atual em engenharia de dados, desenvolvendo soluções analíticas e arquiteturas de dados em nuvem.',
        },
        {
          id: 'ntt-data',
          role: 'Consultoria em Engenharia de Dados',
          organization: 'NTT',
          period: 'Desde junho de 2022',
          domain: 'Consultoria Tecnológica',
          description:
            'Atuação em projetos de consultoria em engenharia de dados, integração e processamento de grandes volumes de dados.',
        },
        {
          id: 'docencia-secundaria',
          role: 'Docente de Ensino Médio e Educação de Adultos',
          organization: 'Escolas da Província de Buenos Aires',
          period: '2019 – 2022 (início em 2015)',
          domain: 'Educação',
          description:
            'Primeiros passos na docência do ensino médio em 2015. Entre 2019 e 2022 trabalhei exclusivamente no ensino médio na província de Buenos Aires, com adolescentes e educação de adultos, lecionando Sociologia e Projetos de Pesquisa em Ciências Sociais.',
        },
        {
          id: 'uba-adscripta',
          role: 'Assistente Universitária (Adscripta)',
          organization: 'Universidade de Buenos Aires',
          period: '2018 – março de 2020',
          domain: 'Docência e Pesquisa',
          description:
            'Atuação acadêmica de dois anos na cátedra "Epistemologia e Métodos da Pesquisa Social".',
        },
      ],
    },
    training: {
      windowTitle: 'Formação',
      heading: 'Formação',
      subtitle: 'Certificações, cursos, seminários, congressos e publicações.',
      countLabel: (count) => `${count} ${count === 1 ? 'registro' : 'registros'}`,
      categories: {
        all: 'Todas',
        certifications: 'Certificações',
        tech: 'Programação e tecnologia',
        education: 'Educação',
        languages: 'Idiomas',
        conferences: 'Jornadas e congressos',
        publications: 'Publicações',
      },
      items: [
        {
          id: 'cert-db-de',
          category: 'certifications',
          title: 'Databricks Certified Data Engineer Associate',
          institution: 'Databricks',
          date: 'Abril 2026',
        },
        {
          id: 'cert-db-fund',
          category: 'certifications',
          title: 'Academy Accreditation Databricks Fundamentals',
          institution: 'Databricks Academy',
          date: 'Novembro 2025',
        },
        {
          id: 'cert-db-ai',
          category: 'certifications',
          title: 'Academy Accreditation Databricks AI Agents Fundamentals',
          institution: 'Databricks Academy',
          date: 'Novembro 2025',
        },
        {
          id: 'cert-db-lh',
          category: 'certifications',
          title: 'Academy Accreditation Databricks Lakehouse Fundamentals',
          institution: 'Databricks Academy',
          date: 'Outubro 2023',
        },
        {
          id: 'cert-dp900',
          category: 'certifications',
          title: 'DP-900 Microsoft Azure Data Fundamentals',
          institution: 'Microsoft',
          date: 'Setembro 2022',
        },
        {
          id: 'tech-ispc',
          category: 'tech',
          title: 'Programadora — Curso de Formação Profissional',
          institution: 'Instituto Superior Politécnico de Córdoba',
          date: '2023',
          meta: 'Curso anual · 364 horas · Aprovado',
        },
        {
          id: 'tech-argprog-2',
          category: 'tech',
          title: 'Argentina Programa — 2ª etapa "#YoProgramo"',
          institution: 'INTI (Programa Nacional)',
          date: 'Novembro 2021',
          meta: 'Cursado',
        },
        {
          id: 'tech-argprog-1',
          category: 'tech',
          title: 'Argentina Programa — 1ª etapa "#SéProgramar"',
          institution: 'Plataforma Mumuki',
          date: 'Agosto – Outubro 2021',
          meta: 'Aprovado',
        },
        {
          id: 'tech-humai',
          category: 'tech',
          title: 'Automação e Web Scraping',
          institution: 'Instituto Humai',
          date: 'Outubro – Novembro 2021',
          meta: 'Aprovado',
        },
        {
          id: 'tech-unsam-ia',
          category: 'tech',
          title: 'Desconstruindo a Inteligência Artificial (ministrado por Vanina Martínez)',
          institution: 'Universidade Nacional de San Martín (UNSAM)',
          date: '5 a 26 de novembro de 2020',
        },
        {
          id: 'tech-dt',
          category: 'tech',
          title: 'Curso de Design Thinking — Níveis I, II e III',
          institution: 'Academia BA Digital',
          date: 'Maio – Agosto 2019',
        },
        {
          id: 'tech-flacso-bd',
          category: 'tech',
          title: 'Métodos de Big Data para Ciências Sociais e Políticas Públicas',
          institution: 'FLACSO',
          date: 'Março – Maio 2019',
          meta: 'Curso de pós-graduação · Aprovado',
        },
        {
          id: 'lang-ef',
          category: 'languages',
          title: 'General English — Level 12 · Upper Intermediate (CEFR Level B)',
          institution: 'EF Corporate English',
          date: '23 de dezembro de 2022',
          meta: 'Nota: 93%',
        },
        {
          id: 'lang-ciple',
          category: 'languages',
          title: 'Certificado A2 Inicial de português língua estrangeira',
          institution: 'CIPLE Lisboa',
          date: '5 de setembro de 2022',
          meta: 'Nota: 88%',
        },
        {
          id: 'edu-ciie',
          category: 'education',
          title: 'Primeiros passos na docência: Ensinar na cultura digital e depois',
          institution: 'ABC, Província de Buenos Aires · CIIE',
          date: 'Agosto – Setembro 2021',
          meta: 'Aprovado',
        },
        {
          id: 'edu-flacso-neuro',
          category: 'education',
          title: 'Seminário "Neurociências e aprendizagem escolar: contribuições e perspectivas críticas"',
          institution: 'FLACSO Argentina',
          date: '1/10 a 7/11 de 2020',
        },
        {
          id: 'edu-unq',
          category: 'education',
          title: 'Especialização em Docência em Ambientes Virtuais',
          institution: 'Universidade Nacional de Quilmes',
          date: 'Julho – Novembro 2020',
          meta: 'Primeiro trimestre cursado com dois seminários aprovados',
          subItems: [
            'Educação e sociedade da informação · Nota: 10',
            'TIC e Ensino · Nota: 9',
          ],
        },
        {
          id: 'edu-unc-est',
          category: 'education',
          title: 'Seminário-oficina intensivo "Estatística aplicada aos processos educativos"',
          institution: 'Mestrado em Pesquisa Educativa · Universidade Nacional de Córdoba',
          date: '9, 10 e 11 de setembro de 2020',
          meta: 'Nota: 10',
        },
        {
          id: 'edu-infod',
          category: 'education',
          title: 'Cursos de formação docente 2020',
          institution: 'INFoD · Ministério da Educação da Nação Argentina',
          date: 'Abril – Junho 2020',
          subItems: [
            'Ambientes colaborativos para o ensino e aprendizagem das ciências sociais · Nota: 10',
            'Educar hoje. Crianças, adolescentes e jovens contemporâneos · Nota: 9',
          ],
        },
        {
          id: 'conf-hackaton',
          category: 'conferences',
          title: 'Hackathon de dados educacionais 2019',
          institution: 'Argentinos por la Educación · Buenos Aires',
          date: '1 e 2 de junho de 2019',
        },
        {
          id: 'conf-foss4g',
          category: 'conferences',
          title: 'Conferência de Geomática Livre FOSS4G 2019',
          institution: 'Centro Cultural San Martín · Buenos Aires',
          date: '11 e 12 de abril de 2019',
          meta: 'Participante',
        },
        {
          id: 'conf-wallace',
          category: 'conferences',
          title: 'IX Jornadas de Pesquisa em Antropologia Social Santiago Wallace',
          institution: 'Universidade de Buenos Aires',
          date: '27 a 29 de novembro de 2018',
          meta: 'Participante',
        },
        {
          id: 'conf-rosario',
          category: 'conferences',
          title:
            'XIV Jornadas Rosarinas de Antropologia Sociocultural: "Antropologia(s) no contexto sociopolítico atual"',
          institution: 'Universidade Nacional de Rosario',
          date: '5 e 6 de outubro de 2017',
          meta: 'Participante',
        },
        {
          id: 'pub-hidalgo',
          category: 'publications',
          title:
            '"El papel de la reflexión metodológica y la actualidad de la observación-participante en la antropología contemporánea. Entrevista a Cecilia Hidalgo."',
          institution: 'Revista digital QueHaceres · Departamento de Antropologia, UBA',
          date: '2019',
          meta: 'Número 4 · Coautoria com Liebling, Porsella e Villahoz',
        },
      ],
    },
    contact: {
      windowTitle: 'Contato',
      heading: 'Vamos conversar?',
      subtitle: 'Aberta para trocar ideias sobre engenharia de dados, tecnologia e sociedade ou projetos interdisciplinares.',
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'E-mail copiado',
      sendEmail: 'Enviar e-mail',
      backToTop: 'Voltar ao topo',
      copyright: '© Analía Noemí Perez',
    },
  },
};
