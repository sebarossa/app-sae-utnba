import type { IconName } from '../lib/icons';
import { vigente } from '../lib/fechas';

// Actividades puntuales de las áreas: charlas, jornadas, talleres, encuestas.
// Para sumar una, agregá un objeto acá: su ficha y el destacado del inicio
// salen solos. Cuando pasa la fecha, poné estado: 'cerrada'.

export type Actividad = {
  slug: string;
  nombre: string;
  /** Área que la organiza, tal como se muestra en la etiqueta. */
  area: string;
  /** Slug del área, para listarla en su página. Vacío si es de la SAE en general. */
  areaSlug?: string;
  /** Fecha en formato ISO, solo para ordenar. */
  fechaISO: string;
  /** Último día en que se muestra. Sin esto, no vence (una encuesta abierta). */
  venceISO?: string;
  subtitulo: string;
  resumen: string;
  /** Una encuesta online no tiene fecha ni lugar: usa `resaltados`. */
  cuando?: string;
  donde?: string;
  /** Reemplaza al par fecha + lugar en las tarjetas. */
  resaltados?: { icono: IconName; texto: string }[];
  estado: 'abierta' | 'cerrada';
  destacadaEnHome?: boolean;
  /** Va en la franja de arriba del inicio, antes que todo lo demás. */
  prioritariaEnHome?: boolean;

  hero: { kicker: string; titulo: string; texto: string; pills: string[]; imagen?: string };
  intro: string[];
  datosKicker?: string;
  datosTitulo?: string;
  datos?: { clave: string; valor: string }[];
  disertanteKicker?: string;
  disertante?: {
    nombre: string;
    texto: string;
    foto?: string;
    /** El bloque va sobre fondo oscuro, para logos blancos. */
    oscuro?: boolean;
    enlace?: { texto: string; url: string };
  };
  /** Un número grande que vale la pena destacar. */
  dato?: { numero: string; texto: string };
  /** Varias fechas, cada una con su inscripción. Reemplaza a `datos`. */
  jornadas?: {
    etiqueta: string;
    sede: string;
    /** Último día en que se muestra esta jornada. */
    venceISO?: string;
    /** Versión breve para píldoras y tarjetas. */
    corto?: string;
    datos: { clave: string; valor: string }[];
    cta: { texto: string; url: string };
  }[];
  temarioKicker?: string;
  temarioTitulo?: string;
  temario?: { titulo: string; texto: string }[];
  temarioNota?: string;
  /** Contenido plegable, como las recomendaciones de una campaña. */
  desplegables?: { titulo: string; texto?: string; items?: string[] }[];
  /** Enlace a otra pieza relacionada. Con `venceISO` desaparece solo. */
  enlace?: {
    kicker: string;
    titulo: string;
    texto: string;
    cta: string;
    url: string;
    venceISO?: string;
  };
  inscripcion?: { texto: string; cta: string; url: string };
  cierreKicker?: string;
  cierreTitulo?: string;
};

