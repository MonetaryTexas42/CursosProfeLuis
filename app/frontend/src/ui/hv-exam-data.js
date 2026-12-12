// Examen de Habilidad Verbal (ECOEMS).
//
// 30 reactivos con clave y explicación:
//   · 14 de Comprensión de lectura (4 textos breves, como vienen en ECOEMS)
//   · 16 "tipo examen" ECOEMS: 6 analogías, 6 sinónimos y 4 antónimos
//
// Estructura por pregunta:
//   id             identificador estable
//   sectionKey     sección a la que pertenece
//   sectionTitle   título de la sección
//   sectionNum     número de sección (1-4)
//   texto          (opcional) texto breve para preguntas de comprensión
//   prompt         enunciado de la pregunta
//   options        cuatro opciones (A-D)
//   correctIndex   índice de la opción correcta
//   explanation    justificación breve

export const HV_META = {
  titulo: 'Examen de Habilidad Verbal',
  descripcion: 'Comprensión de lectura, analogías, sinónimos y antónimos con el formato del examen ECOEMS. Contesta con calma: cada pregunta guarda tu respuesta automáticamente.',
  secciones: 4,
  preguntas: 30,
  tipoExamen: 16,
  minutosSugeridos: 40
};

export const HV_SECCIONES = [
  { id: 'hv-u01', num: 1, titulo: 'Comprensión de lectura', preguntas: 14 },
  { id: 'hv-u02', num: 2, titulo: 'Analogías entre palabras', preguntas: 6 },
  { id: 'hv-u03', num: 3, titulo: 'Palabras con significado similar', preguntas: 6 },
  { id: 'hv-u04', num: 4, titulo: 'Palabras con significado opuesto', preguntas: 4 }
];

const T1_RECICLAJE = [
  'En México se generan alrededor de 120 mil toneladas de residuos plásticos al día, pero apenas una fracción se recicla. Las campañas de separación en escuelas y mercados lograron que el reciclaje creciera 23% el año pasado. Los especialistas explican que el problema no es solo recolectar el plástico: también hay que limpiarlo, clasificarlo y encontrar quién lo compre para transformarlo. Por eso, dicen, reciclar no es el primer paso, sino el último: lo primero es reducir el consumo y reutilizar los envases. Sin embargo, reconocen que cada botella separada correctamente cuenta, porque evita que el material termine enterrado o flotando en ríos y mares.'
].join('\n\n');

const T2_IDIOMAS = [
  'Aprender un segundo idioma no es un lujo: es una ventaja que se acumula con los años. Quien estudia una lengua extranjera no solo memoriza palabras; entrena la atención, porque debe distinguir sonidos y estructuras nuevas, y ejercita la memoria al asociar significados. Varios estudios señalan que los bilingües resuelven mejor ciertos problemas que exigen concentración y flexibilidad mental. Algunos dirán que las aplicaciones traducen todo y que ya no hace falta esforzarse. Pero traducir no es lo mismo que pensar en otro idioma: quien solo traduce entiende el mensaje, pero no la cultura ni los matices que trae consigo. Además, en un mundo conectado, el idioma abre puertas laborales y académicas que ninguna aplicación puede abrir por sí sola. No se trata de dominar veinte lenguas, sino de abrir la mente a otras formas de nombrar el mundo.'
].join('\n\n');

const T3_CASA = [
  'La casa de la abuela olía a pan y a leña. En la cocina, el reloj de pared marcaba las horas con un tic-tac que parecía contar los recuerdos. Desde la ventana se veía el patio, donde el naranjo dejaba caer sus frutas al suelo, como si regalara lo que ya no podía sostener. La abuela decía que las cosas viejas no se tiran: se guardan, porque guardan a su vez las historias de quienes las usaron. Por eso en su sala había sillas de tres épocas distintas y un espejo con el azogue gastado, donde ella juraba que todavía se asomaba el abuelo. Nadie le creía, pero nadie se atrevía a mirar el espejo de noche.'
].join('\n\n');

