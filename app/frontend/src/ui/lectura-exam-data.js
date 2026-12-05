// Segundo examen de Español · Comprensión lectora (borrador).
//
// Contenido preparado para integrarse después al banco del examen final
// (hoy el banco se arma con las preguntas `quiz` de las unidades publicadas).
// Por ahora se previsualiza en /lectura-examen.html.
//
// Estructura por pregunta:
//   id             identificador estable
//   lecturaId      lectura a la que pertenece
//   prompt         enunciado de la pregunta
//   options        cuatro opciones (A-D)
//   correctIndex   índice de la opción correcta
//   explanation    justificación breve (se muestra al profesor/tras responder)

export const LECTURAS = [
  {
    id: 'lec-1',
    tipo: 'Texto literario · Cuento',
    titulo: 'La llave de madera',
    autor: 'Anónimo',
    texto: [
      'El abuelo Simón pasaba las tardes en su taller, rodeado de serrín y de herramientas que brillaban por el uso. Un día, su nieto Emiliano, de doce años, le preguntó por qué seguía tallando figuras si ya casi nadie se las compraba.',
      '—No tallo para vender —respondió el abuelo sin levantar la vista—. Tallo para no olvidar cómo se hace.',
      'Emiliano no entendió. Durante semanas observó cómo las manos del abuelo convertían bloques de cedro en pájaros, flores y pequeñas casas. Al final del verano, el abuelo le dio una caja con su nombre grabado. Dentro había una llave de madera, tosca pero pulida con paciencia.',
      '—Esta llave no abre puertas —dijo el abuelo—. Abre las ganas de hacer las cosas con las manos. Si algún día sientes que todo se compra y nada se vale, tócala y recuerda lo que aprendiste aquí.',
      'Años después, Emiliano se convirtió en carpintero. En su taller conserva, colgada junto a la puerta, aquella llave de madera. Sus clientes creen que es un adorno. Él sabe que es un recordatorio.'
    ].join('\n\n')
  },
  {
    id: 'lec-2',
    tipo: 'Texto informativo · Divulgación científica',
    titulo: '¿Qué hace el cerebro mientras dormimos?',
    autor: 'Revista de divulgación',
    texto: [
      'Dormir no es apagar el cuerpo: es una de las actividades más intensas del día. Mientras descansamos, el cerebro repasa lo aprendido, ordena la información del día y consolida los recuerdos importantes. Durante la fase de sueño profundo, las neuronas se sincronizan en ondas lentas y "ensayan" una y otra vez las conexiones que se formaron mientras estudiábamos.',
      'Un grupo de investigadores pidió a estudiantes aprender una lista de palabras por la mañana. La mitad durmió una siesta de noventa minutos; la otra mitad permaneció despierta. Al evaluarlos por la tarde, quienes durmieron recordaron casi un treinta por ciento más de palabras.',
      'Además de fijar recuerdos, el sueño permite limpiar los desechos que las células acumulan durante el día. Por eso los médicos insisten: dormir menos de siete horas no es un logro de personas ocupadas, sino un riesgo para la memoria y el aprendizaje.',
      'Así que la próxima vez que alguien te diga que estudiar de madrugada es mejor, recuerda: la mejor estrategia de estudio empieza por una buena noche de sueño.'
    ].join('\n\n')
  },
  {
    id: 'lec-3',
    tipo: 'Texto argumentativo · Artículo de opinión',
    titulo: 'Leer en papel, pensar mejor',
    autor: 'Columna de opinión',
    texto: [
      'Cada vez más estudiantes leen sus libros en pantallas, y no hay nada de malo en ello: las versiones digitales son baratas, ligeras y ecológicas. Sin embargo, algunos estudios recientes sugieren que leer en papel favorece la comprensión profunda, sobre todo en textos largos.',
      '¿La razón? El papel ofrece pistas físicas que la pantalla no da: sabemos cuánto llevamos leído, dónde apareció una idea y podemos subrayar o escribir al margen sin interrupciones. Esas pequeñas acciones convierten la lectura en un acto de todo el cuerpo, no solo de la vista.',
      'Quienes defienden la lectura digital dirán, con razón, que la pantalla permite buscar palabras al instante, cambiar el tamaño de la letra y cargar cientos de libros en un solo aparato. Ninguna de esas ventajas desaparece por reconocer que, para estudiar a fondo, el papel sigue siendo un aliado difícil de superar.',
      'No se trata, pues, de elegir un bando: se trata de elegir bien según el propósito. Para una novela rápida, la pantalla funciona. Para estudiar, subrayar y regresar a las ideas, el papel todavía tiene la última palabra.'
    ].join('\n\n')
  }
];

