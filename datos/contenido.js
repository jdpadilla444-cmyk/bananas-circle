/*
  ============================================================
  CONTENIDO DEL SITIO DE BANANAS CIRCLE
  ============================================================
  Este es el único archivo que necesitas editar para cambiar textos,
  enlaces, categorías, fuentes, reglas o cifras.

  Reglas para editar sin romper nada:
  - Cambia solo el texto que está entre comillas "así".
  - Si el texto lleva comillas dobles dentro, usa «comillas latinas».
  - Cada elemento de una lista termina en coma, salvo el último (si sobra
    una coma no pasa nada).
  - Cualquier texto con la forma [FALTA: algo] aparece resaltado en la
    página. Cuando tengas el dato, reemplaza el marcador entero.
  - Los valores true / false (sin comillas) encienden o apagan bloques.
  ============================================================
*/

window.BANANAS = {

  // ---------- Enlaces generales ----------
  enlaces: {
    // Enlace de invitación permanente (Invitar personas › Editar enlace › Caducidad: Nunca).
    // Mientras esté vacío, los botones muestran un marcador [FALTA].
    discord: "https://discord.gg/3bxJEF9WyC",
    // Correo de la comunidad. Escríbelo como "mailto:direccion@dominio.com".
    // Vacío = marcador [FALTA].
    contacto: "mailto:bananascircle@gmail.com",
    contactoTexto: "bananascircle@gmail.com",
    // Correo del fundador y administrador. Vacío = no se muestra.
    contactoFundador: "mailto:jdpadilla404@gmail.com",
    contactoFundadorTexto: "jdpadilla404@gmail.com"
  },

  // ---------- Menú (botón de tres líneas del encabezado) ----------
  menu: {
    // Redes sociales de Bananas Circle. Una línea por red, por ejemplo:
    //   { nombre: "Instagram", url: "https://www.instagram.com/tu-cuenta" },
    // Mientras la lista esté vacía, el menú muestra un marcador [FALTA].
    redes: [
      { nombre: "Facebook", url: "https://www.facebook.com/profile.php?id=61597668321758" },
      { nombre: "Instagram", url: "https://www.instagram.com/bananascircle/" }
    ]
  },

  // ---------- Portada ----------
  portada: {
    antetitulo: "Servidor de Discord en español · filosofía, debate e intercambio de conocimiento",
    pregunta: "¿Cuándo fue la última vez que un argumento te hizo cambiar de opinión?",
    // Palabra de la pregunta que se resalta en amarillo (debe aparecer tal cual en la pregunta).
    destacar: "argumento",
    proposito: "Formar una comunidad activa en el intercambio de conocimiento, donde cada participante se transforma mediante la reflexión.",
    botonPrincipal: "Pedir entrada al Discord"
  },

  // ---------- Franjas de frase ----------
  // Reglas reales del servidor, a gran tamaño, en franjas de papel.
  // La primera va después de la portada; la segunda, después del recorrido.
  // Usa siempre el texto literal de #reglas.
  frases: [
    {
      origen: "Regla II · Lógica, Debates y Falacias",
      cita: "«Todo es subjetivo» y «todo es relativo» no son respuestas aceptables.",
      sigue: "Construye argumentos de verdad y toma el riesgo de equivocarte."
    }
  ],

  // ---------- El origen ----------
  // Vista aparte (#origen). Cada elemento de «parrafos» es un párrafo.
  origen: {
    etiqueta: "El origen",
    titulo: "¿Por qué Bananas Circle?",
    entradilla: "Un espacio para el intercambio de conocimiento y la reflexión, nacido en Urabá.",
    parrafos: [
      "Bananas Circle surge de una necesidad de la región y del departamento: un espacio dedicado específicamente al intercambio de conocimiento y a la reflexión.",
      "Se creó en un medio digital, un servidor de Discord, para conseguir mayor alcance.",
      "El nombre viene de su lugar de origen. El proyecto empezó en Urabá Antioquia, una región conocida por su industria bananera."
    ],
    firma: "Julián Padilla · fundador y administrador"
  },

  // ---------- Herramientas para argumentar ----------
  // Vista aparte (#herramientas). Material de apoyo redactado para la página:
  // no forma parte de las reglas del servidor.
  herramientas: {
    etiqueta: "Herramientas",
    titulo: "¿Cómo se argumenta bien?",
    entradilla: "Las reglas piden argumentos de verdad y nada de falacias. Aquí está, con ejemplos, qué significa eso en la práctica.",
    argumento: {
      titulo: "Cómo armar un argumento",
      pasos: [
        { nombre: "La afirmación", texto: "Di en una sola frase qué sostienes. Si no cabe en una frase, todavía no está clara." },
        { nombre: "Las razones", texto: "Explica por qué lo sostienes. Cada razón debe poder discutirse por separado." },
        { nombre: "La evidencia", texto: "Respalda cada razón con datos, estudios, ejemplos o textos, y di de dónde salen." },
        { nombre: "La objeción más fuerte", texto: "Plantea tú mismo la mejor crítica a tu postura y respóndela. Si no encuentras ninguna, no has buscado lo suficiente." }
      ],
      cierre: "Y si el otro tiene un argumento mejor, cambiar de opinión no es perder la discusión."
    },
    citar: {
      titulo: "Cómo citar una fuente",
      puntos: [
        "Quién lo dice: el autor o el medio.",
        "Dónde y cuándo: el título, la publicación y la fecha.",
        "El enlace, si existe, para que los demás puedan comprobarlo.",
        "Separa lo que dice la fuente de lo que tú interpretas de ella."
      ],
      plantilla: "Según [autor o medio], en «[título]» ([fecha]): [la idea, con tus palabras]. Enlace: [dirección].",
      nota: "Para conocer la orientación de los medios del feed, mira la sección Las fuentes y el canal #explicación-de-las-revistas."
    },
    falacias: {
      titulo: "Diez falacias comunes",
      lista: [
        { nombre: "Ad hominem", que: "Atacar a la persona en lugar de su argumento.", ejemplo: "«No le hagas caso a lo que dice sobre la IA: ni siquiera terminó la carrera.»" },
        { nombre: "Hombre de paja", que: "Deformar lo que dijo el otro para refutar una versión más fácil.", ejemplo: "«Deberíamos regular la IA en los colegios.» «O sea, que quieres prohibir la tecnología.»" },
        { nombre: "Falso dilema", que: "Presentar solo dos opciones cuando hay más.", ejemplo: "«O estás a favor del progreso o estás en contra de la ciencia.»" },
        { nombre: "Pendiente resbaladiza", que: "Suponer, sin pruebas, que un paso llevará a una cadena de consecuencias extremas.", ejemplo: "«Si dejamos que la IA corrija tareas, en diez años nadie sabrá escribir.»" },
        { nombre: "Falsa autoridad", que: "Dar algo por cierto porque lo dice alguien famoso o alguien que habla fuera de su campo.", ejemplo: "«Lo dijo un actor en una entrevista, así que debe ser verdad.»" },
        { nombre: "Apelación a la mayoría", que: "Dar algo por cierto porque mucha gente lo cree.", ejemplo: "«Millones de personas lo creen; no pueden estar todas equivocadas.»" },
        { nombre: "Generalización apresurada", que: "Sacar una conclusión general a partir de pocos casos.", ejemplo: "«Conocí a dos filósofos insoportables: los filósofos son insoportables.»" },
        { nombre: "Causa falsa", que: "Creer que algo causó otra cosa solo porque ocurrió antes.", ejemplo: "«Desde que llegó el nuevo profesor bajaron las notas: es culpa suya.»" },
        { nombre: "Inversión de la carga de la prueba", que: "Exigir que el otro demuestre que tu afirmación es falsa, en vez de demostrarla tú.", ejemplo: "«Demuéstrame que no existe. Si no puedes, es que existe.»" },
        { nombre: "Cierre relativista", que: "Usar «todo es relativo» para terminar la discusión en vez de argumentar.", ejemplo: "«Bueno, eso depende de cada quien; todo es subjetivo.»" }
      ]
    },
    nota: "Esto es un resumen. Dentro del servidor, en Recursos y Archivo, el canal #herramientas-metodo publica más contenido sobre falacias y sobre cómo argumentar correctamente. Nada de esto forma parte de las reglas del servidor, que están en su propia sección."
  },

  // ---------- Preguntas frecuentes ----------
  // Vista aparte (#preguntas). Cada elemento: p (pregunta), r (respuesta) y,
  // si hace falta, enlace { texto, destino } a otra parte de la página.
  preguntas: {
    etiqueta: "Preguntas frecuentes",
    titulo: "¿Qué suele preguntar quien llega?",
    entradilla: "Respuestas cortas a las dudas más comunes antes de pedir entrada.",
    lista: [
      { p: "¿Cuesta algo?", r: "No. Entrar y participar es gratis." },
      { p: "¿Cómo se entra?", r: "Con el enlace de invitación del botón «Pedir entrada». No es una puerta abierta: la administración revisa cada solicitud y decide quién entra." },
      { p: "¿Hay edad mínima?", r: "No." },
      { p: "¿Tengo que usar mi nombre real?", r: "Sí. Tu apodo en el servidor debe ser tu primer nombre y tu apellido, o tu primer nombre, la inicial del segundo y tu apellido. Es para formalizar el espacio.", enlace: { texto: "Ver las reglas", destino: "#reglas" } },
      { p: "¿Cada cuánto hay encuentros?", r: "Cada quince días. La primera semana se proponen y se votan los temas; la segunda es para prepararse, y el encuentro es el sábado o el domingo de esa segunda semana.", enlace: { texto: "Ver el ciclo", destino: "#ciclo" } },
      { p: "¿Puedo ir solo a escuchar?", r: "Sí. En el Círculo de Sabios puedes estar en la audiencia sin hablar. El micrófono solo hace falta para intervenir: quien quiere hablar levanta la mano, y su micrófono debe estar sin ruido de fondo." },
      { p: "¿Necesito saber del tema?", r: "No. Para eso está la semana de preparación entre el anuncio del tema y el encuentro. Lo que se pide es investigar antes de hablar en el escenario." },
      { p: "¿Quién propone los temas?", r: "Cualquier miembro, en #proponer-tema, de lunes a viernes de la semana de propuestas. Bananas Bot agrupa las propuestas y la comunidad vota en #votación-oficial." },
      { p: "¿Puedo usar la IA?", r: "Como herramienta para investigar, sí. Las reglas piden no dejar que la IA piense por ti." },
      { p: "¿Qué pasa si incumplo una regla?", r: "Depende de la gravedad. La moderación analiza cada caso y decide la sanción; en los casos graves puede ser la expulsión." },
      { p: "¿En qué idioma se habla?", r: "En español. Hay una sección en inglés, Bananas Family, que todavía está en construcción.", enlace: { texto: "Ver En obras", destino: "#en-obras" } }
    ]
  },

  // ---------- ¿Es para ti? ----------
  paraTi: {
    etiqueta: "Antes de entrar",
    titulo: "¿Es para ti?",
    entradilla: "Este servidor se sostiene sobre un contrato. Antes de leerlo entero, una prueba rápida.",
    si: [
      "Prefieres perder una discusión con buenos argumentos a ganarla gritando.",
      "Distingues entre que critiquen tu idea y que te ataquen a ti.",
      "Te parece razonable usar tu nombre real como apodo.",
      "Te interesa leer un mismo tema en revistas que lo enfocan de forma distinta.",
      "Aceptas investigar un tema antes de hablar de él en el escenario."
    ],
    no: [
      "Crees que «todo es relativo» cierra una discusión.",
      "Tu fuente principal sobre un tema es un video de TikTok.",
      "Quieres que una IA piense por ti, y no solo que te ayude a investigar.",
      "Vienes a vender un curso o a promocionar algo.",
      "Buscas un lugar donde resolver un conflicto personal."
    ],
    comoEntrar: "Con un enlace de invitación. No es una puerta abierta: la administración revisa cada solicitud y decide quién entra."
  },

  // ---------- El contrato (texto del canal #reglas) ----------
  contrato: {
    etiqueta: "Las reglas",
    titulo: "¿Qué se pide a quien entra?",
    entradilla: "Las reglas del servidor, tal como están escritas en #reglas. Cuando una regla explica su razón, la explicación es parte de la regla.",
    bloques: [
      {
        numero: "I",
        titulo: "El Contrato Social Básico",
        reglas: [
          { titulo: "Confronta la idea, no a la persona.", texto: "La finalidad de un debate no es la destrucción del ego ajeno, sino el debate mismo." },
          { titulo: "Prohibido el uso de falacias.", texto: "Si crees que un debate lo gana el que más grita, el que da el argumento final o aquel que insulta a su contraparte, no mereces estar aquí." },
          { titulo: "Cero spam.", texto: "Aquí no se va a vender ningún curso, no se va a repartir publicidad ni nada parecido." },
          { titulo: "Cero contenido NSFW o ilegal.", texto: "Este contenido será denunciado." },
          { titulo: "El drama personal es irrelevante.", texto: "Si tienes algún problema de enemistad o cualquier tipo con algún miembro, este no es el espacio para resolverlo." },
          { titulo: "No insultos.", texto: "Si utilizas un insulto en el contexto de ofender a otra persona, este será analizado por los moderadores para determinar tu sanción o castigo." },
          { titulo: "Mantén el silencio colectivo.", texto: "Procura no etiquetar a @everyone a menos que sea una emergencia extraordinaria." },
          { titulo: "Prioriza la privacidad.", texto: "No compartas información personal tuya ni de otros participantes." },
          { titulo: "Nombre de usuario.", texto: "En este server tu nickname debe ser: 1.er nombre + apellido, o 1.er nombre + inicial del 2.º nombre + apellido. Esto es con el fin de formalizar este espacio." }
        ]
      },
      {
        numero: "II",
        titulo: "Lógica, Debates y Falacias",
        reglas: [
          { titulo: "No al relativismo.", texto: "«Todo es subjetivo» y «todo es relativo» no son respuestas aceptables. Construye argumentos de verdad y toma el riesgo de equivocarte." },
          { titulo: "Defiende las teorías conspirativas con pruebas suficientes.", texto: "Si vas a defender afirmaciones extraordinarias, procura respaldarlas con pruebas." },
          { titulo: "Ver un video en TikTok no te hace experto.", texto: "Indaga y profundiza siempre en los temas, para que no creas saberlo todo cuando en realidad tu conocimiento es superficial." },
          { titulo: "Evita hacer uso de la IA.", texto: "No dejes que los LLM colonicen tu criterio; úsalos como herramientas investigativas." }
        ]
      },
      {
        numero: "III",
        titulo: "Arquitectura y Formato de El Gran Foro",
        reglas: [
          { titulo: "Aportes extensos.", texto: "Saturar el foro con mensajes extensos está prohibido. Cualquier ensayo, tesis o argumentación extensa debe compartirse mediante un enlace de Google Docs de solo lectura, junto con un texto que indique las temáticas que abordas y que motive a leer el documento." },
          { titulo: "Categorización obligatoria.", texto: "Al publicar en el foro debes aplicar las etiquetas correspondientes a las temáticas que abordas." }
        ]
      },
      {
        numero: "IV",
        titulo: "Rigor en el Escenario (Círculo de Sabios)",
        reglas: [
          { titulo: "Higiene acústica.", texto: "Usar un micrófono sin ruido de fondo es obligatorio. No se permite el uso de soundboards ni moduladores de voz." },
          { titulo: "Protocolo de intervención.", texto: "Usa la función de «levantar la mano» para pedir la palabra." }
        ]
      }
    ],
    primerosPasos: {
      titulo: "Tus primeros minutos dentro",
      pasos: [
        "Cambia tu apodo: primer nombre y apellido.",
        "Lee #reglas y la guía del servidor, en Recepción.",
        "Si tienes un tema en mente, proponlo en #proponer-tema de lunes a viernes de la semana de propuestas."
      ]
    }
  },

  // ---------- El recorrido (mapa del servidor) ----------
  // Cada estación es una categoría pública del servidor, en el orden en que
  // tiene sentido recorrerlas. Las categorías privadas van en "En obras".
  recorrido: {
    etiqueta: "El recorrido",
    titulo: "¿Cómo está organizado el servidor?",
    entradilla: "El servidor está ordenado como un camino: de la puerta de entrada al escenario. Así se recorre.",
    estaciones: [
      {
        emoji: "✉️",
        nombre: "Recepción",
        pregunta: "¿Por dónde se empieza?",
        texto: "Por aquí entra todo el mundo. Aquí están los anuncios, las reglas y la guía del servidor. También hay un canal de encuestas, para opinar sobre el servidor y conocer un poco más a los miembros (la votación de temas no se hace ahí, sino en #votación-oficial)."
      },
      {
        emoji: "📀",
        nombre: "Foro Social",
        pregunta: "¿Dónde se conversa sin orden del día?",
        texto: "El chat general. Aquí cabe la conversación cotidiana entre miembros."
      },
      {
        emoji: "🚀",
        nombre: "Feed Científico y Social",
        pregunta: "¿Qué se lee aquí?",
        texto: "Canales que reciben automáticamente los artículos de siete revistas de ciencia, pensamiento y análisis social. En #explicación-de-las-revistas hay una ficha de cada una, con su orientación. En #repositorio-colectivo cualquier miembro puede compartir enlaces.",
        enlace: { texto: "Ver las fuentes", destino: "#fuentes" }
      },
      {
        emoji: "🌍",
        nombre: "Noticias Internacionales",
        pregunta: "¿Qué está pasando fuera?",
        texto: "BBC Mundo y la sección de política de The Guardian, más un repositorio colectivo para las noticias que traigan los miembros."
      },
      {
        emoji: "🇨🇴",
        nombre: "Noticias Nacionales",
        pregunta: "¿Y en Colombia?",
        texto: "La Silla Vacía y La República, más un repositorio colectivo."
      },
      {
        emoji: "📖",
        nombre: "Biblioteca",
        pregunta: "¿Y si prefieres ver antes que leer?",
        texto: "La #filmoteca: un único canal que solo admite enlaces de videos de YouTube sobre las temáticas del grupo."
      },
      {
        emoji: "👩‍🚀",
        nombre: "El Gran Foro",
        pregunta: "¿Dónde cabe un argumento que no se resuelve en una tarde?",
        texto: "#debate-profundo es un foro asincrónico: cada debate es un hilo con etiquetas obligatorias. Los ensayos largos no se pegan en el foro, sino que se enlazan como Google Docs de solo lectura."
      },
      {
        emoji: "🗄️",
        nombre: "Recursos y Archivo",
        pregunta: "¿Cómo se argumenta mejor, y qué quedó de lo ya discutido?",
        texto: "#herramientas-metodo, para aprender a argumentar y a debatir, y #actas-y-conclusiones, «la memoria histórica de Bananas Circle», visible para los miembros.",
        // Ejemplos de actas publicadas. Sin nombres de participantes.
        actas: {
          mostrar: true,
          aviso: "",
          items: [
            { titulo: "Ética y Gobernanza del Conocimiento", fecha: "2 de noviembre de 2026", resumen: "Una presentación basada en «AI is hacking the code of civilization», la intervención de Yuval Noah Harari en el Milan Leadership Forum (30 de septiembre de 2026)." },
            { titulo: "Ética y Gobernanza del Conocimiento II", fecha: "4 de noviembre de 2026", resumen: "El poder de la información y sus implicaciones éticas: ¿es justo mantener en secreto información que puede determinar el destino de la humanidad? Se discutió a partir de un escenario hipotético, el descubrimiento de una civilización extraterrestre mucho más avanzada." }
          ]
        }
      },
      {
        emoji: "📅",
        nombre: "Eventos",
        pregunta: "¿Dónde se propone, se vota y se debate?",
        texto: "#proponer-tema, #votación-oficial y el escenario del Círculo de Sabios 🧙‍♂️. Aquí se decide, entre todos, el tema de cada encuentro.",
        enlace: { texto: "Ver el ciclo", destino: "#ciclo" }
      }
    ],
    nota: "Hay dos categorías más, todavía privadas: 🤖 Academia Bot y 🏰 Bananas Family.",
    notaEnlace: { texto: "Ver en qué están", destino: "#en-obras" }
  },

  // ---------- El ciclo de los encuentros ----------
  ciclo: {
    etiqueta: "El ciclo · cada quince días",
    titulo: "¿Cómo se elige de qué hablar?",
    entradilla: "Los encuentros son quincenales. El tema lo propone y lo vota la comunidad, y antes del encuentro hay una semana para prepararlo.",
    fases: [
      // dias: del 1 al 14 (1 = lunes de la semana 1, 14 = domingo de la semana 2).
      // quiza: días que dependen de la semana (se dibujan con línea discontinua).
      { nombre: "Proponer", dias: [1, 5], cuando: "Semana 1 · lunes a viernes", texto: "Los miembros proponen temas en #proponer-tema." },
      { nombre: "Votar", dias: [6, 7], cuando: "Semana 1 · sábado y domingo", texto: "Bananas Bot, con IA, condensa las propuestas en 3 macro-temas. La comunidad vota en #votación-oficial." },
      { nombre: "Anunciar", dias: [8, 8], cuando: "Semana 2 · lunes", texto: "Se anuncia el tema ganador." },
      { nombre: "Prepararse", dias: [8, 12], quiza: [13], cuando: "Semana 2 · lunes a viernes o sábado", texto: "Tiempo de investigación y preparación." },
      { nombre: "Círculo de Sabios 🧙‍♂️", dias: [13, 14], cuando: "Semana 2 · sábado o domingo", texto: "El encuentro, en un canal de escenario, con ponentes y audiencia. Para hablar, se levanta la mano." }
    ],
    notaIA: "Sobre la IA: el bot agrupa las propuestas y la comunidad decide con su voto. Es el mismo uso que piden las reglas: la IA como herramienta, no como criterio.",
    leyendaQuiza: "según la semana",
    cierre: "Después del encuentro, el ciclo vuelve a empezar."
  },

  // ---------- Temas que podríamos conversar ----------
  // Cada tema lleva una imagen generada con IA (se indica en la página).
  // Imágenes en assets/img/temas/, en dos tamaños: NOMBRE-1344.jpg y NOMBRE-720.jpg.
  // En "imagen" se escribe solo NOMBRE. Los 3 primeros temas salen en la página principal.
  temas: {
    etiqueta: "Temas",
    titulo: "Temas que podríamos conversar",
    entradilla: "Cada tema llega al Círculo de Sabios por propuesta y votación. Estos ya pasaron por él; el siguiente lo propones tú.",
    // Imagen de portada de la vista de temas.
    portada: {
      imagen: "caverna",
      alt: "Una figura pequeña, de espaldas, en el interior de una cueva en penumbra, mira hacia una puerta de piedra tallada por la que entra una luz cálida entre la niebla."
    },
    notaIA: "Imagen generada con IA",
    items: [
      {
        etiqueta: "Ética · Conocimiento",
        titulo: "Ética y Gobernanza del Conocimiento",
        pregunta: "Si ya no confiamos unos en otros, ¿a quién servirá la carrera por construir la IA?",
        texto: "El primer encuentro partió de la intervención de Yuval Noah Harari en el Milan Leadership Forum, el 30 de septiembre de 2026. Harari retoma el mito de la Torre de Babel, donde la ambición humana fracasa cuando las personas dejan de entenderse, y sostiene que hoy ocurre al revés: mientras se pierde la confianza en los demás y en las instituciones, se compite por construir modelos de IA cada vez mejores, por miedo a que otro llegue primero. Queda abierta la pregunta de si esa ambición terminará sirviendo a la humanidad.",
        fuente: { texto: "Ver la intervención en YouTube (en inglés, 40 min)", url: "https://youtu.be/fUlMxqntE74" },
        origen: "Debatido el 2 de noviembre de 2026",
        imagen: "gobernanza-conocimiento",
        alt: "Una biblioteca monumental de madera cuyas bóvedas y galerías superiores están llenas de servidores y cables. Una persona, de espaldas, observa un libro abierto sobre un atril del que sale luz."
      },
      {
        etiqueta: "Ética · Información",
        titulo: "Ética y Gobernanza del Conocimiento II",
        pregunta: "¿Es justo mantener en secreto información que puede determinar el destino de la humanidad?",
        texto: "El poder de la información y sus implicaciones éticas, a partir de un escenario hipotético: el descubrimiento de una civilización extraterrestre mucho más avanzada.",
        origen: "Debatido el 4 de noviembre de 2026",
        imagen: "gobernanza-conocimiento-ii",
        alt: "La sala de control abandonada de un radiotelescopio al anochecer. Tras el ventanal se ve la antena parabólica; en el escritorio, una carpeta precintada junto a un monitor antiguo que muestra una onda amarilla, y al fondo una puerta entreabierta."
      }
    ],
    // Tarjeta final que invita a proponer.
    proponer: {
      titulo: "¿Y el próximo?",
      texto: "Los temas se proponen en #proponer-tema, de lunes a viernes de la semana de propuestas. Bananas Bot los agrupa y la comunidad vota."
    }
  },

  // ---------- Las fuentes (texto de #explicación-de-las-revistas) ----------
  fuentes: {
    etiqueta: "Las fuentes",
    titulo: "¿Desde dónde habla cada fuente?",
    entradilla: "Once medios alimentan el servidor. Antes de leerlos, conviene saber desde dónde habla cada uno.",
    advertencia: "Ningún medio es neutral. Describimos la orientación de cada revista a partir de cómo ella misma se define y de cómo la describen fuentes externas, incluidas sus críticas. Son orientaciones generales, no un veredicto sobre cada artículo. Conocer desde dónde habla una fuente es parte de leerla con criterio.",
    grupos: [
      {
        titulo: "Ciencia y pensamiento",
        nota: "No declaran una línea política.",
        medios: [
          {
            nombre: "Singularity Hub",
            url: "https://singularityhub.com",
            etiqueta: "Sin línea política declarada · optimista frente a la tecnología",
            que: "Sitio de noticias sobre ciencia y tecnología con una cobertura amplia: inteligencia artificial, biotecnología, robótica, computación, espacio, energía y ciencia en general, siempre con foco en cómo estos avances cambian la vida humana y la sociedad. Lo publica Singularity University.",
            historia: "Lo fundó Keith Kleiner, que escribió su primera entrada el 8 de julio de 2008 y desde el 1 de enero de 2009 se dedicó a él a tiempo completo. Nació como un sitio independiente, sin relación formal con Singularity University, la organización que Peter Diamandis y Ray Kurzweil fundaron también en 2008 en el NASA Research Park, en California. En noviembre de 2012 Singularity University lo adquirió y Kleiner siguió como editor ejecutivo.",
            enfoqueTitulo: "Enfoque",
            enfoque: "No declara una línea política, pero sí una mirada. Lo edita una organización que apuesta por usar «tecnologías exponenciales» para resolver los grandes problemas de la humanidad, así que conviene leerlo sabiendo que es un medio optimista frente a la tecnología."
          },
          {
            nombre: "Aeon",
            url: "https://aeon.co",
            etiqueta: "Sin línea política declarada",
            que: "Revista digital de ideas, filosofía y cultura. Su formato insignia es el ensayo largo, escrito por especialistas y académicos de todo el mundo, acompañado de videos documentales cortos. Es de acceso gratuito.",
            historia: "Se lanzó en Londres el 17 de septiembre de 2012, fundada por Paul y Brigid Hains, una pareja australiana. En 2016 se registró como organización benéfica en Australia y tiene una filial sin ánimo de lucro en Estados Unidos. En 2020 lanzó una revista hermana, Psyche, centrada en psicología, filosofía y artes. Hoy tiene oficinas en Londres, Melbourne y Nueva York.",
            enfoqueTitulo: "Enfoque",
            enfoque: "Sin línea política declarada. Según su propia presentación, no está afiliada a ninguna organización ni grupo político y se compromete con las grandes preguntas, la investigación rigurosa y una visión humanista."
          },
          {
            nombre: "Quanta Magazine",
            url: "https://www.quantamagazine.org",
            etiqueta: "Sin línea política declarada",
            que: "Publicación de divulgación sobre matemáticas, física, informática y biología. Se centra en la investigación fundamental, la llamada ciencia básica, y es de acceso gratuito.",
            historia: "Nació en octubre de 2012 como Simons Science News y adoptó su nombre actual en julio de 2013. La fundó el periodista Thomas Lin, que venía de The New York Times, con el respaldo de la Fundación Simons, creada por Jim y Marilyn Simons (Jim Simons fundó el fondo de inversión Renaissance Technologies). En 2022 su equipo ganó el Premio Pulitzer de reportaje explicativo. En 2024 Lin dejó la dirección para crear Quanta Books.",
            enfoqueTitulo: "Enfoque",
            enfoque: "Sin línea política declarada. Se financia con una fundación privada, pero afirma tener independencia editorial respecto de ella."
          }
        ]
      },
      {
        titulo: "Análisis social y político",
        nota: "Se presentan con su orientación o, cuando no la declaran, se indica.",
        medios: [
          {
            nombre: "Nueva Sociedad",
            url: "https://nuso.org",
            etiqueta: "Izquierda · tradición socialdemócrata",
            que: "Revista latinoamericana de análisis político, económico, social y cultural de la región y del mundo. Se publica en papel cada dos meses y tiene sede en Buenos Aires.",
            historia: "Nació en 1972 en San José, Costa Rica, aunque se imprimía en Bonn (Alemania), por iniciativa de la Fundación Friedrich Ebert (FES). Tomó su nombre de Neue Gesellschaft, una publicación alemana vinculada al SPD. Después se editó desde Caracas y, desde 2005, desde Buenos Aires. Se publica sin interrupción desde 1972.",
            enfoqueTitulo: "Orientación",
            enfoque: "Izquierda, en una tradición socialdemócrata. Ella misma se define desde una «izquierda abierta y plural». La FES nació como legado político de Friedrich Ebert, socialdemócrata y primer presidente alemán elegido democráticamente. Un ensayo publicado por la propia revista señala que fue más que una «revista socialdemócrata» y que dialogó con distintas izquierdas latinoamericanas."
          },
          {
            nombre: "El Cato",
            url: "https://www.elcato.org",
            etiqueta: "Libertaria y liberal clásica",
            que: "Sitio en español del Cato Institute, un centro de estudios (think tank) estadounidense. Publica traducciones de estudios y reportes del instituto, además de artículos de colaboradores latinoamericanos sobre política, economía y libertades.",
            historia: "El Cato Institute se fundó en enero de 1977 en San Francisco por Ed Crane, Murray Rothbard y Charles Koch, y tomó su nombre de las Cartas de Catón, ensayos británicos del siglo XVIII. En 1981 se trasladó a Washington D. C. El sitio en español, elcato.org, se lanzó en 1998.",
            enfoqueTitulo: "Orientación",
            enfoque: "Libertaria y liberal clásica. Defiende la libertad individual, el gobierno limitado y los mercados libres. Entre sus causas históricas están la privatización de las pensiones, la libre elección escolar, el libre comercio, la migración abierta, la legalización de las drogas y una política exterior no intervencionista. El instituto describe su investigación como independiente y no partidista. Charles Koch financió su creación; según datos de 2015, la mayor parte de sus ingresos venía de donantes individuales."
          },
          {
            nombre: "Letras Libres",
            url: "https://letraslibres.com",
            etiqueta: "Liberal",
            que: "Revista mensual de cultura, política y literatura, con ediciones en México, España y en línea. La dirige el historiador Enrique Krauze.",
            historia: "Es la heredera de Vuelta, la revista fundada por el poeta y premio Nobel Octavio Paz, cuyo primer número salió en diciembre de 1976. Tras la muerte de Paz, en 1998, Vuelta cerró y Krauze organizó su sucesora: el primer número de Letras Libres salió en enero de 1999. La edición española comenzó en 2001.",
            enfoqueTitulo: "Orientación",
            enfoque: "Liberal. Krauze se define como liberal en el sentido clásico, y la revista se ubica en la tradición liberal de Vuelta. Desde sectores de la izquierda mexicana se la critica por considerarla una voz de la derecha, y el expresidente Andrés Manuel López Obrador llegó a señalar a su director como figura de la intelectualidad del periodo «neoliberal». Krauze rechaza esa etiqueta, y medios como The Economist leyeron esos ataques como un intento de silenciar voces críticas. La discusión sigue abierta."
          },
          {
            nombre: "Cerosetenta",
            url: "https://cerosetenta.uniandes.edu.co",
            etiqueta: "No declara una línea política",
            que: "Medio colombiano de periodismo independiente creado por el Centro de Estudios en Periodismo (CEPER) de la Universidad de los Andes, en Bogotá. Publica crónica, reportajes, análisis, crítica cultural y podcasts, con textos hechos por estudiantes y periodistas profesionales.",
            historia: "Publicó su primer artículo en 2011 y desde entonces ha hecho cubrimientos propios sobre la protesta social y la violencia policial, como el especial «Represión y muerte en las calles de Colombia», sobre el Paro Nacional. También ha trabajado con aliados internacionales como Newsy y Bellingcat; una de esas colaboraciones, sobre el disparo que mató a Dilan Cruz, fue reconocida en los Scripps Howard Awards.",
            enfoqueTitulo: "Orientación",
            enfoque: "No declara una línea política. Aclara que sus notas no representan necesariamente las opiniones de la Universidad de los Andes ni de sus directivas."
          }
        ]
      }
    ],
    // Fuentes de noticias: todavía sin ficha en el servidor.
    noticias: {
      titulo: "Noticias",
      nota: "",
      medios: [
        { nombre: "BBC Mundo", url: "https://www.bbc.com/mundo", descripcion: "Noticias internacionales en español.", seccion: "🌍 Internacionales" },
        { nombre: "The Guardian · Política", url: "https://www.theguardian.com/politics", descripcion: "Sección de política, centrada en el Reino Unido.", seccion: "🌍 Internacionales" },
        { nombre: "La Silla Vacía", url: "https://www.lasillavacia.com", descripcion: "Análisis de la política colombiana.", seccion: "🇨🇴 Nacionales" },
        { nombre: "La República", url: "https://www.larepublica.co", descripcion: "Diario colombiano de economía y negocios.", seccion: "🇨🇴 Nacionales" }
      ]
    },
    consejos: {
      titulo: "Para leer mejor",
      items: [
        { titulo: "Contrasta.", texto: "Si un tema te interesa, léelo en más de una revista del feed. Que Nueva Sociedad y El Cato o Letras Libres lo aborden de forma distinta es material de debate." },
        { titulo: "Distingue el género.", texto: "No pesa igual un reportaje que un ensayo o una columna de opinión." },
        { titulo: "Comparte lo que encuentres.", texto: "En #repositorio-colectivo puedes enviar el enlace de cualquier noticia sobre ciencia o temas sociales." },
        { titulo: "Ayúdanos a corregir.", texto: "Estas fichas se redactaron en octubre de 2026 con información pública. Si ves algún dato inexacto o desactualizado, avisa a los moderadores." }
      ]
    }
  },

  // ---------- En obras ----------
  enObras: {
    etiqueta: "En obras",
    titulo: "¿Qué viene después?",
    entradilla: "Dos partes del servidor todavía no están abiertas. Las mostramos para que sepas qué viene, no para prometer fechas.",

    // true = se muestra en la página; false = se oculta.
    mostrarBot: true,
    bot: {
      emoji: "🤖",
      categoria: "Academia Bot",
      nombre: "Wise Banana Bot",
      estado: "En desarrollo",
      texto: "Una biblioteca de recursos gratuitos que se consulta dentro del servidor con el comando /recursos. Su canal es privado por ahora y se abrirá a toda la comunidad cuando el bot esté terminado.",
      cifras: [
        { valor: "279", etiqueta: "recursos gratuitos" },
        { valor: "7", etiqueta: "facultades" },
        { valor: "31", etiqueta: "áreas" },
        { valor: "3", etiqueta: "niveles por área" }
      ],
      detalle: [
        "Cada área tiene 9 recursos, 3 por nivel: Básico, Intermedio y Avanzado.",
        "262 se abren directamente y 17 piden un registro gratuito.",
        "Por idioma: 175 en inglés, 53 en español y 51 multilingües."
      ],
      // true = se listan las 7 facultades; false = solo las cifras.
      mostrarFacultades: true,
      facultades: [
        { nombre: "Ciencias Sociales", areas: "antropología, ciencia política, derecho, filosofía, historia, lingüística, literatura, psicología y sociología" },
        { nombre: "Ciencias Naturales", areas: "astronomía, biología, física, geología y química" },
        { nombre: "Ciencias de la Computación", areas: "ciberseguridad, computación, ingeniería de software e inteligencia artificial" },
        { nombre: "Ciencias Económicas", areas: "administración, contabilidad, economía y economía aplicada" },
        { nombre: "Artes y Humanidades", areas: "artes visuales, música y teatro" },
        { nombre: "Ciencias Formales", areas: "estadística, lógica y matemáticas" },
        { nombre: "Ciencias de la Salud", areas: "enfermería, medicina y neurociencias" }
      ]
    },

    mostrarFamily: true,
    family: {
      emoji: "🏰",
      nombre: "Bananas Family",
      estado: "En construcción",
      texto: "La sección en inglés de Bananas Circle. Es una categoría privada y todavía se está diseñando. Tendrá un encuentro quincenal en inglés, y se estudia sumar encuentros diarios en los que cada participante expone un concepto, con evaluaciones generadas por un bot."
    }
  },

  // ---------- Pie de página ----------
  pie: {
    fundador: "Julián Padilla",
    equipo: "Julián Padilla",
    nota: "Bananas Circle es un servidor de Discord. Este sitio solo describe cómo funciona; la conversación ocurre dentro."
  }
};