const T4_ABEJAS = [
  'Las abejas cumplen una función que pocas personas notan: mientras buscan néctar, transportan polen de una flor a otra y permiten que las plantas produzcan frutos y semillas. Se calcula que cerca de un tercio de los alimentos que consumimos depende, directa o indirectamente, de la polinización. Sin embargo, las poblaciones de abejas están disminuyendo en varias regiones del mundo por el uso de ciertos plaguicidas, la pérdida de flores silvestres y el cambio climático. Los científicos proponen soluciones sencillas: sembrar flores nativas, reducir el uso de químicos en jardines y proteger los espacios verdes. No se trata solo de salvar a un insecto: se trata de proteger la cadena que pone comida en nuestra mesa.'
].join('\n\n');

export const HV_PREGUNTAS = [
  // ===== Sección 1 · Comprensión de lectura (14) =====
  {
    id: 'hv-01',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T1_RECICLAJE,
    prompt: '1. La idea principal del texto es que…',
    options: [
      'el reciclaje de plásticos creció 23% gracias a las escuelas y los mercados',
      'reciclar ayuda, pero la prioridad es reducir el consumo y reutilizar los envases',
      'México produce demasiadas botellas de plástico al día y no sabe qué hacer con ellas',
      'los especialistas prohíben enterrar el plástico porque contamina ríos y mares'
    ],
    correctIndex: 1,
    explanation: 'El texto reconoce el avance del reciclaje, pero concluye que lo primero es reducir y reutilizar; reciclar es el último paso.'
  },
  {
    id: 'hv-02',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T1_RECICLAJE,
    prompt: '2. Según el texto, ¿cuánto creció el reciclaje el año pasado?',
    options: ['Un 23%', 'Un 32%', 'Un 12%', 'Un 30%'],
    correctIndex: 0,
    explanation: 'El texto indica de manera literal: "el reciclaje creciera 23% el año pasado".'
  },
  {
    id: 'hv-03',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T1_RECICLAJE,
    prompt: '3. ¿Por qué dicen los especialistas que reciclar es el último paso?',
    options: [
      'Porque primero hay que comprar más plástico para que el proceso funcione',
      'Porque el plástico debe limpiarse, clasificarse y venderse, y antes conviene reducir y reutilizar',
      'Porque las escuelas no tienen botes suficientes para separar la basura',
      'Porque enterrar el plástico es más rápido y barato que reciclarlo'
    ],
    correctIndex: 1,
    explanation: 'El texto explica que reciclar exige limpiar, clasificar y vender el material; por eso la primera opción es reducir y reutilizar.'
  },
  {
    id: 'hv-04',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T1_RECICLAJE,
    prompt: '4. En la frase "cada botella separada correctamente cuenta", la palabra cuenta significa que…',
    options: [
      'las botellas se deben contar una por una antes de tirarlas',
      'solo las botellas grandes valen la pena para el reciclaje',
      'cada acción individual suma y tiene valor para evitar que el plástico contamine',
      'las botellas separadas se venden a mejor precio en los mercados'
    ],
    correctIndex: 2,
    explanation: 'En contexto, "cuenta" quiere decir que cada pequeña acción importa, porque evita que el material termine en ríos o mares.'
  },
  {
    id: 'hv-05',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T2_IDIOMAS,
    prompt: '5. ¿Cuál es la tesis principal del texto?',
    options: [
      'Las aplicaciones de traducción hacen innecesario estudiar otros idiomas',
      'Aprender un idioma entrena la mente y abre oportunidades que la traducción no da',
      'Es necesario dominar veinte lenguas para tener éxito en el mundo actual',
      'Los bilingües tienen mejor memoria que las demás personas'
    ],
    correctIndex: 1,
    explanation: 'El texto sostiene que estudiar un idioma entrena atención y memoria, y abre puertas laborales y académicas que traducir no puede abrir.'
  },
  {
    id: 'hv-06',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T2_IDIOMAS,
    prompt: '6. ¿Qué argumento usa el autor contra quienes dicen que las aplicaciones ya traducen todo?',
    options: [
      'Que las aplicaciones son caras y no todos pueden pagarlas',
      'Que traducir no es lo mismo que pensar en el idioma, porque se pierden la cultura y los matices',
      'Que las aplicaciones traducen mal los textos largos y confunden al lector',
      'Que usar aplicaciones en clase está prohibido en la mayoría de las escuelas'
    ],
    correctIndex: 1,
    explanation: 'El texto distingue entre traducir (entender el mensaje) y pensar en otro idioma (captar matices y cultura).'
  },
  {
    id: 'hv-07',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T2_IDIOMAS,
    prompt: '7. ¿Qué evidencia menciona el texto a favor de aprender idiomas?',
    options: [
      'Encuestas sobre estudiantes que viajan al extranjero',
      'Estudios que señalan que los bilingües resuelven mejor ciertos problemas de concentración y flexibilidad mental',
      'Cifras de empleos mejor pagados en empresas de tecnología',
      'Testimonios de profesores de lenguas en universidades públicas'
    ],
    correctIndex: 1,
    explanation: 'El único dato concreto que aporta el texto son los estudios sobre bilingües y su mejor desempeño en problemas que exigen concentración y flexibilidad.'
  },
  {
    id: 'hv-08',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T2_IDIOMAS,
    prompt: '8. La expresión "abre puertas laborales y académicas que ninguna aplicación puede abrir por sí sola" quiere decir que…',
    options: [
      'saber otro idioma da oportunidades reales de estudio y trabajo que la tecnología no sustituye',
      'las aplicaciones están prohibidas en las oficinas y en las universidades',
      'solo quien habla inglés puede entrar a trabajar en empresas grandes',
      'las puertas de las escuelas se abren con aplicaciones de seguridad'
    ],
    correctIndex: 0,
    explanation: 'Es una metáfora: el dominio real del idioma brinda oportunidades (laborales y académicas) que una aplicación no puede conseguir por sí misma.'
  },
  {
    id: 'hv-09',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T3_CASA,
    prompt: '9. ¿Qué sensación transmite principalmente el texto?',
    options: [
      'Miedo por el espejo misterioso de la abuela',
      'Nostalgia y calidez por los recuerdos de la casa de la abuela',
      'Enfado porque la abuela no quiere tirar las cosas viejas',
      'Tristeza por la ausencia definitiva del abuelo'
    ],
    correctIndex: 1,
    explanation: 'El texto evoca olores, sonidos y objetos con cariño: transmite nostalgia y calidez, no miedo ni enojo.'
  },
  {
    id: 'hv-10',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T3_CASA,
    prompt: '10. La frase "el reloj de pared marcaba las horas con un tic-tac que parecía contar los recuerdos" sugiere que…',
    options: [
      'el reloj estaba descompuesto y sonaba raro',
      'en la casa el paso del tiempo estaba unido a la memoria de lo vivido',
      'la abuela coleccionaba relojes antiguos de distintas épocas',
      'los recuerdos se escuchaban como un reloj por las noches'
    ],
    correctIndex: 1,
    explanation: 'Es una imagen poética: el tiempo (tic-tac) se relaciona con los recuerdos, no con el mal funcionamiento del reloj.'
  },
  {
    id: 'hv-11',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T3_CASA,
    prompt: '11. En "el naranjo dejaba caer sus frutas al suelo, como si regalara lo que ya no podía sostener", la comparación significa que…',
    options: [
      'el árbol se estaba secando y perdía sus frutas por enfermedad',
      'las frutas caían de forma natural, como un gesto de entrega generosa',
      'alguien cortaba las naranjas y las dejaba tiradas en el patio',
      'la abuela regalaba las naranjas a los vecinos todas las tardes'
    ],
    correctIndex: 1,
    explanation: 'La comparación humaniza al árbol: las frutas maduras caen por su propio peso, como si el árbol las regalara.'
  },
  {
    id: 'hv-12',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T4_ABEJAS,
    prompt: '12. ¿Cuál es la función principal de las abejas según el texto?',
    options: [
      'Producir miel y cera para el consumo humano',
      'Transportar polen entre flores y permitir que las plantas den frutos y semillas',
      'Proteger los jardines de las plagas y de los insectos dañinos',
      'Avisar con su zumbido cuando va a llover'
    ],
    correctIndex: 1,
    explanation: 'El texto destaca la polinización: al buscar néctar, las abejas transportan polen y permiten frutos y semillas.'
  },
  {
    id: 'hv-13',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T4_ABEJAS,
    prompt: '13. Según el texto, ¿por qué están disminuyendo las abejas?',
    options: [
      'Por el uso de plaguicidas, la pérdida de flores silvestres y el cambio climático',
      'Porque las personas las cazan para vender su miel a precios altos',
      'Porque las abejas no encuentran reinas jóvenes en los panales',
      'Por el exceso de flores nativas en los parques y jardines'
    ],
    correctIndex: 0,
    explanation: 'El texto menciona tres causas: ciertos plaguicidas, la pérdida de flores silvestres y el cambio climático.'
  },
  {
    id: 'hv-14',
    sectionKey: 'hv-u01',
    sectionTitle: 'Comprensión de lectura',
    sectionNum: 1,
    texto: T4_ABEJAS,
    prompt: '14. La conclusión del texto es que proteger a las abejas…',
    options: [
      'solo sirve para que los jardines se vean más bonitos en primavera',
      'es importante porque de ellas depende parte de la cadena que pone comida en nuestra mesa',
      'es una tarea exclusiva de los científicos y de los apicultores',
      'resulta demasiado caro para las familias y los gobiernos'
    ],
    correctIndex: 1,
    explanation: 'El cierre del texto lo dice claramente: se trata de proteger la cadena que lleva los alimentos a nuestra mesa.'
  },

  // ===== Sección 2 · Analogías entre palabras (6, tipo examen) =====
  {
    id: 'hv-15',
    sectionKey: 'hv-u02',
    sectionTitle: 'Analogías entre palabras',
    sectionNum: 2,
    prompt: '15. Escultor es a cincel como pintor es a ______. Elige la palabra que completa la analogía.',
    options: ['lienzo', 'pincel', 'caballete', 'paleta'],
    correctIndex: 1,
    explanation: 'La relación es de oficio a herramienta característica: el escultor talla con el cincel y el pintor aplica el color con el pincel. Lienzo y caballete son soportes, no herramientas.'
  },
  {
    id: 'hv-16',
    sectionKey: 'hv-u02',
    sectionTitle: 'Analogías entre palabras',
    sectionNum: 2,
    prompt: '16. Biblioteca es a libros como museo es a ______. Elige la palabra que completa la analogía.',
    options: ['turistas', 'cuadros', 'vitrinas', 'entradas'],
    correctIndex: 1,
    explanation: 'La relación es de lugar a lo que resguarda y exhibe: la biblioteca guarda libros y el museo resguarda cuadros (obras).'
  },
  {
    id: 'hv-17',
    sectionKey: 'hv-u02',
    sectionTitle: 'Analogías entre palabras',
    sectionNum: 2,
    prompt: '17. Raíz es a árbol como cimiento es a ______. Elige la palabra que completa la analogía.',
    options: ['techo', 'puerta', 'casa', 'ventana'],
    correctIndex: 2,
    explanation: 'La relación es de parte que sostiene al todo: la raíz sostiene al árbol y el cimiento sostiene la casa.'
  },
  {
    id: 'hv-18',
    sectionKey: 'hv-u02',
    sectionTitle: 'Analogías entre palabras',
    sectionNum: 2,
    prompt: '18. Pez es a nadar como ave es a ______. Elige la palabra que completa la analogía.',
    options: ['volar', 'cantar', 'anidar', 'picotear'],
    correctIndex: 0,
    explanation: 'La relación es de animal a su forma característica de desplazarse: el pez nada y el ave vuela.'
  },
  {
    id: 'hv-19',
    sectionKey: 'hv-u02',
    sectionTitle: 'Analogías entre palabras',
    sectionNum: 2,
    prompt: '19. Pan es a trigo como queso es a ______. Elige la palabra que completa la analogía.',
    options: ['sal', 'vaca', 'leche', 'grasa'],
    correctIndex: 2,
    explanation: 'La relación es de producto a su materia prima: el pan se elabora con trigo y el queso se elabora con leche.'
  },
  {
    id: 'hv-20',
    sectionKey: 'hv-u02',
    sectionTitle: 'Analogías entre palabras',
    sectionNum: 2,
    prompt: '20. Tristeza es a llanto como alegría es a ______. Elige la palabra que completa la analogía.',
    options: ['sonrisa', 'fiesta', 'regalo', 'aplauso'],
    correctIndex: 0,
    explanation: 'La relación es de emoción a su expresión característica: la tristeza se expresa con el llanto y la alegría con la sonrisa.'
  },

  // ===== Sección 3 · Sinónimos (6, tipo examen) =====
  {
    id: 'hv-21',
    sectionKey: 'hv-u03',
    sectionTitle: 'Palabras con significado similar',
    sectionNum: 3,
    prompt: '21. Elige la palabra con el significado MÁS parecido a EFÍMERO.',
    options: ['eterno', 'pasajero', 'pesado', 'oscuro'],
    correctIndex: 1,
    explanation: 'Efímero significa que dura muy poco tiempo; su sinónimo más cercano es "pasajero".'
  },
  {
    id: 'hv-22',
    sectionKey: 'hv-u03',
    sectionTitle: 'Palabras con significado similar',
    sectionNum: 3,
    prompt: '22. Elige la palabra con el significado MÁS parecido a PROLIJO.',
    options: ['descuidado', 'breve', 'minucioso', 'rápido'],
    correctIndex: 2,
    explanation: 'Prolijo se refiere a algo hecho con esmero y detalle; equivale a "minucioso" o "cuidadoso".'
  },
  {
    id: 'hv-23',
    sectionKey: 'hv-u03',
    sectionTitle: 'Palabras con significado similar',
    sectionNum: 3,
    prompt: '23. Elige la palabra con el significado MÁS parecido a CONCISO.',
    options: ['detallado', 'extenso', 'breve', 'confuso'],
    correctIndex: 2,
    explanation: 'Conciso significa expresado con pocas palabras y exactitud; su sinónimo es "breve".'
  },
  {
    id: 'hv-24',
    sectionKey: 'hv-u03',
    sectionTitle: 'Palabras con significado similar',
    sectionNum: 3,
    prompt: '24. Elige la palabra con el significado MÁS parecido a VERAZ.',
    options: ['falso', 'sincero', 'callado', 'dudoso'],
    correctIndex: 1,
    explanation: 'Veraz significa que dice o contiene la verdad; equivale a "sincero" o "verdadero".'
  },
  {
    id: 'hv-25',
    sectionKey: 'hv-u03',
    sectionTitle: 'Palabras con significado similar',
    sectionNum: 3,
    prompt: '25. Elige la palabra con el significado MÁS parecido a ÍNTEGRO.',
    options: ['corrupto', 'honesto', 'indeciso', 'frágil'],
    correctIndex: 1,
    explanation: 'Íntegro, referido a una persona, significa recto y de principios firmes; su sinónimo es "honesto".'
  },
  {
    id: 'hv-26',
    sectionKey: 'hv-u03',
    sectionTitle: 'Palabras con significado similar',
    sectionNum: 3,
    prompt: '26. Elige la palabra con el significado MÁS parecido a INCIPIENTE.',
    options: ['maduro', 'final', 'inicial', 'constante'],
    correctIndex: 2,
    explanation: 'Incipiente significa que apenas comienza; equivale a "inicial" o "naciente".'
  },

  // ===== Sección 4 · Antónimos (4, tipo examen) =====
  {
    id: 'hv-27',
    sectionKey: 'hv-u04',
    sectionTitle: 'Palabras con significado opuesto',
    sectionNum: 4,
    prompt: '27. Elige la palabra con el significado OPUESTO a OPULENTO.',
    options: ['rico', 'lujoso', 'austero', 'abundante'],
    correctIndex: 2,
    explanation: 'Opulento significa lleno de riqueza y lujo; su opuesto es "austero" (sobrio, sin lujos).'
  },
  {
    id: 'hv-28',
    sectionKey: 'hv-u04',
    sectionTitle: 'Palabras con significado opuesto',
    sectionNum: 4,
    prompt: '28. Elige la palabra con el significado OPUESTO a HOSTIL.',
    options: ['agresivo', 'violento', 'amistoso', 'frío'],
    correctIndex: 2,
    explanation: 'Hostil significa enemigo o agresivo; su opuesto es "amistoso" o "cordial".'
  },
  {
    id: 'hv-29',
    sectionKey: 'hv-u04',
    sectionTitle: 'Palabras con significado opuesto',
    sectionNum: 4,
    prompt: '29. Elige la palabra con el significado OPUESTO a ESCASO.',
    options: ['raro', 'abundante', 'limitado', 'pequeño'],
    correctIndex: 1,
    explanation: 'Escaso significa poco o insuficiente; su opuesto es "abundante".'
  },
  {
    id: 'hv-30',
    sectionKey: 'hv-u04',
    sectionTitle: 'Palabras con significado opuesto',
    sectionNum: 4,
    prompt: '30. Elige la palabra con el significado OPUESTO a ERRAR.',
    options: ['fallar', 'equivocarse', 'acertar', 'dudar'],
    correctIndex: 2,
    explanation: 'Errar significa fallar o equivocarse; su opuesto es "acertar".'
  }
];