export const EXAMEN_LECTURAS = [
  // ---- Lectura 1 · Cuento ----
  {
    id: 'q-01',
    lecturaId: 'lec-1',
    prompt: '¿Cuál es la idea central del cuento?',
    options: [
      'El conocimiento que se transmite de una generación a otra vale más que el dinero.',
      'La carpintería es el oficio más completo que puede aprender un joven.',
      'Los abuelos siempre tienen razón cuando enseñan a sus nietos.',
      'Es importante ahorrar para comprar herramientas de buena calidad.'
    ],
    correctIndex: 0,
    explanation: 'El abuelo no talla para vender, sino para "no olvidar cómo se hace"; la llave de madera simboliza ese saber transmitido a Emiliano, que después lo convierte en su oficio.'
  },
  {
    id: 'q-02',
    lecturaId: 'lec-1',
    prompt: 'A partir de lo que hace y dice el abuelo, se puede inferir que es una persona…',
    options: [
      'ambiciosa, porque quiere que su nieto herede el taller.',
      'orgullosa, porque presume de sus figuras de cedro.',
      'sabia y paciente, porque enseña con el ejemplo y sin apresurar a su nieto.',
      'triste, porque ya nadie compra sus figuras.'
    ],
    correctIndex: 2,
    explanation: 'El abuelo responde con calma, deja que Emiliano observe durante semanas y le entrega una lección simbólica: todo eso revela sabiduría y paciencia, no tristeza ni orgullo.'
  },
  {
    id: 'q-03',
    lecturaId: 'lec-1',
    prompt: 'En el texto, la frase "no tallo para vender, tallo para no olvidar cómo se hace" significa que el abuelo…',
    options: [
      'prefiere regalar sus figuras en lugar de cobrar por ellas.',
      'considera su trabajo una forma de conservar viva su habilidad.',
      'ha perdido la memoria y necesita mantenerse ocupado.',
      'desea que Emiliano compre el taller cuando crezca.'
    ],
    correctIndex: 1,
    explanation: 'El abuelo no busca clientes ni ganancias: tallar es su manera de ejercitar y conservar lo aprendido. "No olvidar cómo se hace" remite a conservar la habilidad.'
  },
  {
    id: 'q-04',
    lecturaId: 'lec-1',
    prompt: '¿Qué representa la llave de madera en el cuento?',
    options: [
      'La herencia económica que el abuelo deja a su nieto.',
      'Un adorno del taller que Emiliano conserva por nostalgia.',
      'El recuerdo de las tardes de verano en casa del abuelo.',
      'El aprendizaje del oficio y el valor de crear con las propias manos.'
    ],
    correctIndex: 3,
    explanation: 'El abuelo lo explica: la llave "abre las ganas de hacer las cosas con las manos". Es un símbolo del aprendizaje y del valor del trabajo manual, no de dinero ni simple nostalgia.'
  },

  // ---- Lectura 2 · Texto informativo ----
  {
    id: 'q-05',
    lecturaId: 'lec-2',
    prompt: '¿Cuál es el propósito principal del texto?',
    options: [
      'Convencer a los estudiantes de que dejen de usar pantallas.',
      'Explicar por qué el sueño es importante para la memoria y el aprendizaje.',
      'Criticar a las personas que duermen menos de siete horas.',
      'Demostrar que las siestas son mejores que dormir de noche.'
    ],
    correctIndex: 1,
    explanation: 'El texto describe, con apoyo de un estudio, cómo el sueño consolida recuerdos y limpia el cerebro; su propósito es informar sobre esa relación, no criticar ni prohibir.'
  },
  {
    id: 'q-06',
    lecturaId: 'lec-2',
    prompt: 'Según el estudio que menciona el texto, los estudiantes que tomaron una siesta…',
    options: [
      'aprendieron la lista de palabras más rápido por la mañana.',
      'recordaron casi un treinta por ciento más de palabras.',
      'confundieron las palabras al despertar.',
      'obtuvieron el mismo resultado que quienes permanecieron despiertos.'
    ],
    correctIndex: 1,
    explanation: 'El texto lo afirma de manera explícita: quienes durmieron noventa minutos recordaron casi un 30% más de palabras que quienes no durmieron.'
  },
  {
    id: 'q-07',
    lecturaId: 'lec-2',
    prompt: '¿Qué estructura sigue el texto?',
    options: [
      'Presenta un problema, describe un experimento, expone beneficios y cierra con una recomendación.',
      'Narra una historia personal para después sacar una moraleja.',
      'Compara dos opiniones contrarias sobre el descanso escolar.',
      'Ordena cronológicamente los descubrimientos sobre el sueño.'
    ],
    correctIndex: 0,
    explanation: 'El texto plantea la importancia del sueño (problema), relata el estudio de la siesta (evidencia), menciona otros beneficios y termina con un consejo práctico.'
  },
  {
    id: 'q-08',
    lecturaId: 'lec-2',
    prompt: 'En la oración "el cerebro… consolida los recuerdos importantes", la palabra CONSOLIDA significa…',
    options: [
      'borra',
      'mezcla',
      'hace fuertes y estables',
      'cuenta una y otra vez'
    ],
    correctIndex: 2,
    explanation: '"Consolidar" quiere decir hacer algo firme y estable; en el texto, el sueño vuelve sólidos y duraderos los recuerdos, no los borra ni los mezcla.'
  },

  // ---- Lectura 3 · Texto argumentativo ----
  {
    id: 'q-09',
    lecturaId: 'lec-3',
    prompt: '¿Cuál es la tesis que defiende el autor?',
    options: [
      'Los libros digitales deben sustituir a los libros de papel.',
      'Leer en papel favorece la comprensión profunda de textos largos.',
      'Las pantallas dañan la vista de los estudiantes.',
      'Subrayar los libros es una costumbre que ya no se necesita.'
    ],
    correctIndex: 1,
    explanation: 'La tesis aparece desde el primer párrafo: "leer en papel favorece la comprensión profunda, sobre todo en textos largos". El resto del texto la sostiene.'
  },
  {
    id: 'q-10',
    lecturaId: 'lec-3',
    prompt: '¿Qué argumento usa el autor para defender su postura?',
    options: [
      'El papel es más barato que cualquier dispositivo electrónico.',
      'Los libros impresos nunca se quedan sin batería.',
      'El papel ofrece pistas físicas (avance, ubicación de ideas, márgenes) que ayudan a comprender.',
      'Leer en pantalla provoca insomnio en la mayoría de los estudiantes.'
    ],
    correctIndex: 2,
    explanation: 'El autor explica que saber cuánto llevamos leído, dónde apareció una idea y poder escribir al margen convierten la lectura en un acto que favorece la comprensión.'
  },
  {
    id: 'q-11',
    lecturaId: 'lec-3',
    prompt: '¿Qué ventaja de la lectura digital reconoce el autor como válida?',
    options: [
      'Buscar palabras al instante, ajustar el tamaño de letra y cargar muchos libros en un aparato.',
      'Leer más rápido sin perder comprensión.',
      'Estudiar sin necesidad de dormir bien.',
      'Subrayar con colores ilimitados.'
    ],
    correctIndex: 0,
    explanation: 'El autor cita textualmente las ventajas digitales —búsqueda instantánea, letra ajustable, cientos de libros— y acepta que no desaparecen por defender el papel.'
  },
  {
    id: 'q-12',
    lecturaId: 'lec-3',
    prompt: 'De acuerdo con la conclusión del texto, la mejor actitud ante el papel y la pantalla es…',
    options: [
      'usar siempre papel, porque la pantalla no sirve para nada.',
      'usar siempre pantallas, porque son más modernas.',
      'elegir el soporte según el propósito: pantalla para lecturas rápidas y papel para estudiar a fondo.',
      'regalar los dispositivos y regresar a las bibliotecas.'
    ],
    correctIndex: 2,
    explanation: 'El cierre es explícito: "se trata de elegir bien según el propósito"; la pantalla sirve para novelas rápidas y el papel para estudiar, subrayar y volver a las ideas.'
  }
];

// Mapa rápido de lectura por id para las vistas.
export const LECTURA_MAP = Object.fromEntries(LECTURAS.map((lectura) => [lectura.id, lectura]));

export const EXAMEN_LECTURA_META = {
  titulo: 'Examen de Español · Lectura y comprensión',
  descripcion: 'Segundo examen de Español: 3 lecturas y 12 preguntas de opción múltiple con explicación de cada respuesta. Pensado para complementar el examen final por temas.',
  lecturas: LECTURAS.length,
  preguntas: EXAMEN_LECTURAS.length,
  minutosSugeridos: 30
};
