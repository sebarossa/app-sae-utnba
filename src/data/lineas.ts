// Guía de líneas gratuitas de atención pública en salud mental, consumos
// problemáticos y toxicología. Es material de consulta: no vence.
//
// Para sumar o corregir una línea, editá este archivo; la página /lineas-de-ayuda
// se arma sola. En `marcar` va el número tal como lo tiene que discar el
// teléfono: sin espacios ni paréntesis, y con +54 cuando lleva característica.
//
// El acento distingue el alcance: rojo para la Ciudad y el Gran Buenos Aires,
// dorado para la Provincia y las líneas de todo el país.

export type Telefono = {
  /** Cómo se muestra. */
  numero: string;
  /** Cómo se disca, para el enlace tel:. */
  marcar: string;
  /** Aclaración corta al lado del número. */
  nota?: string;
};

export type Linea = {
  nombre: string;
  telefonos: Telefono[];
  /** Dirección, horarios o lo que convenga saber antes de llamar. */
  nota?: string;
  acento: 'rojo' | 'dorado';
};

export type Grupo = {
  kicker: string;
  titulo: string;
  /** Cada bloque puede llevar su propio rótulo, como "En CABA". */
  bloques: { titulo?: string; lineas: Linea[] }[];
};

/** Lo primero de la página: el número al que hay que llamar si hay riesgo. */
export const EMERGENCIA = {
  kicker: 'Emergencias médicas',
  titulo: 'Si hay riesgo, llamá ya',
  texto:
    'Si hay intención o daño consumado, no esperes: llamá al 107, al 911 o al servicio de emergencias de tu obra social.',
  numeros: [
    { numero: '107', marcar: '107', donde: 'CABA y varios partidos del GBA' },
    { numero: '911', marcar: '911', donde: 'Todo el país' },
  ],
};

export const INTRO = [
  'Desde la Secretaría de Asuntos Estudiantiles te acercamos esta guía con líneas gratuitas de atención pública en salud mental, consumos problemáticos y toxicología, en la Ciudad y la Provincia de Buenos Aires.',
  'Guardala y compartila con quien pueda necesitarla.',
];

export const GRUPOS: Grupo[] = [
  {
    kicker: 'Asistencia telefónica gratuita',
    titulo: 'Personas en crisis o con riesgo de suicidio',
    bloques: [
      {
        lineas: [
          {
            nombre: 'Ciudad de Buenos Aires y Gran Buenos Aires',
            telefonos: [{ numero: '135', marcar: '135', nota: 'Línea gratuita' }],
            acento: 'rojo',
          },
          {
            nombre: 'Todo el país · Centro de Asistencia al Suicida (CAS)',
            telefonos: [
              { numero: '0800-345-1435', marcar: '08003451435' },
              { numero: '(011) 5275-1135', marcar: '+541152751135' },
            ],
            acento: 'dorado',
          },
        ],
      },
    ],
  },
  {
    kicker: 'Orientación',
    titulo: 'Salud mental',
    bloques: [
      {
        lineas: [
          {
            nombre: 'Ciudad de Buenos Aires · Salud Mental Responde',
            telefonos: [{ numero: '0800-333-1665', marcar: '08003331665' }],
            nota: 'Gratuita y confidencial.',
            acento: 'rojo',
          },
          {
            nombre: 'Provincia de Buenos Aires · Línea de acompañamiento en salud mental',
            telefonos: [{ numero: '0800-222-5462', marcar: '08002225462' }],
            nota: 'Gratuita y confidencial.',
            acento: 'dorado',
          },
          {
            nombre: 'Todo el país · Orientación y apoyo en la urgencia de salud mental',
            telefonos: [{ numero: '0800-999-0091', marcar: '08009990091' }],
            nota: 'Gratuita y confidencial.',
            acento: 'dorado',
          },
        ],
      },
    ],
  },
  {
    kicker: 'Consumos problemáticos',
    titulo: 'Guardias toxicológicas',
    bloques: [
      {
        titulo: 'En CABA',
        lineas: [
          {
            nombre: 'Hospital General de Agudos “Dr. J. A. Fernández”',
            telefonos: [
              { numero: '(011) 4808-2655', marcar: '+541148082655' },
              { numero: '(011) 4808-2600', marcar: '+541148082600' },
            ],
            nota: 'Cerviño 3356. Urgencias 24 h y atención interdisciplinaria.',
            acento: 'rojo',
          },
          {
            nombre: 'Hospital General de Niños “Dr. Ricardo Gutiérrez”',
            telefonos: [
              { numero: '(011) 4962-2011', marcar: '+541149622011', nota: 'Urgencias 24 h' },
              { numero: '0800-444-8694', marcar: '08004448694', nota: 'Urgencias 24 h' },
              { numero: '(011) 4962-2247', marcar: '+541149622247', nota: 'Adultos, consulta 24 h' },
              { numero: '(011) 4962-6666', marcar: '+541149626666', nota: 'Adultos, consulta 24 h' },
            ],
            nota: 'Sánchez de Bustamante 1330. Tiene además Guardia Interdisciplinaria de Salud Mental para chicos y adolescentes de hasta 18 años.',
            acento: 'rojo',
          },
          {
            nombre: 'Hospital General de Niños “Dr. Pedro de Elizalde”',
            telefonos: [
              { numero: '(011) 4307-7491', marcar: '+541143077491' },
              { numero: '(011) 4307-5842', marcar: '+541143075842' },
              { numero: '(011) 4300-2115', marcar: '+541143002115', nota: 'Asistencia 24 h' },
              { numero: '(011) 4362-6063', marcar: '+541143626063', nota: 'Asistencia 24 h' },
            ],
            nota: 'Av. Montes de Oca 40. Tiene además Guardia Interdisciplinaria de Salud Mental para chicos y adolescentes de hasta 18 años.',
            acento: 'rojo',
          },
        ],
      },
      {
        titulo: 'En Gran Buenos Aires y Provincia',
        lineas: [
          {
            nombre: 'Servicio de Toxicología · Hospital de Niños de La Plata',
            telefonos: [
              { numero: '(0221) 451-5555', marcar: '+542214515555' },
              { numero: '0800-222-9911', marcar: '08002229911' },
            ],
            nota: 'Calle 14 N.º 1631, La Plata. Las 24 horas, todos los días del año.',
            acento: 'dorado',
          },
          {
            nombre: 'Departamento de Toxicología · Hospital “San José” (Pergamino)',
            telefonos: [
              { numero: '(02477) 42-9792', marcar: '+542477429792' },
              { numero: '(02477) 42-9799', marcar: '+542477429799', nota: 'Int. 259' },
            ],
            nota: 'Atención de 8 a 14 h.',
            acento: 'dorado',
          },
        ],
      },
    ],
  },
];