export const ACTIVIDADES: Actividad[] = [
  {
    slug: 'taller-ansiedad-frustracion',
    nombre: 'Ansiedad y frustración',
    area: 'Salud',
    areaSlug: 'salud',
    fechaISO: '2026-12-14',
    venceISO: '2026-12-14',
    subtitulo: 'Salud mental · Taller gratuito',
    resumen:
      'Un espacio para frenar un rato antes de los finales, entender la ansiedad y llevarte herramientas concretas para manejarla.',
    cuando: 'Lunes 14 de diciembre · 18:30 h',
    donde: 'Medrano, Aula 506 · y online',
    estado: 'abierta',
    destacadaEnHome: true,

    hero: {
      kicker: 'Taller teórico-práctico · Gratuito',
      titulo: 'Ansiedad y frustración',
      texto:
        'En el contexto universitario: entender lo que nos pasa. Un taller abierto a toda la Facultad, presencial en Medrano o por Zoom.',
      pills: ['Lun 14/12 · 18:30 h', 'Medrano · Aula 506', '+ Online por Zoom'],
    },

    intro: [
      'El fin de año viene cargado de balances, exámenes y entregas. Si sentís que la presión te está ganando, desde la Secretaría de Asuntos Estudiantiles proponemos un espacio para frenar un rato, escuchar, entender lo que nos pasa y llevarnos herramientas concretas para manejarlo mejor.',
      'El taller está abierto a estudiantes, docentes y nodocentes de toda la Facultad.',
    ],

    datosKicker: 'Modalidad híbrida',
    datosTitulo: 'Vení o seguilo online',
    datos: [
      { clave: 'Día', valor: 'Lunes 14 de diciembre' },
      { clave: 'Hora', valor: '18:30 h · dura una hora y media' },
      { clave: 'Presencial', valor: 'Sede Medrano, Aula 506 · con merienda' },
      { clave: 'Online', valor: 'Por Zoom · ID 849 1541 2103, código 827274' },
      { clave: 'Entrada', valor: 'Gratis, con inscripción previa' },
      { clave: 'Abierto a', valor: 'Estudiantes, docentes y nodocentes' },
      { clave: 'Llevá', valor: 'A voluntad, un alimento no perecedero para las acciones solidarias' },
    ],

    temarioKicker: 'El taller',
    temarioTitulo: 'Qué vamos a trabajar',
    temario: [
      {
        titulo: 'Salud mental en la universidad',
        texto:
          'Qué muestran los datos sobre ansiedad y depresión en jóvenes que llegan a estudios superiores, y qué son el TDAH y el TEA.',
      },
      {
        titulo: 'Ansiedad ante los exámenes',
        texto:
          'Cómo se arma la respuesta de ansiedad, qué pensamientos la alimentan y qué hacer con la frustración cuando algo no sale como esperábamos.',
      },
      {
        titulo: 'Práctica guiada',
        texto:
          'Técnicas de regulación emocional: respiración controlada y consciente. Reestructuración cognitiva.',
      },
      {
        titulo: 'Recursos para pedir ayuda',
        texto: 'Líneas y servicios públicos de atención, y por qué es importante consultar a tiempo.',
      },
    ],
    temarioNota: 'Compartir lo que te pasa durante los ejercicios es siempre voluntario.',

    disertanteKicker: 'Quién lo dicta',
    disertante: {
      nombre: 'Lic. Alejandro Masin',
      texto:
        'Psicólogo clínico recibido en la UBA, trabaja en un equipo de terapia cognitivo-conductual y tiene un máster en terapias conductuales para niños, adolescentes y adultos. Es ayudante de Metodología de la Investigación en la Facultad de Psicología de la UBA e investiga en el cruce entre neurociencias, psicología e inteligencia artificial en la Universidad de la Defensa Nacional y en Exactas. En 2025 recibió un premio por su trabajo sobre primeros auxilios psicológicos en rescatistas.',
    },

    enlace: {
      kicker: 'Si no podés venir',
      titulo: 'Seguilo por Zoom',
      texto:
        'Entrá a las 18:30 desde acá; conviene conectarse unos minutos antes. Si el botón no te abre, buscá la reunión 849 1541 2103 con el código 827274.',
      cta: 'Entrar al Zoom',
      url: 'https://us06web.zoom.us/j/84915412103?pwd=cijiXEUYLaq5icyHvXB2w4g2b1XuiT.1',
      venceISO: '2026-12-14',
    },

    inscripcion: {
      texto:
        'Es gratis. Si venís al aula, inscribite para que sepamos cuántos somos; si lo seguís por Zoom, el link está acá arriba.',
      cta: 'Inscribirme al taller',
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSeDDpW70xQaaU2qg-pU-lQx_dm__-ygJMWiMlzafVH8pIRfnA/viewform?usp=header',
    },
    cierreKicker: 'Lunes 14 de diciembre · 18:30 h',
    cierreTitulo: 'Te esperamos el lunes 14.',
  },
  {
    slug: 'encuesta-situacion-laboral',
    nombre: 'Encuesta de Situación Laboral y Académica',
    area: 'Secretaría de Asuntos Estudiantiles',
    fechaISO: '2026-12-03',
    subtitulo: 'Relevamiento · Estudio y trabajo',
    resumen:
      'Queremos saber cuánto trabajan, cuánto ganan y cómo combinan el trabajo con la cursada quienes estudian en la UTN.BA.',
    resaltados: [
      { icono: 'reloj', texto: 'Menos de 4 minutos' },
      { icono: 'candado', texto: '100% anónima' },
    ],
    estado: 'abierta',
    destacadaEnHome: false,
    prioritariaEnHome: true,

    hero: {
      kicker: 'Relevamiento · Estudio y trabajo',
      titulo: '¿Estudiás y trabajás? Contanos cómo te va',
      texto:
        'Queremos conocer en profundidad la realidad laboral y económica de quienes estudian en UTN.BA: cuánto trabajan, cuánto ganan y cómo combinan el trabajo con la cursada.',
      pills: ['100% anónima', 'Menos de 4 minutos'],
    },

    intro: [
      '¡Hola! Desde la Secretaría de Asuntos Estudiantiles estamos haciendo este relevamiento para tener datos reales sobre cómo viven el estudio y el trabajo nuestros estudiantes.',
      'Con tus respuestas vamos a poder diseñar mejores herramientas de acompañamiento. No hace falta que trabajes para responder: también nos sirve saber si estás buscando trabajo o si hoy solo estudiás.',
    ],

    datosKicker: 'Confidencialidad',
    datosTitulo: 'Nadie sabe quién respondió',
    datos: [
      { clave: 'Anónima', valor: 'No pedimos mail, nombre ni legajo' },
      { clave: 'Análisis', valor: 'Solo estadístico y con datos agregados' },
      { clave: 'Duración', valor: 'Menos de 4 minutos' },
      { clave: 'Resultados', valor: 'Los vamos a publicar cuando cierre la encuesta' },
    ],

    temarioKicker: 'Para qué la hacemos',
    temarioTitulo: 'Lo que vamos a hacer con tus respuestas',
    temario: [
      {
        titulo: 'Pasantías',
        texto: 'Ampliar los convenios con empresas para que haya más y mejores oportunidades.',
      },
      {
        titulo: 'Becas',
        texto: 'Fortalecer el programa y que llegue a quienes más lo necesitan.',
      },
      {
        titulo: 'Horarios',
        texto: 'Gestionar bandas horarias de cursada acordes a quienes trabajan.',
      },
      {
        titulo: 'Estudio y trabajo',
        texto: 'Facilitar que puedas avanzar en la carrera sin dejar de trabajar.',
      },
    ],

    inscripcion: {
      texto:
        '¡Gracias por tu tiempo y tu aporte a la Facultad! Si tenés compañeros de cursada, pasales el link.',
      cta: 'Completar la encuesta',
      url: 'https://forms.gle/T7sUwrmve981Suk1A',
    },
    cierreKicker: 'Anónima · Menos de 4 minutos',
    cierreTitulo: 'Cuantas más respuestas, mejores datos.',
  },
  {
    slug: 'cancer-de-mama',
    nombre: 'Prevención del cáncer de mama',
    area: 'Salud',
    areaSlug: 'salud',
    fechaISO: '2026-11-11',
    venceISO: '2026-11-11',
    subtitulo: 'Salud · Charla abierta',
    resumen:
      'Cuándo hacerse un control, cómo es el autoexamen y cómo acompañar a alguien que atraviesa la enfermedad. Junto a MACMA.',
    cuando: 'Miércoles 11 de noviembre · 16:30 h',
    donde: 'Sede Medrano · Aula 509',
    estado: 'abierta',
    destacadaEnHome: true,

    hero: {
      kicker: 'Concientización · #RosaTodoElAño',
      titulo: 'Detectado a tiempo, el cáncer de mama se cura.',
      texto:
        'Una charla abierta sobre prevención, detección temprana y acompañamiento, junto a MACMA, la asociación civil formada por mujeres que atravesaron la enfermedad.',
      pills: ['Miércoles 11/11 · 16:30 h', 'Sede Medrano · Aula 509'],
    },

    intro: [
      'Desde el Área de Salud de la Secretaría de Asuntos Estudiantiles te invitamos a la Charla abierta de Concientización y Prevención del Cáncer de Mama, que organizamos junto a MACMA, el Movimiento Ayuda Cáncer de Mama.',
      'Octubre ya pasó, pero el cuidado no tiene fecha. Casi siempre pensamos que es un tema que no nos toca y, sin embargo, la mayoría de las personas diagnosticadas no tiene antecedentes familiares, y también puede aparecer en hombres. Saber cuándo hacerse un control y cómo hacer el autoexamen marca la diferencia.',
      'La charla también tiene un bloque sobre algo de lo que se habla poco: cómo acompañar a una amiga, una compañera o alguien de la familia que está atravesando la enfermedad.',
    ],

    dato: { numero: '9 de cada 10', texto: 'casos detectados a tiempo son curables' },

    datos: [
      { clave: 'Fecha', valor: 'Miércoles 11 de noviembre' },
      { clave: 'Horario', valor: '16:30 h' },
      { clave: 'Lugar', valor: 'Sede Medrano, Aula 509' },
      { clave: 'Para', valor: 'Estudiantes, docentes, nodocentes, graduados y comunidad en general' },
      { clave: 'Inscripción', valor: 'Libre y gratuita, con inscripción previa' },
    ],

    disertanteKicker: 'Junto a',
    disertante: {
      nombre: 'MACMA',
      texto:
        'El Movimiento Ayuda Cáncer de Mama es una asociación civil sin fines de lucro integrada por mujeres que transitaron la enfermedad. Hace 29 años acompaña a pacientes y a sus familias, y lleva realizadas más de 3.500 mamografías gratuitas y más de 38 campañas de concientización.',
      foto: 'https://res.cloudinary.com/pu6xe6eg/image/upload/q_auto,f_auto,h_180/v1794244725/logo_macma_rosa.png',
      oscuro: true,
      enlace: { texto: '@macma.ong', url: 'https://www.instagram.com/macma.ong' },
    },

    temario: [
      {
        titulo: 'Detección temprana',
        texto:
          'Por qué los controles periódicos, mamografía y ecografía mamaria, salvan vidas; qué señales conviene mirar y cómo hacer el autoexamen.',
      },
      {
        titulo: 'Mitos y factores de riesgo',
        texto:
          'La mayoría de las personas diagnosticadas no tiene antecedentes familiares conocidos, y cerca del 1 % de los casos se da en hombres. Qué es mito y qué no.',
      },
      {
        titulo: 'Acompañar y contener',
        texto:
          'Cómo escuchar y acompañar a alguien que atraviesa la enfermedad, en la familia, el trabajo o la facultad, desde la empatía y la validación.',
      },
      {
        titulo: '#RosaTodoElAño',
        texto:
          'Por qué la prevención y el cuidado no pueden quedar solo en octubre. Al final hay un espacio para preguntas.',
      },
    ],

    inscripcion: {
      texto:
        'La actividad es libre y gratuita. Completá el formulario para que podamos organizar el aula, y si conocés a alguien a quien le pueda servir, pasale el dato.',
      cta: 'Inscribirme',
      url: 'https://forms.gle/WBPwtFC3ktEk6Lxs6',
    },
  },
  {
    slug: 'chernobil',
    nombre: 'Accidente de Chernóbil',
    area: 'SAE',
    fechaISO: '2026-11-05',
    venceISO: '2026-11-05',
    subtitulo: 'Clase abierta · Reactores Nucleares',
    resumen:
      'A 40 años del accidente de 1986: qué pasó en el reactor 4 y qué cambió en la seguridad nuclear. No hace falta saber de física nuclear para seguirla.',
    cuando: 'Jueves 5 de noviembre · 19 a 21 h',
    donde: 'Aula Magna · Sede Medrano',
    estado: 'abierta',
    destacadaEnHome: true,

    hero: {
      kicker: 'A 40 años del accidente de 1986',
      titulo: 'Accidente de Chernóbil',
      texto:
        'El Ing. Facundo Fraguas, docente de Reactores Nucleares en la UTN.BA y trabajador de Nucleoeléctrica Argentina, repasa qué pasó en el reactor 4 y qué cambió en la seguridad nuclear después de aquella madrugada.',
      pills: ['Jueves 05/11 · 19 a 21 h', 'Abierta a la comunidad'],
      imagen: 'https://res.cloudinary.com/pu6xe6eg/image/upload/q_auto,f_auto,w_1200/v1792706652/portada.jpg',
    },

    intro: [
      'El jueves 5 de noviembre, de 19 a 21 h, abrimos una clase de la cátedra de Reactores Nucleares para toda la comunidad de la UTN.BA: un análisis del accidente nuclear de 1986, a 40 años.',
      'La clase arranca con preguntas y respuestas para poner en común lo que ya sabemos del tema, y desde ahí avanza sobre las causas del accidente y los aprendizajes que dejó para el diseño y la operación de centrales nucleares en todo el mundo, incluida la Argentina.',
      'No hace falta ser estudiante de Química ni saber de física nuclear para seguirla. Si te interesa la energía, la ingeniería de seguridad, o simplemente siempre quisiste entender qué pasó, es para vos.',
    ],

    datos: [
      { clave: 'Fecha', valor: 'Jueves 5 de noviembre' },
      { clave: 'Horario', valor: 'De 19 a 21 h' },
      { clave: 'Lugar', valor: 'Aula Magna de la UTN.BA' },
      { clave: 'Cupo', valor: 'Abierta a toda la comunidad, hasta agotar la sala' },
    ],

    disertante: {
      nombre: 'Ing. Facundo Fraguas',
      texto:
        'Ingeniero Químico por la UTN.BA, especialista en Reactores Nucleares (UNSAM) y magíster en Energía (UBA). Trabaja desde 2015 en Nucleoeléctrica Argentina. En la UTN.BA es profesor adjunto de Reactores Nucleares, y dirige el posgrado en Energía Nuclear de la FIUBA.',
      foto: 'https://res.cloudinary.com/pu6xe6eg/image/upload/c_fill,g_face,w_240,h_240,q_auto,f_auto/v1792707901/FACUNDO.jpg',
    },

    temarioTitulo: 'Lo que vamos a ver',
    temario: [
      {
        titulo: 'Qué pasó el 26 de abril de 1986',
        texto: 'La secuencia de hechos en el reactor 4 de la central.',
      },
      {
        titulo: 'Las causas',
        texto: 'Diseño del reactor, decisiones de operación y cultura de seguridad.',
      },
      {
        titulo: 'Los aprendizajes',
        texto:
          'Qué cambió en la seguridad nuclear y cómo se aplica hoy en las centrales argentinas.',
      },
    ],

    inscripcion: {
      texto:
        'Los lugares son limitados a la capacidad del Aula Magna. Completá el formulario y te confirmamos por mail.',
      cta: 'Inscribirme',
      url: 'https://forms.gle/3Ex1CVq1peRtSobd6',
    },
  },
  {
    slug: 'campana-donacion-sangre',
    nombre: 'Campaña de donación de sangre',
    area: 'Salud',
    areaSlug: 'salud',
    fechaISO: '2026-11-02',
    venceISO: '2026-11-24',
    subtitulo: 'Salud · Campaña',
    resumen:
      'Jornadas en noviembre con la Fundación Hemocentro y el Hospital Gutiérrez, en la Facultad. Cada una tiene su propia inscripción.',
    estado: 'abierta',
    destacadaEnHome: true,

    hero: {
      kicker: 'Donación de sangre',
      titulo: 'Donar sin salir de la facu',
      texto:
        'En noviembre los equipos de la Fundación Hemocentro Buenos Aires y del Hospital de Niños Ricardo Gutiérrez vienen a la Facultad. Elegí la fecha que te quede más cómoda y anotate.',
      pills: [],
    },

    intro: [
      'Una donación lleva menos de una hora entre la entrevista, el chequeo y la extracción, y con ese medio litro de sangre se puede ayudar a más de un paciente.',
      'Cada jornada tiene su propia inscripción. Abajo están los datos de las que siguen abiertas, los requisitos para donar y qué hacer antes y después.',
    ],

    jornadas: [
      {
        etiqueta: 'Hospital de Niños Ricardo Gutiérrez',
        sede: 'Sede Campus',
        venceISO: '2026-11-05',
        corto: 'Jueves 5/11 · Campus',
        datos: [
          { clave: 'Fecha', valor: 'Jueves 5 de noviembre' },
          { clave: 'Horario', valor: 'De 8 a 12 h' },
          { clave: 'Lugar', valor: 'Sede Campus, Auditorio' },
        ],
        cta: { texto: 'Inscribirme para el 5/11', url: 'https://forms.gle/sPgjDaxsYcTkspMc9' },
      },
      {
        etiqueta: 'Fundación Hemocentro Buenos Aires',
        sede: 'Sede Campus',
        venceISO: '2026-11-24',
        corto: 'Martes 24/11 · Campus',
        datos: [
          { clave: 'Fecha', valor: 'Martes 24 de noviembre' },
          { clave: 'Horario', valor: 'De 9 a 12:30 h. Elegís tu turno al inscribirte' },
          { clave: 'Lugar', valor: 'Sede Campus, Auditorio' },
        ],
        cta: { texto: 'Inscribirme para el 24/11', url: 'https://v2.soloturnos.com/agenda/utn--campus' },
      },
    ],

    temarioKicker: 'Requisitos',
    temarioTitulo: '¿Podés donar?',
    temario: [
      {
        titulo: 'Edad, peso y salud',
        texto: 'Tener entre 18 y 65 años, pesar 50 kg o más y estar con buena salud.',
      },
      {
        titulo: 'Última donación',
        texto: 'Que hayan pasado 4 meses si sos varón, o 6 meses si sos mujer.',
      },
      {
        titulo: 'Tatuajes, piercings y estudios',
        texto:
          'Esperar 6 meses después de un tatuaje, piercing, acupuntura, transfusión, endoscopía o colonoscopía.',
      },
      {
        titulo: 'Embarazo',
        texto: 'No estar embarazada y, si tuviste un parto, que hayan pasado 6 meses.',
      },
      {
        titulo: 'Medicación y viajes',
        texto:
          'No te impiden donar, pero contalo en la entrevista. Si viajaste fuera del país en el último año, avisá a dónde.',
      },
    ],
    temarioNota:
      'Antes de la extracción vas a tener una entrevista confidencial con un profesional. Respondé con sinceridad: es lo que garantiza que la sangre llegue segura a quien la recibe.',

    desplegables: [
      {
        titulo: 'Antes de donar',
        items: [
          'Llevá tu DNI o registro de conducir.',
          'No vengas en ayunas: desayuná algo liviano.',
          'Calculá alrededor de una hora entre el ingreso, la entrevista, el chequeo y la extracción.',
        ],
      },
      {
        titulo: 'Después de donar',
        items: [
          'Quedate hasta que el equipo te diga que podés irte, y aprovechá el refrigerio.',
          'Durante el resto del día tomá mucho líquido, no fumes ni tomes alcohol enseguida, y esperá unas horas para sacarte la gasa.',
          'Si te mareás, avisá: sentate con la cabeza entre las rodillas o acostate con las piernas levantadas.',
          'Si el pinchazo sangra, levantá el brazo y hacé presión durante 15 minutos. Si se forma un moretón, poné una compresa fría.',
        ],
      },
      {
        titulo: 'Para reponer hierro',
        texto:
          'En los días siguientes sumá carnes rojas magras, pollo, pescado, huevos, legumbres o verduras de hoja oscura, y acompañalas con cítricos, que ayudan a absorber el hierro.',
        items: [
          'Evitá el mate, el té, el café y las gaseosas junto con esas comidas, porque dificultan la absorción.',
        ],
      },
    ],

  },
  {
    slug: 'encuesta-salud-mental',
    nombre: 'Encuesta de Salud Mental',
    area: 'Salud',
    areaSlug: 'salud',
    fechaISO: '2026-10-10',
    venceISO: '2026-10-10',
    subtitulo: 'Bienestar · Encuesta anónima',
    resumen:
      'Cinco minutos, sin dar tu nombre. Lo que respondas nos sirve para entender cómo está la comunidad y acompañar mejor.',
    resaltados: [
      { icono: 'reloj', texto: '5 minutos' },
      { icono: 'candado', texto: '100% anónima' },
    ],
    estado: 'cerrada',
    destacadaEnHome: false,

    hero: {
      kicker: '10 de octubre · Día Mundial de la Salud Mental',
      titulo: 'Queremos escucharte',
      texto:
        'Ayudanos a mejorar la comunidad tecnológica respondiendo una encuesta breve sobre cómo estás hoy.',
      pills: ['100% anónima', 'Solo 5 minutos'],
    },

    intro: [
      'En el marco del Día Mundial de la Salud Mental, desde la Secretaría de Asuntos Estudiantiles te invitamos a responder nuestra Encuesta sobre Salud Mental.',
      'Queremos conocer y comprender el bienestar de toda la comunidad tecnológica para seguir fortaleciendo el acompañamiento institucional.',
      'Porque tu salud mental y tu bienestar son prioridad en la UTN.BA.',
    ],

    datosKicker: 'La encuesta',
    datosTitulo: 'En pocas palabras',
    datos: [
      { clave: 'Duración', valor: '5 minutos' },
      { clave: 'Formato', valor: '100% anónima' },
      { clave: 'Para', valor: 'Estudiantes de todas las especialidades' },
    ],

    temarioKicker: 'Por qué tu respuesta importa',
    temarioTitulo: 'Tu aporte, en concreto',
    temario: [
      {
        titulo: 'Detectar necesidades',
        texto: 'Entender qué está pasando hoy en la comunidad estudiantil.',
      },
      {
        titulo: 'Crear mejores estrategias',
        texto: 'Diseñar acciones de acompañamiento a partir de lo que nos cuentes.',
      },
      {
        titulo: 'Con total confidencialidad',
        texto: 'No se pide nombre, legajo ni mail. Nadie puede saber quién respondió qué.',
      },
    ],

    inscripcion: {
      texto: 'Te invitamos a completarla. Gracias por acompañarnos y sumar tu aporte.',
      cta: 'Completar la encuesta',
      url: 'https://docs.google.com/forms/d/e/1FAIpQLScfGTrsfpApzmU5D_RZNT4aabjItS8xnyzXDDZ69c7MlJam0Q/viewform',
    },
    cierreKicker: '5 minutos · 100% anónima',
    cierreTitulo: 'Tu respuesta suma.',
  },
  {
    slug: 'donacion-sangre',
    nombre: 'La ingeniería detrás de una donación de sangre',
    area: 'Salud',
    areaSlug: 'salud',
    fechaISO: '2026-10-30',
    venceISO: '2026-10-30',
    subtitulo: 'Salud · Charla abierta',
    resumen:
      'El recorrido completo de la sangre, desde que sale del donante hasta que llega al paciente. No hace falta saber nada del tema.',
    cuando: 'Viernes 30 de octubre · 14 h',
    donde: 'Sede Medrano',
    estado: 'abierta',
    destacadaEnHome: true,

    hero: {
      kicker: 'Fundación Hemocentro Buenos Aires',
      titulo: '¿Qué ingeniería hay detrás de una donación de sangre?',
      texto:
        'Una charla sobre donación de sangre, tecnología y seguridad transfusional, abierta a toda la comunidad de la UTN.BA.',
      pills: ['Viernes 30/10 · 14 h', 'Sede Medrano'],
    },

    intro: [
      'La Fundación Hemocentro Buenos Aires invita a toda la comunidad de la UTN.BA a una charla abierta para conocer el recorrido completo de la sangre, desde que sale del donante hasta que llega al paciente.',
      'Donar es un acto solidario, pero también es parte de un sistema científico, tecnológico y humano que tiene que funcionar con seguridad en cada paso.',
      'No se requieren conocimientos previos.',
    ],

    datos: [
      { clave: 'Fecha', valor: 'Viernes 30 de octubre' },
      { clave: 'Horario', valor: '14 h' },
      { clave: 'Lugar', valor: 'Sede Medrano' },
    ],

    disertante: {
      nombre: 'Tec. Fernando M. Couto',
      texto:
        'Técnico Superior en Hemoterapia (M.N. 535), de la Fundación Hemocentro Buenos Aires.',
      enlace: { texto: 'Conocé más sobre Hemocentro', url: 'https://www.hemocentro.org/informacion' },
    },

    temarioTitulo: 'Del donante al paciente',
    temario: [
      { titulo: 'La extracción', texto: 'Diseño de agujas y bolsas.' },
      { titulo: 'El procesamiento', texto: 'Separación de hemocomponentes.' },
      { titulo: 'El análisis', texto: 'Biología molecular y período de ventana.' },
      {
        titulo: 'Conservación y distribución',
        texto: 'Cadena de frío, trazabilidad y logística.',
      },
      {
        titulo: 'Las personas',
        texto: 'Factores humanos en un sistema que no admite errores.',
      },
    ],

    inscripcion: {
      texto:
        'Detrás de cada donación hay un sistema entero. Vení a conocerlo por dentro: completá el formulario para reservar tu lugar.',
      cta: 'Inscribirme',
      url: 'https://docs.google.com/forms/d/e/1FAIpQLScVAmlNbaMW1e6pPCpsks4EuDcqk0APdkDhwVbkYQB4dGmo9w/viewform',
    },
  },
  {
    slug: 'fotoeducacion',
    nombre: 'Fotoeducación y prevención del cáncer de piel',
    area: 'Salud',
    areaSlug: 'salud',
    fechaISO: '2026-11-05',
    venceISO: '2026-11-05',
    subtitulo: 'Salud · Charla abierta',
    resumen:
      'Cómo revisar tus lunares, cómo elegir un protector solar que de verdad te cubra, y qué puede —y qué no— la inteligencia artificial en dermatología.',
    cuando: 'Jueves 5 de noviembre · 18 h',
    donde: 'Sede Campus · Auditorio',
    estado: 'abierta',
    destacadaEnHome: true,

    hero: {
      kicker: 'Jornada de Fotoeducación',
      titulo: 'Cuidar la piel del sol, con datos y con tecnología.',
      texto:
        'Una charla sobre prevención y detección temprana del cáncer de piel, a cargo de la dermatóloga María Pía Pedalino. También vamos a ver qué puede hacer hoy la inteligencia artificial en dermatología y cuáles son sus límites.',
      pills: ['Jueves 5/11 · 18 h', 'Sede Campus · Auditorio'],
    },

    intro: [
      'Desde la Secretaría de Asuntos Estudiantiles te invitamos a la Jornada de Fotoeducación, Innovación Tecnológica y Prevención del Cáncer de Piel, una actividad de salud pensada para toda la comunidad de la UTN.BA. Esta vez se hace en la Sede Campus, así pueden aprovecharla quienes cursan allá.',
      'Pasamos muchas horas al sol entre la cursada, el viaje y el fin de semana, y casi nunca nos fijamos en lo que eso le hace a la piel. En la charla vas a aprender a revisar tus lunares con la regla del ABCDE, a elegir un protector solar que realmente te cubra y a reconocer cuándo conviene hacer una consulta.',
      'Para quienes estudian ingeniería hay un bloque especialmente interesante: cómo se entrenan los algoritmos de visión por computadora que analizan imágenes de la piel, qué sensores y wearables miden la radiación UV en tiempo real, y por qué ninguno de esos sistemas reemplaza el ojo de un especialista.',
    ],

    datosTitulo: 'Te esperamos en Campus',
    datos: [
      { clave: 'Fecha', valor: 'Jueves 5 de noviembre' },
      { clave: 'Horario', valor: '18 h' },
      { clave: 'Lugar', valor: 'Sede Campus, Auditorio' },
      { clave: 'Inscripción', valor: 'Previa, con el formulario de esta página' },
    ],

    disertante: {
      nombre: 'Dra. María Pía Pedalino',
      texto:
        'Médica pediatra, especialista en dermatología infantil y estética (M.N. 137.677). La jornada cuenta con el apoyo de los laboratorios Andrómaco y La Roche-Posay.',
    },

    temario: [
      {
        titulo: 'Prevención y detección temprana',
        texto:
          'Qué dicen los datos epidemiológicos, cómo aparecen los melanomas, la regla del ABCDE para el autoexamen de lunares y los factores de riesgo que sí podemos modificar.',
      },
      {
        titulo: 'Radiación solar y fotoprotección',
        texto:
          'El espectro electromagnético y cómo daña a las células de la piel, cómo elegir un protector solar y qué cuidados especiales necesitan los chicos.',
      },
      {
        titulo: 'Inteligencia artificial en dermatología',
        texto:
          'Entrenamiento de algoritmos, visión por computadora y aplicaciones reales, junto con sus límites: falsos positivos y negativos, sesgos de entrenamiento y la piel como órgano integral.',
      },
      {
        titulo: 'Gadgets y tratamientos no invasivos',
        texto:
          'Parches, sensores UV portátiles, anillos y smartwatches que miden la exposición solar, y tratamientos como luz LED, radiofrecuencia y terapia fotodinámica. Al final hay un espacio para preguntas.',
      },
    ],

    inscripcion: {
      texto:
        'Completá el formulario para que podamos organizar el aula. Si conocés a alguien a quien le pueda servir, pasale el dato.',
      cta: 'Inscribirme',
      url: 'https://forms.gle/sYUuQEXgi1fqHRiV7',
    },
  },
];

export const getActividad = (slug: string) => ACTIVIDADES.find((a) => a.slug === slug);

/** Las jornadas de una campaña cuya fecha todavía no pasó. */
export const jornadasVigentes = (a: Actividad) =>
  (a.jornadas ?? []).filter((j) => vigente(j.venceISO));

/**
 * Par de datos para las tarjetas. En una campaña de varias fechas se
 * calcula sobre las jornadas que siguen en pie, así no queda anunciando
 * una fecha que ya pasó.
 */
export const resaltadosDe = (a: Actividad): { icono: IconName; texto: string }[] => {
  if (a.resaltados) return a.resaltados;

  const jornadas = jornadasVigentes(a);
  if (jornadas.length > 0) {
    const cuando =
      jornadas.length === 1
        ? (jornadas[0].corto ?? 'Una jornada')
        : `${jornadas.length} jornadas por delante`;
    const sedes = [...new Set(jornadas.map((j) => j.sede))].join(' y ');
    return [
      { icono: 'reloj', texto: cuando },
      { icono: 'pin', texto: sedes },
    ];
  }

  return [
    { icono: 'reloj' as IconName, texto: a.cuando },
    { icono: 'pin' as IconName, texto: a.donde },
  ].filter((r): r is { icono: IconName; texto: string } => Boolean(r.texto));
};

const porFecha = (a: Actividad, b: Actividad) => a.fechaISO.localeCompare(b.fechaISO);

/** Una actividad se muestra si está abierta y su fecha no pasó. */
export const estaVigente = (a: Actividad) => a.estado === 'abierta' && vigente(a.venceISO);

/** Vigentes y marcadas para el inicio, la más próxima primero. */
export const actividadesDestacadas = () =>
  ACTIVIDADES.filter((a) => a.destacadaEnHome && estaVigente(a)).sort(porFecha);

/** Lo que va arriba de todo en el inicio, antes del viaje y las actividades. */
export const actividadesPrioritarias = () =>
  ACTIVIDADES.filter((a) => a.prioritariaEnHome && estaVigente(a)).sort(porFecha);

/** Vigentes de un área, para listarlas en su página. */
export const actividadesDeArea = (areaSlug: string) =>
  ACTIVIDADES.filter((a) => a.areaSlug === areaSlug && estaVigente(a)).sort(porFecha);
