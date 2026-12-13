/*
  DATOS DEL GRAFO — este es el único archivo que necesitas editar a mano.
  (También puedes editar todo desde la pestaña «Tablas» de la app y luego «Exportar datos.js».)

  Esquema
  - temas:     { id, nombre, descripcion }
  - autores:   { id, nombre, color }                  color base en hex
  - etapas:    { autor, n, nombre, obras }             n = 1, 2… cada etapa es un tono del color base (1 = claro)
  - conceptos: { id, nombre, autor, etapa, libro, anio, temas: [ids de tema], importancia 1–5, dominio 1–5, definicion }
                 etapa = 0 si el autor no tiene etapas
                 tamaño del nodo = importancia × (6 − dominio)
  - enlaces:   { origen, destino, tipo, fuerza 1–3, explicacion }
                 origen/destino = id de concepto (o de tema)
                 tipo: "choque directo" | "choque indirecto" | "afinidad" | "tema"
                 (los enlaces concepto → tema se crean solos a partir de conceptos[].temas)

  Los conceptos y sus temas salen de tu lista de estudio. La importancia sale de las clases y lecturas:
  5 imprescindible · 4 clave · 3 conocer · 2 si sobra tiempo · 1 casi no aparece en el material. Dominio inicial: 1.
  Revisa definiciones y años contra tus apuntes.
*/
window.DATOS = {
  "temas": [
    {
      "id": "progreso",
      "nombre": "Progreso",
      "descripcion": "Si la historia avanza, hacia dónde y quién lo decide."
    },
    {
      "id": "individuo",
      "nombre": "Individuo",
      "descripcion": "El individuo frente a la sociedad, el Estado y la masa."
    },
    {
      "id": "occidente",
      "nombre": "Crítica a Occidente",
      "descripcion": "Diagnósticos de la modernidad occidental: decadencia, nihilismo, racionalización."
    },
    {
      "id": "razon",
      "nombre": "Razón",
      "descripcion": "Qué es la razón, sus formas y sus límites."
    },
    {
      "id": "vida",
      "nombre": "Vida",
      "descripcion": "La vida como pulsión, impulso, voluntad o existencia."
    },
    {
      "id": "libertad",
      "nombre": "Libertad",
      "descripcion": "Libertad individual, política y existencial."
    },
    {
      "id": "dios",
      "nombre": "Dios",
      "descripcion": "Religión, secularización y sustitutos de lo sagrado."
    },
    {
      "id": "hombre",
      "nombre": "Hombre",
      "descripcion": "Antropología filosófica: qué es el ser humano."
    },
    {
      "id": "sociedad",
      "nombre": "Sociedad",
      "descripcion": "Qué mantiene unida a la sociedad y cómo cambia."
    },
    {
      "id": "unidad",
      "nombre": "Unidad",
      "descripcion": "Totalidad, cohesión y consenso frente a fragmentación y pluralidad."
    }
  ],
  "autores": [
    {
      "id": "comte",
      "nombre": "Comte",
      "color": "#4f8fe0"
    },
    {
      "id": "tocqueville",
      "nombre": "Tocqueville",
      "color": "#c9a27e"
    },
    {
      "id": "leroux",
      "nombre": "Leroux",
      "color": "#ff8a9b"
    },
    {
      "id": "proudhon",
      "nombre": "Proudhon",
      "color": "#b33951"
    },
    {
      "id": "renan",
      "nombre": "Renan",
      "color": "#6d8fa3"
    },
    {
      "id": "mill",
      "nombre": "Mill",
      "color": "#f2b134"
    },
    {
      "id": "marx",
      "nombre": "Marx",
      "color": "#d94a8c"
    },
    {
      "id": "spencer",
      "nombre": "Spencer",
      "color": "#7cb342"
    },
    {
      "id": "nietzsche",
      "nombre": "Nietzsche",
      "color": "#9b5de5"
    },
    {
      "id": "bradley",
      "nombre": "Bradley",
      "color": "#827717"
    },
    {
      "id": "durkheim",
      "nombre": "Durkheim",
      "color": "#26a69a"
    },
    {
      "id": "freud",
      "nombre": "Freud",
      "color": "#e53935"
    },
    {
      "id": "weber",
      "nombre": "Weber",
      "color": "#3f51b5"
    },
    {
      "id": "bergson",
      "nombre": "Bergson",
      "color": "#ff8a3d"
    },
    {
      "id": "wittgenstein",
      "nombre": "Wittgenstein",
      "color": "#00acc1"
    },
    {
      "id": "heidegger",
      "nombre": "Heidegger",
      "color": "#a0522d"
    },
    {
      "id": "gehlen",
      "nombre": "Gehlen",
      "color": "#c0ca33"
    },
    {
      "id": "bell",
      "nombre": "Bell",
      "color": "#5c6bc0"
    },
    {
      "id": "baudrillard",
      "nombre": "Baudrillard",
      "color": "#ec407a"
    },
    {
      "id": "lyotard",
      "nombre": "Lyotard",
      "color": "#ab47bc"
    },
    {
      "id": "habermas",
      "nombre": "Habermas",
      "color": "#43a047"
    },
    {
      "id": "pellicani",
      "nombre": "Pellicani",
      "color": "#00695c"
    }
  ],
  "etapas": [
    {
      "autor": "comte",
      "n": 1,
      "nombre": "Comte 1",
      "obras": "Curso de filosofía positiva (1830–1842), Discurso sobre el espíritu positivo (1844)"
    },
    {
      "autor": "comte",
      "n": 2,
      "nombre": "Comte 2",
      "obras": "Sistema de política positiva (1851–1854), Catecismo positivista (1852)"
    },
    {
      "autor": "marx",
      "n": 1,
      "nombre": "Marx 1",
      "obras": "Manuscritos de 1844, Tesis sobre Feuerbach (1845), La ideología alemana (1846)"
    },
    {
      "autor": "marx",
      "n": 2,
      "nombre": "Marx 2",
      "obras": "Manifiesto comunista (1848), Grundrisse (1857), Contribución a la crítica (1859), El capital (1867)"
    },
    {
      "autor": "freud",
      "n": 1,
      "nombre": "Freud 1",
      "obras": "De guerra y muerte (1915), Conferencias de introducción al psicoanálisis (1916–1917)"
    },
    {
      "autor": "freud",
      "n": 2,
      "nombre": "Freud 2",
      "obras": "Más allá del principio de placer (1920), El yo y el ello (1923), El porvenir de una ilusión (1927), El malestar en la cultura (1930)"
    },
    {
      "autor": "bergson",
      "n": 1,
      "nombre": "Bergson 1",
      "obras": "Ensayo sobre los datos inmediatos (1889), La evolución creadora (1907)"
    },
    {
      "autor": "bergson",
      "n": 2,
      "nombre": "Bergson 2",
      "obras": "Las dos fuentes de la moral y de la religión (1932)"
    },
    {
      "autor": "wittgenstein",
      "n": 1,
      "nombre": "Wittgenstein 1",
      "obras": "Tractatus logico-philosophicus (1921)"
    },
    {
      "autor": "wittgenstein",
      "n": 2,
      "nombre": "Wittgenstein 2",
      "obras": "Investigaciones filosóficas (1953)"
    },
    {
      "autor": "heidegger",
      "n": 1,
      "nombre": "Heidegger 1",
      "obras": "Ser y tiempo (1927)"
    },
    {
      "autor": "heidegger",
      "n": 2,
      "nombre": "Heidegger 2",
      "obras": "Carta sobre el humanismo (1947), Identidad y diferencia (1957)"
    },
    {
      "autor": "renan",
      "n": 1,
      "nombre": "Renan 1",
      "obras": "El porvenir de la ciencia (escrito en 1848–1849)"
    },
    {
      "autor": "renan",
      "n": 2,
      "nombre": "Renan 2",
      "obras": "Diálogos filosóficos (escritos en 1871), prefacio de El porvenir de la ciencia (1890)"
    }
  ],
  "conceptos": [
    {
      "id": "comte_ley_de_los_tres_estadios",
      "nombre": "ley de los tres estadios",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1830,
      "temas": [
        "progreso"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Toda la humanidad y cada ciencia pasan por tres estadios: teológico, metafísico y positivo."
    },
    {
      "id": "comte_estado_teologico",
      "nombre": "estado teológico",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1830,
      "temas": [
        "dios"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Primer estadio: los fenómenos se explican por la voluntad de seres sobrenaturales (fetichismo, politeísmo, monoteísmo)."
    },
    {
      "id": "comte_espiritu_metafisico",
      "nombre": "espíritu metafísico",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1830,
      "temas": [
        "occidente"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Estadio de transición, crítico y disolvente: explica por entidades abstractas (naturaleza, esencias) en vez de dioses."
    },
    {
      "id": "comte_estado_positivo",
      "nombre": "estado positivo",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1830,
      "temas": [
        "progreso"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Estadio final: se renuncia a las causas últimas y se buscan leyes por observación. Es la madurez del espíritu humano."
    },
    {
      "id": "comte_leyes_invariables",
      "nombre": "leyes invariables",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1830,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Relaciones constantes de sucesión y semejanza entre fenómenos. Conocerlas permite prever: «ver para prever»."
    },
    {
      "id": "comte_anarquia_intelectual",
      "nombre": "anarquía intelectual",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1830,
      "temas": [
        "occidente"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Diagnóstico de la crisis moderna: tras la caída del orden teológico no hay creencias comunes, y eso genera desorden social."
    },
    {
      "id": "comte_libertad_de_examen",
      "nombre": "libertad de examen",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1830,
      "temas": [
        "libertad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Dogma crítico del espíritu metafísico (protestante y revolucionario). Útil para destruir, pero impide reconstruir un consenso."
    },
    {
      "id": "comte_espiritu_positivo",
      "nombre": "espíritu positivo",
      "autor": "comte",
      "etapa": 1,
      "libro": "Discurso sobre el espíritu positivo",
      "anio": 1844,
      "temas": [
        "razon"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Actitud que busca lo real, lo útil, lo cierto, lo preciso y lo relativo, en lugar de lo absoluto."
    },
    {
      "id": "comte_fisica_social",
      "nombre": "física social",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1838,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Primer nombre de la sociología: ciencia positiva de los fenómenos sociales, cima de la jerarquía de las ciencias."
    },
    {
      "id": "comte_sociologia",
      "nombre": "sociología",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1838,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Término acuñado por Comte para la ciencia de la sociedad, dividida en estática y dinámica."
    },
    {
      "id": "comte_estatica_social",
      "nombre": "estática social",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1838,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Estudia las condiciones de existencia y el orden de la sociedad (familia, división del trabajo, consenso)."
    },
    {
      "id": "comte_dinamica_social",
      "nombre": "dinámica social",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1838,
      "temas": [
        "progreso",
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Estudia las leyes del movimiento y el progreso de la sociedad: la ley de los tres estadios aplicada a la historia."
    },
    {
      "id": "comte_consenso",
      "nombre": "consenso",
      "autor": "comte",
      "etapa": 1,
      "libro": "Curso de filosofía positiva",
      "anio": 1838,
      "temas": [
        "unidad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Solidaridad entre las partes del sistema social: ningún fenómeno social puede entenderse aislado del todo."
    },
    {
      "id": "comte_orden_y_progreso",
      "nombre": "orden y progreso",
      "autor": "comte",
      "etapa": 2,
      "libro": "Sistema de política positiva",
      "anio": 1851,
      "temas": [
        "progreso"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Lema positivista: «el amor por principio, el orden por base y el progreso por fin». El progreso es el desarrollo del orden."
    },
    {
      "id": "comte_humanidad",
      "nombre": "Humanidad",
      "autor": "comte",
      "etapa": 2,
      "libro": "Sistema de política positiva",
      "anio": 1851,
      "temas": [
        "individuo"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "El conjunto de los seres humanos pasados, presentes y futuros. Es la única realidad social; el individuo es una abstracción."
    },
    {
      "id": "comte_religion_de_la_humanidad",
      "nombre": "religión de la Humanidad",
      "autor": "comte",
      "etapa": 2,
      "libro": "Sistema de política positiva",
      "anio": 1851,
      "temas": [
        "dios"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Religión positivista sin Dios, con culto, calendario y sacerdocio, para dar unidad moral a la sociedad."
    },
    {
      "id": "comte_gran_ser",
      "nombre": "Gran Ser",
      "autor": "comte",
      "etapa": 2,
      "libro": "Sistema de política positiva",
      "anio": 1851,
      "temas": [
        "dios"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Nombre de la Humanidad como objeto de culto en la religión positivista."
    },
    {
      "id": "comte_altruismo",
      "nombre": "altruismo",
      "autor": "comte",
      "etapa": 2,
      "libro": "Catecismo positivista",
      "anio": 1852,
      "temas": [
        "individuo",
        "hombre"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Término acuñado por Comte: «vivir para otros». Los instintos benévolos deben dominar a los egoístas."
    },
    {
      "id": "comte_egoismo",
      "nombre": "egoísmo",
      "autor": "comte",
      "etapa": 2,
      "libro": "Sistema de política positiva",
      "anio": 1851,
      "temas": [
        "hombre"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Instintos personales, más fuertes por naturaleza. La educación y la religión positiva deben subordinarlos al altruismo."
    },
    {
      "id": "comte_poder_espiritual",
      "nombre": "poder espiritual",
      "autor": "comte",
      "etapa": 2,
      "libro": "Sistema de política positiva",
      "anio": 1851,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Autoridad moral e intelectual (los sabios y sacerdotes positivistas) separada del poder temporal, que educa y aconseja."
    },
    {
      "id": "comte_sociocracia",
      "nombre": "sociocracia",
      "autor": "comte",
      "etapa": 2,
      "libro": "Sistema de política positiva",
      "anio": 1851,
      "temas": [
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Gobierno positivo de la sociedad guiado por la sociología y la religión de la Humanidad."
    },
    {
      "id": "comte_sistematizacion",
      "nombre": "sistematización",
      "autor": "comte",
      "etapa": 2,
      "libro": "Sistema de política positiva",
      "anio": 1851,
      "temas": [
        "unidad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Meta de Comte: unificar ideas, sentimientos y actos en un solo sistema coherente centrado en la Humanidad."
    },
    {
      "id": "mill_estado_estacionario",
      "nombre": "estado estacionario",
      "autor": "mill",
      "etapa": 0,
      "libro": "Principios de economía política",
      "anio": 1848,
      "temas": [
        "progreso",
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Situación sin crecimiento de capital ni población. Mill la ve con buenos ojos: libera para el progreso moral y cultural."
    },
    {
      "id": "mill_laissez_faire",
      "nombre": "laissez-faire",
      "autor": "mill",
      "etapa": 0,
      "libro": "Principios de economía política",
      "anio": 1848,
      "temas": [
        "libertad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "La no intervención del Estado como regla general; toda excepción debe justificarse por un gran bien."
    },
    {
      "id": "mill_despotismo_de_la_costumbre",
      "nombre": "despotismo de la costumbre",
      "autor": "mill",
      "etapa": 0,
      "libro": "Sobre la libertad",
      "anio": 1859,
      "temas": [
        "progreso"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "La costumbre que ahoga la originalidad es el gran obstáculo al progreso humano (el ejemplo de China)."
    },
    {
      "id": "mill_principio_del_dano",
      "nombre": "principio del daño",
      "autor": "mill",
      "etapa": 0,
      "libro": "Sobre la libertad",
      "anio": 1859,
      "temas": [
        "individuo",
        "libertad"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "El único fin por el que puede limitarse la libertad de alguien contra su voluntad es evitar daño a otros."
    },
    {
      "id": "mill_soberania_del_individuo",
      "nombre": "soberanía del individuo",
      "autor": "mill",
      "etapa": 0,
      "libro": "Sobre la libertad",
      "anio": 1859,
      "temas": [
        "individuo"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "«Sobre sí mismo, sobre su cuerpo y su mente, el individuo es soberano»."
    },
    {
      "id": "mill_individualidad",
      "nombre": "individualidad",
      "autor": "mill",
      "etapa": 0,
      "libro": "Sobre la libertad",
      "anio": 1859,
      "temas": [
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El libre desarrollo de la personalidad es uno de los elementos principales del bienestar y del progreso."
    },
    {
      "id": "mill_experimentos_de_vida",
      "nombre": "experimentos de vida",
      "autor": "mill",
      "etapa": 0,
      "libro": "Sobre la libertad",
      "anio": 1859,
      "temas": [
        "individuo"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Probar distintas formas de vivir permite descubrir cuáles son mejores. La sociedad gana con la diversidad."
    },
    {
      "id": "mill_tirania_de_la_mayoria",
      "nombre": "tiranía de la mayoría",
      "autor": "mill",
      "etapa": 0,
      "libro": "Sobre la libertad",
      "anio": 1859,
      "temas": [
        "libertad",
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Opresión de la opinión y las costumbres dominantes, más profunda que la del gobierno porque penetra la vida privada."
    },
    {
      "id": "mill_libertad_de_pensamiento_y_discusion",
      "nombre": "libertad de pensamiento y discusión",
      "autor": "mill",
      "etapa": 0,
      "libro": "Sobre la libertad",
      "anio": 1859,
      "temas": [
        "libertad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "No hay que silenciar opiniones: la callada puede ser verdadera, y la verdad no discutida se vuelve dogma muerto."
    },
    {
      "id": "mill_principio_de_utilidad",
      "nombre": "principio de utilidad",
      "autor": "mill",
      "etapa": 0,
      "libro": "El utilitarismo",
      "anio": 1863,
      "temas": [
        "razon"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Las acciones son correctas en la medida en que tienden a promover la felicidad, e incorrectas si producen lo contrario."
    },
    {
      "id": "mill_principio_de_mayor_felicidad",
      "nombre": "principio de mayor felicidad",
      "autor": "mill",
      "etapa": 0,
      "libro": "El utilitarismo",
      "anio": 1863,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Criterio moral: la mayor felicidad del mayor número, entendida como placer y ausencia de dolor."
    },
    {
      "id": "mill_placeres_superiores",
      "nombre": "placeres superiores",
      "autor": "mill",
      "etapa": 0,
      "libro": "El utilitarismo",
      "anio": 1863,
      "temas": [
        "hombre"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Los placeres intelectuales y morales valen más que los corporales: «mejor un Sócrates insatisfecho que un cerdo satisfecho»."
    },
    {
      "id": "mill_jueces_competentes",
      "nombre": "jueces competentes",
      "autor": "mill",
      "etapa": 0,
      "libro": "El utilitarismo",
      "anio": 1863,
      "temas": [
        "individuo",
        "hombre"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Quienes han conocido ambos tipos de placer son quienes pueden decidir cuál es superior."
    },
    {
      "id": "marx_enajenacion",
      "nombre": "enajenación",
      "autor": "marx",
      "etapa": 1,
      "libro": "Manuscritos económico-filosóficos",
      "anio": 1844,
      "temas": [
        "individuo",
        "hombre"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El obrero queda separado de su producto, de su actividad, de su ser genérico y de los demás hombres."
    },
    {
      "id": "marx_ser_generico",
      "nombre": "ser genérico",
      "autor": "marx",
      "etapa": 1,
      "libro": "Manuscritos económico-filosóficos",
      "anio": 1844,
      "temas": [
        "individuo"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "El hombre se realiza como especie transformando libre y conscientemente la naturaleza mediante el trabajo."
    },
    {
      "id": "marx_trabajo",
      "nombre": "trabajo",
      "autor": "marx",
      "etapa": 1,
      "libro": "Manuscritos económico-filosóficos",
      "anio": 1844,
      "temas": [
        "hombre"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Actividad vital por la que el hombre se produce a sí mismo. En el capitalismo se vuelve un medio para sobrevivir."
    },
    {
      "id": "marx_praxis",
      "nombre": "praxis",
      "autor": "marx",
      "etapa": 1,
      "libro": "Tesis sobre Feuerbach",
      "anio": 1845,
      "temas": [
        "razon"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Actividad práctica transformadora. «Los filósofos han interpretado el mundo; de lo que se trata es de transformarlo»."
    },
    {
      "id": "marx_materialismo_historico",
      "nombre": "materialismo histórico",
      "autor": "marx",
      "etapa": 1,
      "libro": "La ideología alemana",
      "anio": 1846,
      "temas": [
        "progreso"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "La historia se explica por la producción material de la vida, no por las ideas."
    },
    {
      "id": "marx_conciencia",
      "nombre": "conciencia",
      "autor": "marx",
      "etapa": 1,
      "libro": "La ideología alemana",
      "anio": 1846,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "«No es la conciencia la que determina la vida, sino la vida la que determina la conciencia»."
    },
    {
      "id": "marx_ideologia",
      "nombre": "ideología",
      "autor": "marx",
      "etapa": 1,
      "libro": "La ideología alemana",
      "anio": 1846,
      "temas": [
        "occidente",
        "razon"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Las ideas dominantes son las de la clase dominante: falsa conciencia que presenta como universal un interés particular."
    },
    {
      "id": "marx_lucha_de_clases",
      "nombre": "lucha de clases",
      "autor": "marx",
      "etapa": 2,
      "libro": "Manifiesto comunista",
      "anio": 1848,
      "temas": [
        "progreso",
        "sociedad"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "«La historia de toda sociedad hasta nuestros días es la historia de la lucha de clases». Es el motor de la historia."
    },
    {
      "id": "marx_burguesia",
      "nombre": "burguesía",
      "autor": "marx",
      "etapa": 2,
      "libro": "Manifiesto comunista",
      "anio": 1848,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Clase propietaria de los medios de producción. Revolucionó el mundo y crea a su propio sepulturero."
    },
    {
      "id": "marx_proletariado",
      "nombre": "proletariado",
      "autor": "marx",
      "etapa": 2,
      "libro": "Manifiesto comunista",
      "anio": 1848,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Clase que solo posee su fuerza de trabajo. Sujeto de la revolución que abolirá las clases."
    },
    {
      "id": "marx_abolicion_de_la_propiedad_privada",
      "nombre": "abolición de la propiedad privada",
      "autor": "marx",
      "etapa": 2,
      "libro": "Manifiesto comunista",
      "anio": 1848,
      "temas": [
        "libertad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Supresión de la propiedad privada de los medios de producción, condición de la libertad real."
    },
    {
      "id": "marx_comunismo",
      "nombre": "comunismo",
      "autor": "marx",
      "etapa": 2,
      "libro": "Manifiesto comunista",
      "anio": 1848,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Sociedad sin clases ni Estado: «de cada cual según su capacidad, a cada cual según sus necesidades»."
    },
    {
      "id": "marx_totalidad",
      "nombre": "totalidad",
      "autor": "marx",
      "etapa": 2,
      "libro": "Grundrisse",
      "anio": 1857,
      "temas": [
        "unidad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "La sociedad debe entenderse como un todo articulado en el que producción, distribución y consumo se determinan entre sí."
    },
    {
      "id": "marx_fuerzas_productivas",
      "nombre": "fuerzas productivas",
      "autor": "marx",
      "etapa": 2,
      "libro": "Contribución a la crítica de la economía política",
      "anio": 1859,
      "temas": [
        "progreso"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Medios de producción más fuerza de trabajo y técnica. Su desarrollo choca con las relaciones de producción."
    },
    {
      "id": "marx_relaciones_de_produccion",
      "nombre": "relaciones de producción",
      "autor": "marx",
      "etapa": 2,
      "libro": "Contribución a la crítica de la economía política",
      "anio": 1859,
      "temas": [
        "progreso"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Relaciones sociales de propiedad y trabajo que los hombres contraen al producir, independientes de su voluntad."
    },
    {
      "id": "marx_modo_de_produccion",
      "nombre": "modo de producción",
      "autor": "marx",
      "etapa": 2,
      "libro": "Contribución a la crítica de la economía política",
      "anio": 1859,
      "temas": [
        "progreso"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Unidad de fuerzas productivas y relaciones de producción: asiático, antiguo, feudal, burgués."
    },
    {
      "id": "marx_base_superestructura",
      "nombre": "base/superestructura",
      "autor": "marx",
      "etapa": 2,
      "libro": "Contribución a la crítica de la economía política",
      "anio": 1859,
      "temas": [
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La estructura económica (base) condiciona la superestructura jurídica, política e ideológica."
    },
    {
      "id": "marx_ser_social",
      "nombre": "ser social",
      "autor": "marx",
      "etapa": 2,
      "libro": "Contribución a la crítica de la economía política",
      "anio": 1859,
      "temas": [
        "hombre"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "«No es la conciencia del hombre la que determina su ser, sino su ser social el que determina su conciencia»."
    },
    {
      "id": "marx_mercancia",
      "nombre": "mercancía",
      "autor": "marx",
      "etapa": 2,
      "libro": "El capital",
      "anio": 1867,
      "temas": [
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Célula del capitalismo: objeto producido para el cambio, con valor de uso y valor de cambio."
    },
    {
      "id": "marx_fetichismo_de_la_mercancia",
      "nombre": "fetichismo de la mercancía",
      "autor": "marx",
      "etapa": 2,
      "libro": "El capital",
      "anio": 1867,
      "temas": [
        "occidente"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Las relaciones sociales entre personas aparecen como relaciones entre cosas con valor propio."
    },
    {
      "id": "marx_plusvalia",
      "nombre": "plusvalía",
      "autor": "marx",
      "etapa": 2,
      "libro": "El capital",
      "anio": 1867,
      "temas": [
        "occidente",
        "sociedad"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Diferencia entre el valor que produce el obrero y el salario que recibe. Origen de la ganancia."
    },
    {
      "id": "marx_explotacion",
      "nombre": "explotación",
      "autor": "marx",
      "etapa": 2,
      "libro": "El capital",
      "anio": 1867,
      "temas": [
        "occidente"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Apropiación del trabajo no pagado (plusvalía) del obrero por el capitalista."
    },
    {
      "id": "nietzsche_apolineo",
      "nombre": "apolíneo",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "El nacimiento de la tragedia",
      "anio": 1872,
      "temas": [
        "razon"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Impulso de la forma, la medida, la individualidad y la bella apariencia (sueño)."
    },
    {
      "id": "nietzsche_dionisiaco",
      "nombre": "dionisiaco",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "El nacimiento de la tragedia",
      "anio": 1872,
      "temas": [
        "vida"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Impulso de la embriaguez, el exceso y la fusión con la vida, que rompe la individualidad."
    },
    {
      "id": "nietzsche_uno_primordial",
      "nombre": "Uno primordial",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "El nacimiento de la tragedia",
      "anio": 1872,
      "temas": [
        "unidad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "El fondo dolorido y contradictorio de la existencia, al que se vuelve en la experiencia dionisiaca."
    },
    {
      "id": "nietzsche_principio_de_individuacion",
      "nombre": "principio de individuación",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "El nacimiento de la tragedia",
      "anio": 1872,
      "temas": [
        "unidad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Principium individuationis (Schopenhauer): la separación en individuos, propia de lo apolíneo."
    },
    {
      "id": "nietzsche_socratismo",
      "nombre": "socratismo",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "El nacimiento de la tragedia",
      "anio": 1872,
      "temas": [
        "occidente"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Racionalismo optimista que cree que la razón puede corregir el ser. Mata la tragedia y es signo de decadencia."
    },
    {
      "id": "nietzsche_espiritu_libre",
      "nombre": "espíritu libre",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Humano, demasiado humano",
      "anio": 1878,
      "temas": [
        "individuo",
        "libertad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Quien se libera de las tradiciones, la fe y la moral heredadas y piensa por sí mismo."
    },
    {
      "id": "nietzsche_muerte_de_dios",
      "nombre": "muerte de Dios",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "La gaya ciencia",
      "anio": 1882,
      "temas": [
        "occidente",
        "dios"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "«Dios ha muerto y nosotros lo hemos matado»: se derrumba el fundamento de los valores occidentales."
    },
    {
      "id": "nietzsche_el_loco",
      "nombre": "el loco",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "La gaya ciencia",
      "anio": 1882,
      "temas": [
        "dios"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Personaje del aforismo 125 que anuncia la muerte de Dios en el mercado ante hombres que no lo entienden."
    },
    {
      "id": "nietzsche_eterno_retorno",
      "nombre": "eterno retorno",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "La gaya ciencia",
      "anio": 1882,
      "temas": [
        "progreso"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "¿Querrías vivir tu vida una y otra vez, infinitas veces, igual? Es la prueba suprema de afirmación de la vida."
    },
    {
      "id": "nietzsche_amor_fati",
      "nombre": "amor fati",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "La gaya ciencia",
      "anio": 1882,
      "temas": [
        "vida"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Amor al destino: no solo soportar lo necesario, sino amarlo."
    },
    {
      "id": "nietzsche_superhombre",
      "nombre": "superhombre",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Así habló Zaratustra",
      "anio": 1883,
      "temas": [
        "individuo",
        "hombre"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "«El hombre es algo que debe ser superado». Crea sus propios valores tras la muerte de Dios."
    },
    {
      "id": "nietzsche_ultimo_hombre",
      "nombre": "último hombre",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Así habló Zaratustra",
      "anio": 1883,
      "temas": [
        "progreso",
        "hombre"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "El hombre mediocre y satisfecho que solo busca comodidad: «hemos inventado la felicidad»."
    },
    {
      "id": "nietzsche_tres_transformaciones",
      "nombre": "tres transformaciones",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Así habló Zaratustra",
      "anio": 1883,
      "temas": [
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El espíritu se vuelve camello (carga el deber), león (dice «yo quiero») y niño (crea valores nuevos)."
    },
    {
      "id": "nietzsche_voluntad_de_poder",
      "nombre": "voluntad de poder",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Así habló Zaratustra",
      "anio": 1883,
      "temas": [
        "individuo",
        "vida"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La esencia de la vida: impulso de crecer, dominar, interpretar y superarse."
    },
    {
      "id": "nietzsche_perspectivismo",
      "nombre": "perspectivismo",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Más allá del bien y del mal",
      "anio": 1886,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "No hay hechos, solo interpretaciones: todo conocimiento es desde una perspectiva."
    },
    {
      "id": "nietzsche_voluntad_de_verdad",
      "nombre": "voluntad de verdad",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Más allá del bien y del mal",
      "anio": 1886,
      "temas": [
        "razon"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "La exigencia incondicional de verdad es también una forma de moral y de voluntad de poder."
    },
    {
      "id": "nietzsche_mas_alla_del_bien_y_del_mal",
      "nombre": "más allá del bien y del mal",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Más allá del bien y del mal",
      "anio": 1886,
      "temas": [
        "libertad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Superar la oposición moral bien/mal en nombre de valores que afirmen la vida."
    },
    {
      "id": "nietzsche_moral_de_senores",
      "nombre": "moral de señores",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Más allá del bien y del mal",
      "anio": 1886,
      "temas": [
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Los nobles se valoran a sí mismos como «buenos» y llaman «malo» a lo bajo."
    },
    {
      "id": "nietzsche_moral_de_rebano",
      "nombre": "moral de rebaño",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Más allá del bien y del mal",
      "anio": 1886,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Moral que valora la igualdad, la utilidad gregaria y la obediencia, y teme al individuo excepcional."
    },
    {
      "id": "nietzsche_moral_de_esclavos",
      "nombre": "moral de esclavos",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "La genealogía de la moral",
      "anio": 1887,
      "temas": [
        "occidente",
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Nace del resentimiento de los débiles, que invierten los valores: lo fuerte es «malvado» y lo débil, «bueno»."
    },
    {
      "id": "nietzsche_resentimiento",
      "nombre": "resentimiento",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "La genealogía de la moral",
      "anio": 1887,
      "temas": [
        "occidente"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Venganza imaginaria de quienes no pueden actuar. Es creador de valores en la moral de esclavos."
    },
    {
      "id": "nietzsche_mala_conciencia",
      "nombre": "mala conciencia",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "La genealogía de la moral",
      "anio": 1887,
      "temas": [
        "occidente"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Los instintos que no pueden descargarse hacia afuera se vuelven contra uno mismo y producen culpa."
    },
    {
      "id": "nietzsche_ideal_ascetico",
      "nombre": "ideal ascético",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "La genealogía de la moral",
      "anio": 1887,
      "temas": [
        "occidente"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Negación de la vida en nombre de un más allá. El hombre prefiere «querer la nada a no querer»."
    },
    {
      "id": "nietzsche_sacerdote_ascetico",
      "nombre": "sacerdote ascético",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "La genealogía de la moral",
      "anio": 1887,
      "temas": [
        "dios"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Médico y pastor del rebaño enfermo: cambia la dirección del resentimiento hacia la culpa."
    },
    {
      "id": "nietzsche_nihilismo",
      "nombre": "nihilismo",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "Fragmentos póstumos",
      "anio": 1887,
      "temas": [
        "occidente"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Los valores supremos se desvalorizan: falta la meta y la respuesta al «¿para qué?»."
    },
    {
      "id": "nietzsche_transvaloracion",
      "nombre": "transvaloración",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "El Anticristo",
      "anio": 1888,
      "temas": [
        "progreso"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Transvaloración de todos los valores: crear nuevos valores que afirmen la vida frente a la moral cristiana."
    },
    {
      "id": "nietzsche_sabiduria_del_sileno",
      "nombre": "sabiduría del Sileno",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "El nacimiento de la tragedia",
      "anio": 1872,
      "temas": [
        "vida",
        "hombre"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "«Lo mejor es no haber nacido; lo segundo, morir pronto». Los griegos miraron ese horror y respondieron con el arte: la existencia solo se justifica como fenómeno estético."
    },
    {
      "id": "nietzsche_culpa_como_deuda",
      "nombre": "culpa como deuda (Schuld)",
      "autor": "nietzsche",
      "etapa": 0,
      "libro": "La genealogía de la moral",
      "anio": 1887,
      "temas": [
        "occidente",
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La culpa no nace de la conciencia moral sino de la relación acreedor–deudor: quien no paga, paga con dolor. El sacerdote vuelve esa deuda hacia adentro como pecado."
    },
    {
      "id": "spencer_adaptacion",
      "nombre": "adaptación",
      "autor": "spencer",
      "etapa": 0,
      "libro": "Social Statics",
      "anio": 1851,
      "temas": [
        "vida"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Todo ser vivo y toda sociedad tienden a ajustarse a sus condiciones. El mal es falta de adaptación."
    },
    {
      "id": "spencer_evolucion",
      "nombre": "evolución",
      "autor": "spencer",
      "etapa": 0,
      "libro": "First Principles",
      "anio": 1862,
      "temas": [
        "progreso"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Ley universal: integración de materia y disipación de movimiento, de lo homogéneo indefinido a lo heterogéneo definido."
    },
    {
      "id": "spencer_diferenciacion",
      "nombre": "diferenciación",
      "autor": "spencer",
      "etapa": 0,
      "libro": "First Principles",
      "anio": 1862,
      "temas": [
        "progreso"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Paso de lo homogéneo a lo heterogéneo: las partes se especializan en funciones distintas."
    },
    {
      "id": "spencer_integracion",
      "nombre": "integración",
      "autor": "spencer",
      "etapa": 0,
      "libro": "First Principles",
      "anio": 1862,
      "temas": [
        "progreso",
        "unidad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Las partes diferenciadas se vuelven más interdependientes y forman un todo más coherente."
    },
    {
      "id": "spencer_lo_incognoscible",
      "nombre": "lo Incognoscible",
      "autor": "spencer",
      "etapa": 0,
      "libro": "First Principles",
      "anio": 1862,
      "temas": [
        "razon",
        "dios"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "La realidad última que está detrás de los fenómenos no puede conocerse. Ahí se reconcilian ciencia y religión."
    },
    {
      "id": "spencer_supervivencia_del_mas_apto",
      "nombre": "supervivencia del más apto",
      "autor": "spencer",
      "etapa": 0,
      "libro": "Principles of Biology",
      "anio": 1864,
      "temas": [
        "progreso"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Expresión de Spencer: sobreviven los mejor adaptados. Aplicada a la sociedad, rechaza ayudar a los débiles."
    },
    {
      "id": "spencer_organicismo_social",
      "nombre": "organicismo social",
      "autor": "spencer",
      "etapa": 0,
      "libro": "Principles of Sociology",
      "anio": 1876,
      "temas": [
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "La sociedad es como un organismo: crece, se diferencia y se integra."
    },
    {
      "id": "spencer_sociedad_militar",
      "nombre": "sociedad militar",
      "autor": "spencer",
      "etapa": 0,
      "libro": "Principles of Sociology",
      "anio": 1876,
      "temas": [
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Cooperación obligatoria, jerarquía y Estado fuerte, orientada a la guerra."
    },
    {
      "id": "spencer_sociedad_industrial",
      "nombre": "sociedad industrial",
      "autor": "spencer",
      "etapa": 0,
      "libro": "Principles of Sociology",
      "anio": 1876,
      "temas": [
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Cooperación voluntaria, contrato y libertad individual. El progreso va de la militar a la industrial."
    },
    {
      "id": "bradley_mi_posicion_y_sus_deberes",
      "nombre": "mi posición y sus deberes",
      "autor": "bradley",
      "etapa": 0,
      "libro": "Ethical Studies",
      "anio": 1876,
      "temas": [
        "individuo"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "El individuo se realiza cumpliendo los deberes de su lugar en el organismo social."
    },
    {
      "id": "bradley_autorrealizacion",
      "nombre": "autorrealización",
      "autor": "bradley",
      "etapa": 0,
      "libro": "Ethical Studies",
      "anio": 1876,
      "temas": [
        "libertad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Fin de la moral: «realízate como un todo infinito»."
    },
    {
      "id": "bradley_organismo_moral",
      "nombre": "organismo moral",
      "autor": "bradley",
      "etapa": 0,
      "libro": "Ethical Studies",
      "anio": 1876,
      "temas": [
        "sociedad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "La comunidad como todo vivo cuyos miembros son órganos con funciones; fuera de ella, el individuo es una abstracción."
    },
    {
      "id": "bradley_apariencia_y_realidad",
      "nombre": "apariencia y realidad",
      "autor": "bradley",
      "etapa": 0,
      "libro": "Apariencia y realidad",
      "anio": 1893,
      "temas": [
        "razon"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Las relaciones, el espacio, el tiempo y el yo son contradictorios y por tanto apariencia; la realidad es un todo."
    },
    {
      "id": "bradley_el_absoluto",
      "nombre": "el Absoluto",
      "autor": "bradley",
      "etapa": 0,
      "libro": "Apariencia y realidad",
      "anio": 1893,
      "temas": [
        "dios",
        "unidad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "La realidad como experiencia única, armoniosa y que todo lo incluye."
    },
    {
      "id": "bradley_monismo",
      "nombre": "monismo",
      "autor": "bradley",
      "etapa": 0,
      "libro": "Apariencia y realidad",
      "anio": 1893,
      "temas": [
        "unidad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Solo hay una realidad: el Absoluto. La pluralidad pertenece al nivel de la apariencia."
    },
    {
      "id": "durkheim_division_del_trabajo_social",
      "nombre": "división del trabajo social",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "La división del trabajo social",
      "anio": 1893,
      "temas": [
        "progreso"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "La especialización creciente transforma el tipo de cohesión social: de mecánica a orgánica."
    },
    {
      "id": "durkheim_solidaridad",
      "nombre": "solidaridad",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "La división del trabajo social",
      "anio": 1893,
      "temas": [
        "unidad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Lo que mantiene unida a la sociedad: hecho moral que se observa a través del derecho."
    },
    {
      "id": "durkheim_solidaridad_mecanica",
      "nombre": "solidaridad mecánica",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "La división del trabajo social",
      "anio": 1893,
      "temas": [
        "sociedad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Cohesión por semejanza en sociedades tradicionales, con conciencia colectiva fuerte y derecho represivo."
    },
    {
      "id": "durkheim_solidaridad_organica",
      "nombre": "solidaridad orgánica",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "La división del trabajo social",
      "anio": 1893,
      "temas": [
        "sociedad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Cohesión por interdependencia de funciones diferenciadas en sociedades modernas, con derecho restitutivo."
    },
    {
      "id": "durkheim_conciencia_colectiva",
      "nombre": "conciencia colectiva",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "La división del trabajo social",
      "anio": 1893,
      "temas": [
        "sociedad",
        "unidad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Conjunto de creencias y sentimientos comunes al promedio de los miembros de una sociedad."
    },
    {
      "id": "durkheim_hecho_social",
      "nombre": "hecho social",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "Las reglas del método sociológico",
      "anio": 1895,
      "temas": [
        "razon",
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Formas de actuar, pensar y sentir exteriores al individuo y coercitivas. Deben tratarse «como cosas»."
    },
    {
      "id": "durkheim_anomia",
      "nombre": "anomia",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "El suicidio",
      "anio": 1897,
      "temas": [
        "individuo",
        "sociedad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Falta de normas que regulen los deseos: deseos ilimitados que generan frustración. Causa del suicidio anómico."
    },
    {
      "id": "durkheim_culto_al_individuo",
      "nombre": "culto al individuo",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "El individualismo y los intelectuales",
      "anio": 1898,
      "temas": [
        "individuo"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "En la sociedad moderna, la persona humana se vuelve lo sagrado común."
    },
    {
      "id": "durkheim_representaciones_colectivas",
      "nombre": "representaciones colectivas",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "Representaciones individuales y representaciones colectivas",
      "anio": 1898,
      "temas": [
        "razon"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Ideas y categorías producidas por la sociedad que se imponen a los individuos."
    },
    {
      "id": "durkheim_sagrado_profano",
      "nombre": "sagrado/profano",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "Las formas elementales de la vida religiosa",
      "anio": 1912,
      "temas": [
        "dios"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "La religión divide el mundo en lo sagrado (separado, prohibido) y lo profano (lo ordinario)."
    },
    {
      "id": "durkheim_efervescencia_colectiva",
      "nombre": "efervescencia colectiva",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "Las formas elementales de la vida religiosa",
      "anio": 1912,
      "temas": [
        "dios"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Exaltación de la reunión ritual en la que nace y se renueva lo sagrado: la sociedad se siente a sí misma."
    },
    {
      "id": "durkheim_homo_duplex",
      "nombre": "homo duplex",
      "autor": "durkheim",
      "etapa": 0,
      "libro": "El dualismo de la naturaleza humana",
      "anio": 1914,
      "temas": [
        "individuo",
        "hombre"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "El hombre es doble: un ser individual (cuerpo, apetitos) y un ser social (moral, razón)."
    },
    {
      "id": "freud_inconsciente",
      "nombre": "inconsciente",
      "autor": "freud",
      "etapa": 1,
      "libro": "Conferencias de introducción al psicoanálisis",
      "anio": 1917,
      "temas": [
        "individuo"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "La mayor parte de la vida psíquica no es consciente. «El yo no es amo en su propia casa»."
    },
    {
      "id": "freud_libido",
      "nombre": "libido",
      "autor": "freud",
      "etapa": 1,
      "libro": "Conferencias de introducción al psicoanálisis",
      "anio": 1917,
      "temas": [
        "individuo"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Energía de la pulsión sexual, presente desde la infancia."
    },
    {
      "id": "freud_principio_de_realidad",
      "nombre": "principio de realidad",
      "autor": "freud",
      "etapa": 1,
      "libro": "Conferencias de introducción al psicoanálisis",
      "anio": 1917,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Modifica al principio de placer: pospone la satisfacción para adaptarse al mundo exterior."
    },
    {
      "id": "freud_determinismo_psiquico",
      "nombre": "determinismo psíquico",
      "autor": "freud",
      "etapa": 1,
      "libro": "Conferencias de introducción al psicoanálisis",
      "anio": 1917,
      "temas": [
        "libertad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Nada en la vida psíquica es azar: lapsus, sueños y síntomas tienen causas inconscientes."
    },
    {
      "id": "freud_aparato_psiquico",
      "nombre": "aparato psíquico",
      "autor": "freud",
      "etapa": 1,
      "libro": "Conferencias de introducción al psicoanálisis",
      "anio": 1917,
      "temas": [
        "hombre"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Modelo de la mente dividido en instancias (consciente, preconsciente, inconsciente; luego ello, yo y superyó)."
    },
    {
      "id": "freud_sublimacion",
      "nombre": "sublimación",
      "autor": "freud",
      "etapa": 1,
      "libro": "Conferencias de introducción al psicoanálisis",
      "anio": 1917,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Desviar la pulsión sexual hacia fines no sexuales socialmente valorados (arte, ciencia)."
    },
    {
      "id": "freud_eros",
      "nombre": "Eros (pulsión de vida)",
      "autor": "freud",
      "etapa": 2,
      "libro": "Más allá del principio de placer",
      "anio": 1920,
      "temas": [
        "vida",
        "unidad"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Pulsión de vida: tiende a unir, conservar y formar unidades cada vez mayores."
    },
    {
      "id": "freud_tanatos",
      "nombre": "Tánatos (pulsión de muerte)",
      "autor": "freud",
      "etapa": 2,
      "libro": "Más allá del principio de placer",
      "anio": 1920,
      "temas": [
        "vida",
        "sociedad"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Pulsión de muerte: tiende a la destrucción y a volver a lo inorgánico; hacia fuera es agresividad."
    },
    {
      "id": "freud_ello",
      "nombre": "ello",
      "autor": "freud",
      "etapa": 2,
      "libro": "El yo y el ello",
      "anio": 1923,
      "temas": [
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Instancia de las pulsiones, inconsciente, regida por el principio de placer."
    },
    {
      "id": "freud_yo",
      "nombre": "yo",
      "autor": "freud",
      "etapa": 2,
      "libro": "El yo y el ello",
      "anio": 1923,
      "temas": [
        "individuo"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Instancia que media entre el ello, el superyó y la realidad."
    },
    {
      "id": "freud_superyo",
      "nombre": "superyó",
      "autor": "freud",
      "etapa": 2,
      "libro": "El yo y el ello",
      "anio": 1923,
      "temas": [
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Conciencia moral interiorizada, heredera de la autoridad de los padres."
    },
    {
      "id": "freud_ilusion",
      "nombre": "ilusión",
      "autor": "freud",
      "etapa": 2,
      "libro": "El porvenir de una ilusión",
      "anio": 1927,
      "temas": [
        "dios"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La religión es una ilusión: una creencia motivada por el deseo infantil de un padre protector."
    },
    {
      "id": "freud_sentimiento_oceanico",
      "nombre": "sentimiento oceánico",
      "autor": "freud",
      "etapa": 2,
      "libro": "El malestar en la cultura",
      "anio": 1930,
      "temas": [
        "dios"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Sensación de unión ilimitada con el todo. Freud la explica como resto del yo infantil, no como fuente de la religión."
    },
    {
      "id": "freud_malestar_en_la_cultura",
      "nombre": "malestar en la cultura",
      "autor": "freud",
      "etapa": 2,
      "libro": "El malestar en la cultura",
      "anio": 1930,
      "temas": [
        "occidente"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "La cultura exige reprimir las pulsiones sexuales y agresivas, y eso produce infelicidad."
    },
    {
      "id": "freud_renuncia_pulsional",
      "nombre": "renuncia pulsional",
      "autor": "freud",
      "etapa": 2,
      "libro": "El malestar en la cultura",
      "anio": 1930,
      "temas": [
        "progreso"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La cultura se edifica sobre la renuncia a la satisfacción de las pulsiones."
    },
    {
      "id": "freud_homo_homini_lupus",
      "nombre": "homo homini lupus",
      "autor": "freud",
      "etapa": 2,
      "libro": "El malestar en la cultura",
      "anio": 1930,
      "temas": [
        "hombre"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "«El hombre es un lobo para el hombre»: la agresividad es una inclinación innata."
    },
    {
      "id": "freud_cultura",
      "nombre": "cultura",
      "autor": "freud",
      "etapa": 2,
      "libro": "El malestar en la cultura",
      "anio": 1930,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Todo lo que eleva al hombre sobre la animalidad y regula sus relaciones; lucha entre Eros y Tánatos."
    },
    {
      "id": "freud_sentimiento_de_culpa",
      "nombre": "sentimiento de culpa",
      "autor": "freud",
      "etapa": 2,
      "libro": "El malestar en la cultura",
      "anio": 1930,
      "temas": [
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Precio del progreso cultural: la agresión vuelta hacia dentro por el superyó."
    },
    {
      "id": "freud_superyo_cultural",
      "nombre": "superyó cultural",
      "autor": "freud",
      "etapa": 2,
      "libro": "El malestar en la cultura",
      "anio": 1930,
      "temas": [
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Exigencias éticas de una época, impuestas como el superyó individual."
    },
    {
      "id": "freud_neurosis",
      "nombre": "neurosis",
      "autor": "freud",
      "etapa": 1,
      "libro": "Conferencias de introducción al psicoanálisis",
      "anio": 1917,
      "temas": [
        "occidente",
        "individuo"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Conflicto entre el yo y lo reprimido que sale como síntoma. En clase: Occidente es una forma de vida neurotizante porque exige renuncia pulsional constante."
    },
    {
      "id": "freud_represion",
      "nombre": "represión",
      "autor": "freud",
      "etapa": 2,
      "libro": "El yo y el ello",
      "anio": 1923,
      "temas": [
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Esfuerzo que mantiene un contenido fuera de la conciencia. Lo reprimido no desaparece: vuelve en sueños, lapsus y síntomas."
    },
    {
      "id": "freud_complejo_de_edipo",
      "nombre": "complejo de Edipo",
      "autor": "freud",
      "etapa": 1,
      "libro": "Conferencias de introducción al psicoanálisis",
      "anio": 1917,
      "temas": [
        "individuo",
        "hombre"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Amor al progenitor de un sexo y rivalidad con el otro. Si no se resuelve es la raíz de la neurosis; al resolverse deja como heredero al superyó."
    },
    {
      "id": "freud_principio_de_placer",
      "nombre": "principio de placer",
      "autor": "freud",
      "etapa": 2,
      "libro": "El malestar en la cultura",
      "anio": 1930,
      "temas": [
        "vida",
        "hombre"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Meta que rige la psique: buscar placer y evitar dolor. La felicidad plena es imposible porque el placer solo se siente como contraste."
    },
    {
      "id": "freud_fuentes_del_sufrimiento",
      "nombre": "tres fuentes del sufrimiento",
      "autor": "freud",
      "etapa": 2,
      "libro": "El malestar en la cultura",
      "anio": 1930,
      "temas": [
        "vida",
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La naturaleza, el propio cuerpo y los vínculos con los demás. El yo se defiende con aislamiento, intoxicación, sublimación o delirio colectivo (religión)."
    },
    {
      "id": "freud_hipocresia_cultural",
      "nombre": "hipócrita de la cultura",
      "autor": "freud",
      "etapa": 1,
      "libro": "De guerra y muerte",
      "anio": 1915,
      "temas": [
        "progreso",
        "occidente",
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Obedece la moral por conveniencia o miedo, no por transformación interior. Cuando el Estado suspende las prohibiciones en la guerra, sus pulsiones salen."
    },
    {
      "id": "freud_actitud_ante_la_muerte",
      "nombre": "actitud ante la muerte",
      "autor": "freud",
      "etapa": 1,
      "libro": "De guerra y muerte",
      "anio": 1915,
      "temas": [
        "vida",
        "dios"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Nadie cree en su propia muerte: en el inconsciente somos inmortales. «Si quieres soportar la vida, prepárate para la muerte»."
    },
    {
      "id": "weber_beruf",
      "nombre": "Beruf",
      "autor": "weber",
      "etapa": 0,
      "libro": "La ética protestante y el espíritu del capitalismo",
      "anio": 1905,
      "temas": [
        "individuo"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Profesión como vocación: Lutero da al trabajo mundano un sentido religioso."
    },
    {
      "id": "weber_ascetismo_intramundano",
      "nombre": "ascetismo intramundano",
      "autor": "weber",
      "etapa": 0,
      "libro": "La ética protestante y el espíritu del capitalismo",
      "anio": 1905,
      "temas": [
        "individuo"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Disciplina metódica de la vida en el mundo (trabajo, ahorro), no en el monasterio."
    },
    {
      "id": "weber_predestinacion",
      "nombre": "predestinación",
      "autor": "weber",
      "etapa": 0,
      "libro": "La ética protestante y el espíritu del capitalismo",
      "anio": 1905,
      "temas": [
        "dios"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Doctrina calvinista: Dios ya eligió a los salvados. El éxito en el trabajo se vuelve signo de elección."
    },
    {
      "id": "weber_jaula_de_hierro",
      "nombre": "jaula de hierro",
      "autor": "weber",
      "etapa": 0,
      "libro": "La ética protestante y el espíritu del capitalismo",
      "anio": 1905,
      "temas": [
        "occidente"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "El capitalismo racionalizado, ya sin su espíritu religioso, encierra a los individuos."
    },
    {
      "id": "weber_especialistas_sin_espiritu",
      "nombre": "especialistas sin espíritu",
      "autor": "weber",
      "etapa": 0,
      "libro": "La ética protestante y el espíritu del capitalismo",
      "anio": 1905,
      "temas": [
        "hombre"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "«Especialistas sin espíritu, hedonistas sin corazón»: el tipo humano de la jaula de hierro."
    },
    {
      "id": "weber_racionalizacion",
      "nombre": "racionalización",
      "autor": "weber",
      "etapa": 0,
      "libro": "La ética protestante y el espíritu del capitalismo",
      "anio": 1905,
      "temas": [
        "progreso"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Proceso propio de Occidente: cálculo, método y eficiencia se extienden a todos los ámbitos."
    },
    {
      "id": "weber_esferas_de_valor",
      "nombre": "esferas de valor",
      "autor": "weber",
      "etapa": 0,
      "libro": "Consideración intermedia",
      "anio": 1915,
      "temas": [
        "unidad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Economía, política, estética, erótica e intelecto se separan de la religión y siguen su propia lógica."
    },
    {
      "id": "weber_desencantamiento_del_mundo",
      "nombre": "desencantamiento del mundo",
      "autor": "weber",
      "etapa": 0,
      "libro": "La ciencia como vocación",
      "anio": 1919,
      "temas": [
        "progreso",
        "dios"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Ya no hay poderes mágicos: todo se puede dominar por el cálculo, pero el mundo pierde sentido."
    },
    {
      "id": "weber_politeismo_de_valores",
      "nombre": "politeísmo de valores",
      "autor": "weber",
      "etapa": 0,
      "libro": "La ciencia como vocación",
      "anio": 1919,
      "temas": [
        "libertad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Los valores últimos chocan como dioses en guerra y la ciencia no puede decidir entre ellos."
    },
    {
      "id": "weber_racionalidad_con_arreglo_a_fines",
      "nombre": "racionalidad con arreglo a fines",
      "autor": "weber",
      "etapa": 0,
      "libro": "Economía y sociedad",
      "anio": 1922,
      "temas": [
        "razon"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Acción que elige los medios más eficaces para un fin calculado."
    },
    {
      "id": "weber_racionalidad_con_arreglo_a_valores",
      "nombre": "racionalidad con arreglo a valores",
      "autor": "weber",
      "etapa": 0,
      "libro": "Economía y sociedad",
      "anio": 1922,
      "temas": [
        "razon"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Acción por convicción en el valor propio de algo, sin importar las consecuencias."
    },
    {
      "id": "weber_accion_social",
      "nombre": "acción social",
      "autor": "weber",
      "etapa": 0,
      "libro": "Economía y sociedad",
      "anio": 1922,
      "temas": [
        "sociedad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Acción cuyo sentido subjetivo se refiere a la conducta de otros. Es el objeto de la sociología comprensiva."
    },
    {
      "id": "weber_dominacion",
      "nombre": "dominación",
      "autor": "weber",
      "etapa": 0,
      "libro": "Economía y sociedad",
      "anio": 1922,
      "temas": [
        "sociedad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Probabilidad de ser obedecido. Tres tipos legítimos: tradicional, carismática y legal-racional."
    },
    {
      "id": "weber_burocracia",
      "nombre": "burocracia",
      "autor": "weber",
      "etapa": 0,
      "libro": "Economía y sociedad",
      "anio": 1922,
      "temas": [
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Forma más racional y eficiente de dominación legal: reglas, jerarquía, expertos."
    },
    {
      "id": "weber_reificacion",
      "nombre": "reificación (cosificación)",
      "autor": "weber",
      "etapa": 0,
      "libro": "Weber leído por Picó, Modernidad y postmodernidad",
      "anio": 1905,
      "temas": [
        "occidente",
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La razón instrumental trata a las personas como objetos administrables («capital humano»). Ejemplo extremo de clase: la burocratización del asesinato en los campos nazis."
    },
    {
      "id": "bergson_duracion",
      "nombre": "duración",
      "autor": "bergson",
      "etapa": 1,
      "libro": "Ensayo sobre los datos inmediatos de la conciencia",
      "anio": 1889,
      "temas": [
        "individuo",
        "vida"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Tiempo vivido: flujo cualitativo e indivisible, distinto del tiempo espacializado de la ciencia."
    },
    {
      "id": "bergson_multiplicidad_cualitativa",
      "nombre": "multiplicidad cualitativa",
      "autor": "bergson",
      "etapa": 1,
      "libro": "Ensayo sobre los datos inmediatos de la conciencia",
      "anio": 1889,
      "temas": [
        "unidad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Los estados de conciencia se funden unos en otros sin poder contarse, a diferencia de lo cuantitativo."
    },
    {
      "id": "bergson_acto_libre",
      "nombre": "acto libre",
      "autor": "bergson",
      "etapa": 1,
      "libro": "Ensayo sobre los datos inmediatos de la conciencia",
      "anio": 1889,
      "temas": [
        "libertad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Acto que brota de la personalidad entera en la duración. La libertad se vive, no se demuestra."
    },
    {
      "id": "bergson_intuicion",
      "nombre": "intuición",
      "autor": "bergson",
      "etapa": 1,
      "libro": "La evolución creadora",
      "anio": 1907,
      "temas": [
        "individuo",
        "razon"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Conocimiento que se coloca dentro del movimiento y capta la duración y la vida."
    },
    {
      "id": "bergson_inteligencia",
      "nombre": "inteligencia",
      "autor": "bergson",
      "etapa": 1,
      "libro": "La evolución creadora",
      "anio": 1907,
      "temas": [
        "razon"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Facultad de fabricar herramientas; divide lo real en cosas estables y no comprende la vida."
    },
    {
      "id": "bergson_instinto",
      "nombre": "instinto",
      "autor": "bergson",
      "etapa": 1,
      "libro": "La evolución creadora",
      "anio": 1907,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Facultad de usar instrumentos organizados; simpatía inconsciente con la vida."
    },
    {
      "id": "bergson_homo_faber",
      "nombre": "homo faber",
      "autor": "bergson",
      "etapa": 1,
      "libro": "La evolución creadora",
      "anio": 1907,
      "temas": [
        "razon",
        "hombre"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "El hombre se define más como fabricante de herramientas que como homo sapiens."
    },
    {
      "id": "bergson_evolucion_creadora",
      "nombre": "evolución creadora",
      "autor": "bergson",
      "etapa": 1,
      "libro": "La evolución creadora",
      "anio": 1907,
      "temas": [
        "progreso"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La evolución es creación continua de formas nuevas e imprevisibles, ni mecanismo ni plan."
    },
    {
      "id": "bergson_elan_vital",
      "nombre": "élan vital",
      "autor": "bergson",
      "etapa": 1,
      "libro": "La evolución creadora",
      "anio": 1907,
      "temas": [
        "progreso",
        "vida",
        "unidad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Impulso vital: corriente de vida que se divide en direcciones divergentes al crear las especies."
    },
    {
      "id": "bergson_sociedad_cerrada",
      "nombre": "sociedad cerrada",
      "autor": "bergson",
      "etapa": 2,
      "libro": "Las dos fuentes de la moral y de la religión",
      "anio": 1932,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Grupo unido por la presión y el instinto de defensa frente a otros grupos."
    },
    {
      "id": "bergson_sociedad_abierta",
      "nombre": "sociedad abierta",
      "autor": "bergson",
      "etapa": 2,
      "libro": "Las dos fuentes de la moral y de la religión",
      "anio": 1932,
      "temas": [
        "libertad",
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Ideal que abarca a toda la humanidad, impulsado por el amor de los místicos."
    },
    {
      "id": "bergson_obligacion_moral",
      "nombre": "obligación moral",
      "autor": "bergson",
      "etapa": 2,
      "libro": "Las dos fuentes de la moral y de la religión",
      "anio": 1932,
      "temas": [
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Presión social del hábito (moral cerrada) frente a la aspiración de los grandes hombres (moral abierta)."
    },
    {
      "id": "bergson_religion_estatica",
      "nombre": "religión estática",
      "autor": "bergson",
      "etapa": 2,
      "libro": "Las dos fuentes de la moral y de la religión",
      "anio": 1932,
      "temas": [
        "dios"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Religión defensiva de la naturaleza contra la angustia que produce la inteligencia."
    },
    {
      "id": "bergson_religion_dinamica",
      "nombre": "religión dinámica",
      "autor": "bergson",
      "etapa": 2,
      "libro": "Las dos fuentes de la moral y de la religión",
      "anio": 1932,
      "temas": [
        "dios"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Religión de los místicos: contacto con el esfuerzo creador de la vida."
    },
    {
      "id": "bergson_funcion_fabuladora",
      "nombre": "función fabuladora",
      "autor": "bergson",
      "etapa": 2,
      "libro": "Las dos fuentes de la moral y de la religión",
      "anio": 1932,
      "temas": [
        "dios"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Facultad de crear ficciones (dioses, mitos) que protegen al grupo."
    },
    {
      "id": "bergson_misticismo",
      "nombre": "misticismo",
      "autor": "bergson",
      "etapa": 2,
      "libro": "Las dos fuentes de la moral y de la religión",
      "anio": 1932,
      "temas": [
        "dios"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Coincidencia parcial con el impulso vital; el místico completo actúa y ama a toda la humanidad."
    },
    {
      "id": "bergson_mecanica_y_mistica",
      "nombre": "mecánica y mística",
      "autor": "bergson",
      "etapa": 2,
      "libro": "Las dos fuentes de la moral y de la religión",
      "anio": 1932,
      "temas": [
        "occidente"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "La técnica ha agrandado el cuerpo humano, que pide un «suplemento de alma»: la mecánica necesita una mística."
    },
    {
      "id": "bergson_mecanicismo_y_finalismo",
      "nombre": "crítica al mecanicismo y al finalismo",
      "autor": "bergson",
      "etapa": 1,
      "libro": "La evolución creadora",
      "anio": 1907,
      "temas": [
        "progreso",
        "vida",
        "razon"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Ambos suponen que todo está dado: uno por causas pasadas, otro por una meta fijada. Para Bergson la vida es novedad imprevisible."
    },
    {
      "id": "wittgenstein_figura_logica",
      "nombre": "figura lógica",
      "autor": "wittgenstein",
      "etapa": 1,
      "libro": "Tractatus logico-philosophicus",
      "anio": 1921,
      "temas": [
        "razon"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La proposición es una figura de la realidad: comparte con el hecho su forma lógica."
    },
    {
      "id": "wittgenstein_estado_de_cosas",
      "nombre": "estado de cosas",
      "autor": "wittgenstein",
      "etapa": 1,
      "libro": "Tractatus logico-philosophicus",
      "anio": 1921,
      "temas": [
        "razon"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Combinación de objetos. El mundo es la totalidad de los hechos, no de las cosas."
    },
    {
      "id": "wittgenstein_decir_mostrar",
      "nombre": "decir/mostrar",
      "autor": "wittgenstein",
      "etapa": 1,
      "libro": "Tractatus logico-philosophicus",
      "anio": 1921,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Lo que puede decirse se dice con claridad; la forma lógica, la ética y el sentido solo se muestran."
    },
    {
      "id": "wittgenstein_lo_mistico",
      "nombre": "lo místico",
      "autor": "wittgenstein",
      "etapa": 1,
      "libro": "Tractatus logico-philosophicus",
      "anio": 1921,
      "temas": [
        "razon",
        "vida",
        "dios"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Lo inexpresable que se muestra: que el mundo sea, el sentido de la vida. «De lo que no se puede hablar, hay que callar»."
    },
    {
      "id": "wittgenstein_sujeto_metafisico",
      "nombre": "sujeto metafísico",
      "autor": "wittgenstein",
      "etapa": 1,
      "libro": "Tractatus logico-philosophicus",
      "anio": 1921,
      "temas": [
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El sujeto no pertenece al mundo: es un límite del mundo, como el ojo respecto del campo visual."
    },
    {
      "id": "wittgenstein_solipsismo",
      "nombre": "solipsismo",
      "autor": "wittgenstein",
      "etapa": 1,
      "libro": "Tractatus logico-philosophicus",
      "anio": 1921,
      "temas": [
        "individuo"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "«Los límites de mi lenguaje significan los límites de mi mundo»; el solipsismo, llevado al extremo, coincide con el realismo."
    },
    {
      "id": "wittgenstein_pseudoproblemas",
      "nombre": "pseudoproblemas",
      "autor": "wittgenstein",
      "etapa": 1,
      "libro": "Tractatus logico-philosophicus",
      "anio": 1921,
      "temas": [
        "occidente"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La mayoría de las preguntas filosóficas no son falsas sino sinsentidos que surgen de malentender la lógica del lenguaje."
    },
    {
      "id": "wittgenstein_juegos_de_lenguaje",
      "nombre": "juegos de lenguaje",
      "autor": "wittgenstein",
      "etapa": 2,
      "libro": "Investigaciones filosóficas",
      "anio": 1953,
      "temas": [
        "razon",
        "sociedad"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "El lenguaje es una multiplicidad de prácticas con reglas propias (ordenar, describir, bromear...)."
    },
    {
      "id": "wittgenstein_parecidos_de_familia",
      "nombre": "parecidos de familia",
      "autor": "wittgenstein",
      "etapa": 2,
      "libro": "Investigaciones filosóficas",
      "anio": 1953,
      "temas": [
        "razon",
        "unidad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Los usos de una palabra no comparten una esencia, sino semejanzas que se entrecruzan."
    },
    {
      "id": "wittgenstein_no_esencialismo",
      "nombre": "no esencialismo",
      "autor": "wittgenstein",
      "etapa": 2,
      "libro": "Investigaciones filosóficas",
      "anio": 1953,
      "temas": [
        "unidad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "No hay una esencia común detrás de los conceptos: «no pienses, ¡mira!»."
    },
    {
      "id": "wittgenstein_formas_de_vida",
      "nombre": "formas de vida",
      "autor": "wittgenstein",
      "etapa": 2,
      "libro": "Investigaciones filosóficas",
      "anio": 1953,
      "temas": [
        "razon",
        "vida",
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Imaginar un lenguaje es imaginar una forma de vida. Las prácticas compartidas son lo dado."
    },
    {
      "id": "wittgenstein_seguir_una_regla",
      "nombre": "seguir una regla",
      "autor": "wittgenstein",
      "etapa": 2,
      "libro": "Investigaciones filosóficas",
      "anio": 1953,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Seguir una regla es una práctica, una costumbre. Ninguna interpretación fija por sí sola su aplicación."
    },
    {
      "id": "wittgenstein_lenguaje_privado",
      "nombre": "lenguaje privado",
      "autor": "wittgenstein",
      "etapa": 2,
      "libro": "Investigaciones filosóficas",
      "anio": 1953,
      "temas": [
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Un lenguaje que solo yo pudiera entender es imposible: el significado requiere criterios públicos."
    },
    {
      "id": "wittgenstein_hechizo_del_lenguaje",
      "nombre": "hechizo del lenguaje",
      "autor": "wittgenstein",
      "etapa": 2,
      "libro": "Investigaciones filosóficas",
      "anio": 1953,
      "temas": [
        "occidente"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "«La filosofía es una lucha contra el embrujo de nuestro entendimiento por medio del lenguaje»."
    },
    {
      "id": "wittgenstein_significado_como_uso",
      "nombre": "significado como uso",
      "autor": "wittgenstein",
      "etapa": 2,
      "libro": "Investigaciones filosóficas",
      "anio": 1953,
      "temas": [
        "razon",
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El significado de una palabra es su uso en un juego de lenguaje, no el objeto que nombra (contra el modelo de san Agustín). Las palabras son como herramientas."
    },
    {
      "id": "heidegger_sentido_del_ser",
      "nombre": "sentido del ser",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "unidad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La pregunta fundamental de la filosofía, olvidada por la tradición: ¿qué significa «ser»?"
    },
    {
      "id": "heidegger_diferencia_ontologica",
      "nombre": "diferencia ontológica",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "occidente"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Distinción entre el ser y el ente. El ser no es un ente más."
    },
    {
      "id": "heidegger_olvido_del_ser",
      "nombre": "olvido del ser",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "occidente"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "La metafísica occidental ha pensado el ente y olvidado el ser mismo."
    },
    {
      "id": "heidegger_fenomenologia",
      "nombre": "fenomenología",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Método: «dejar ver lo que se muestra tal como se muestra desde sí mismo»."
    },
    {
      "id": "heidegger_aletheia",
      "nombre": "aletheia",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "razon"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Verdad como desocultamiento, no como adecuación entre juicio y cosa."
    },
    {
      "id": "heidegger_dasein",
      "nombre": "Dasein",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "individuo",
        "hombre"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "El ser humano como el ente al que en su ser le va su propio ser y que comprende el ser."
    },
    {
      "id": "heidegger_ser_en_cada_caso_mio",
      "nombre": "ser en cada caso mío",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "individuo"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "La existencia es siempre de alguien (Jemeinigkeit): no es un caso de un género."
    },
    {
      "id": "heidegger_ser_en_el_mundo",
      "nombre": "ser en el mundo",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "hombre"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El Dasein no es un sujeto frente a objetos: siempre está en un mundo de significados."
    },
    {
      "id": "heidegger_ser_con",
      "nombre": "ser con (Mitsein)",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "El Dasein es siempre con otros. El mundo es un mundo compartido."
    },
    {
      "id": "heidegger_das_man",
      "nombre": "das Man",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "individuo",
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El «uno», el «se»: se piensa y se hace lo que «se» piensa y «se» hace."
    },
    {
      "id": "heidegger_propiedad_impropiedad",
      "nombre": "propiedad/impropiedad",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Existir eligiéndose a sí mismo (propio) o perdido en el «uno» (impropio)."
    },
    {
      "id": "heidegger_cotidianidad",
      "nombre": "cotidianidad",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "vida"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "El modo de ser inmediato y habitual del Dasein, en general impropio."
    },
    {
      "id": "heidegger_caida",
      "nombre": "caída",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "vida"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Absorción del Dasein en el mundo y en el «uno»: habladuría, curiosidad, ambigüedad."
    },
    {
      "id": "heidegger_comprender",
      "nombre": "comprender",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Modo de ser del Dasein como proyectarse sobre posibilidades, no solo una facultad del conocer."
    },
    {
      "id": "heidegger_estado_de_abierto",
      "nombre": "estado de abierto",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "razon"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Erschlossenheit: el Dasein es su apertura (encontrarse, comprender, habla)."
    },
    {
      "id": "heidegger_estado_de_yecto",
      "nombre": "estado de yecto",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "libertad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Geworfenheit: el Dasein está arrojado a una situación que no eligió."
    },
    {
      "id": "heidegger_proyecto",
      "nombre": "proyecto",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "libertad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "El Dasein se comprende desde sus posibilidades; existe proyectándose."
    },
    {
      "id": "heidegger_poder_ser",
      "nombre": "poder ser",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "libertad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "El Dasein es sus posibilidades, no una esencia fija."
    },
    {
      "id": "heidegger_cura",
      "nombre": "cura (Sorge)",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "vida",
        "unidad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El ser del Dasein: anticiparse a sí, estando ya en el mundo, junto a los entes."
    },
    {
      "id": "heidegger_ser_para_la_muerte",
      "nombre": "ser para la muerte",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "vida"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "La muerte es la posibilidad más propia e insuperable. Asumirla abre la existencia propia."
    },
    {
      "id": "heidegger_resolucion",
      "nombre": "resolución",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "libertad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Entschlossenheit: asumir la propia existencia desde la angustia y la conciencia."
    },
    {
      "id": "heidegger_temporalidad",
      "nombre": "temporalidad",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "progreso"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El sentido de la cura: el Dasein es temporal (futuro, haber sido, presente)."
    },
    {
      "id": "heidegger_extasis_temporales",
      "nombre": "éxtasis temporales",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "unidad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Advenir, haber sido y presentar: la unidad de la temporalidad que «sale de sí»."
    },
    {
      "id": "heidegger_historicidad",
      "nombre": "historicidad",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "progreso"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "El Dasein es histórico porque es temporal: hereda posibilidades y las retoma."
    },
    {
      "id": "heidegger_ek_sistencia",
      "nombre": "ek-sistencia",
      "autor": "heidegger",
      "etapa": 2,
      "libro": "Carta sobre el humanismo",
      "anio": 1947,
      "temas": [
        "hombre"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Estar fuera de sí, en el claro del ser: así se define el hombre, no como animal racional."
    },
    {
      "id": "heidegger_pastor_del_ser",
      "nombre": "pastor del ser",
      "autor": "heidegger",
      "etapa": 2,
      "libro": "Carta sobre el humanismo",
      "anio": 1947,
      "temas": [
        "hombre"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "«El hombre no es el señor del ente, es el pastor del ser». «El lenguaje es la casa del ser»."
    },
    {
      "id": "heidegger_lo_sagrado",
      "nombre": "lo sagrado",
      "autor": "heidegger",
      "etapa": 2,
      "libro": "Carta sobre el humanismo",
      "anio": 1947,
      "temas": [
        "dios"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Dimensión que solo se abre al pensar la verdad del ser; condición para que la palabra «Dios» tenga sentido."
    },
    {
      "id": "heidegger_ontoteologia",
      "nombre": "ontoteología",
      "autor": "heidegger",
      "etapa": 2,
      "libro": "Identidad y diferencia",
      "anio": 1957,
      "temas": [
        "occidente",
        "dios"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "La metafísica piensa el ser como fundamento supremo, como Dios causa sui."
    },
    {
      "id": "heidegger_angustia",
      "nombre": "angustia",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "vida",
        "libertad",
        "individuo"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "No tiene objeto, a diferencia del temor: revela el ser en el mundo y las propias posibilidades. En clase: «si no está angustiado, está viviendo una vida inauténtica»."
    },
    {
      "id": "heidegger_util_a_la_mano",
      "nombre": "útil / ser a la mano",
      "autor": "heidegger",
      "etapa": 1,
      "libro": "Ser y tiempo",
      "anio": 1927,
      "temas": [
        "occidente",
        "razon"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El útil solo es por referencia a otros (el martillo). Crítica a Occidente según la clase: acabamos tratando a las personas, y a nosotros mismos, como útiles."
    },
    {
      "id": "gehlen_ser_carente",
      "nombre": "ser carente (Mängelwesen)",
      "autor": "gehlen",
      "etapa": 0,
      "libro": "El hombre",
      "anio": 1940,
      "temas": [
        "vida",
        "hombre"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "El hombre carece de instintos especializados y de órganos adaptados. Para sobrevivir debe crear cultura."
    },
    {
      "id": "gehlen_apertura_al_mundo",
      "nombre": "apertura al mundo",
      "autor": "gehlen",
      "etapa": 0,
      "libro": "El hombre",
      "anio": 1940,
      "temas": [
        "hombre"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Sin un medio fijo, el hombre está expuesto a un exceso de estímulos y debe orientarse por sí mismo."
    },
    {
      "id": "gehlen_descarga",
      "nombre": "descarga (Entlastung)",
      "autor": "gehlen",
      "etapa": 0,
      "libro": "El hombre",
      "anio": 1940,
      "temas": [
        "individuo"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Hábitos e instituciones descargan al hombre de decidir todo y liberan energía para tareas superiores."
    },
    {
      "id": "gehlen_instituciones",
      "nombre": "instituciones",
      "autor": "gehlen",
      "etapa": 0,
      "libro": "Hombre primitivo y cultura tardía",
      "anio": 1956,
      "temas": [
        "sociedad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Sustituyen a los instintos: estabilizan la conducta. Su erosión moderna sobrecarga al individuo."
    },
    {
      "id": "gehlen_cristalizacion",
      "nombre": "cristalización",
      "autor": "gehlen",
      "etapa": 0,
      "libro": "Sobre la cristalización cultural",
      "anio": 1961,
      "temas": [
        "progreso"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Las posibilidades culturales básicas ya están dadas; solo se combinan. Ya no surgen novedades de fondo."
    },
    {
      "id": "gehlen_posthistoria",
      "nombre": "posthistoria",
      "autor": "gehlen",
      "etapa": 0,
      "libro": "Sobre la cristalización cultural",
      "anio": 1961,
      "temas": [
        "progreso",
        "occidente"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Época sin grandes ideas nuevas ni metas históricas, en un estado estable de variación sin novedad."
    },
    {
      "id": "bell_sociedad_postindustrial",
      "nombre": "sociedad postindustrial",
      "autor": "bell",
      "etapa": 0,
      "libro": "El advenimiento de la sociedad post-industrial",
      "anio": 1973,
      "temas": [
        "progreso"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Economía de servicios en la que el conocimiento teórico es el principio axial."
    },
    {
      "id": "bell_contradicciones_culturales_del_capitalismo",
      "nombre": "contradicciones culturales del capitalismo",
      "autor": "bell",
      "etapa": 0,
      "libro": "Las contradicciones culturales del capitalismo",
      "anio": 1976,
      "temas": [
        "occidente"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El capitalismo produce una cultura hedonista que destruye la ética del trabajo que lo hizo posible."
    },
    {
      "id": "bell_tres_esferas",
      "nombre": "tres esferas",
      "autor": "bell",
      "etapa": 0,
      "libro": "Las contradicciones culturales del capitalismo",
      "anio": 1976,
      "temas": [
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La sociedad tiene tres esferas: tecnoeconómica (eficiencia), política (igualdad) y cultura (autorrealización)."
    },
    {
      "id": "bell_disyuncion_de_esferas",
      "nombre": "disyunción de esferas",
      "autor": "bell",
      "etapa": 0,
      "libro": "Las contradicciones culturales del capitalismo",
      "anio": 1976,
      "temas": [
        "occidente",
        "unidad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Las tres esferas siguen principios opuestos y ya no forman una unidad."
    },
    {
      "id": "bell_hedonismo",
      "nombre": "hedonismo",
      "autor": "bell",
      "etapa": 0,
      "libro": "Las contradicciones culturales del capitalismo",
      "anio": 1976,
      "temas": [
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Con el crédito y el consumo masivo, el placer sustituye al ascetismo protestante."
    },
    {
      "id": "baudrillard_masas",
      "nombre": "masas",
      "autor": "baudrillard",
      "etapa": 0,
      "libro": "A la sombra de las mayorías silenciosas",
      "anio": 1978,
      "temas": [
        "individuo"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Absorben toda la información sin responder ni representarse: un agujero negro de lo social."
    },
    {
      "id": "baudrillard_mayorias_silenciosas",
      "nombre": "mayorías silenciosas",
      "autor": "baudrillard",
      "etapa": 0,
      "libro": "A la sombra de las mayorías silenciosas",
      "anio": 1978,
      "temas": [
        "individuo"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Las masas no hablan; las encuestas y los medios solo producen simulaciones de su opinión."
    },
    {
      "id": "baudrillard_fin_de_lo_social",
      "nombre": "fin de lo social",
      "autor": "baudrillard",
      "etapa": 0,
      "libro": "A la sombra de las mayorías silenciosas",
      "anio": 1978,
      "temas": [
        "sociedad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Lo social, como relación y representación, desaparece en las masas."
    },
    {
      "id": "baudrillard_implosion",
      "nombre": "implosión",
      "autor": "baudrillard",
      "etapa": 0,
      "libro": "A la sombra de las mayorías silenciosas",
      "anio": 1978,
      "temas": [
        "sociedad",
        "unidad"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Colapso de las distinciones (medio/mensaje, real/representado, social/masa) por saturación."
    },
    {
      "id": "baudrillard_simulacro",
      "nombre": "simulacro",
      "autor": "baudrillard",
      "etapa": 0,
      "libro": "Cultura y simulacro",
      "anio": 1981,
      "temas": [
        "occidente"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Copia sin original: un signo que ya no remite a ninguna realidad."
    },
    {
      "id": "baudrillard_simulacion",
      "nombre": "simulación",
      "autor": "baudrillard",
      "etapa": 0,
      "libro": "Cultura y simulacro",
      "anio": 1981,
      "temas": [
        "occidente"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Generación por modelos de un real sin origen ni realidad; borra la diferencia entre verdadero y falso."
    },
    {
      "id": "baudrillard_hiperrealidad",
      "nombre": "hiperrealidad",
      "autor": "baudrillard",
      "etapa": 0,
      "libro": "Cultura y simulacro",
      "anio": 1981,
      "temas": [
        "progreso"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "Lo real producido por modelos, más real que lo real (Disneylandia, los medios)."
    },
    {
      "id": "lyotard_condicion_posmoderna",
      "nombre": "condición posmoderna",
      "autor": "lyotard",
      "etapa": 0,
      "libro": "La condición posmoderna",
      "anio": 1979,
      "temas": [
        "progreso"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Estado del saber en las sociedades más desarrolladas, tras la crisis de los relatos de legitimación."
    },
    {
      "id": "lyotard_metarrelatos",
      "nombre": "metarrelatos",
      "autor": "lyotard",
      "etapa": 0,
      "libro": "La condición posmoderna",
      "anio": 1979,
      "temas": [
        "progreso",
        "occidente"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Grandes relatos que legitimaban el saber (emancipación, Espíritu). Lo posmoderno es la incredulidad ante ellos."
    },
    {
      "id": "lyotard_saber_narrativo",
      "nombre": "saber narrativo",
      "autor": "lyotard",
      "etapa": 0,
      "libro": "La condición posmoderna",
      "anio": 1979,
      "temas": [
        "razon"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Saber tradicional que se legitima al ser contado; distinto del saber científico."
    },
    {
      "id": "lyotard_legitimacion",
      "nombre": "legitimación",
      "autor": "lyotard",
      "etapa": 0,
      "libro": "La condición posmoderna",
      "anio": 1979,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Lo que autoriza a un saber o a una norma como válidos. En la posmodernidad entra en crisis."
    },
    {
      "id": "lyotard_performatividad",
      "nombre": "performatividad",
      "autor": "lyotard",
      "etapa": 0,
      "libro": "La condición posmoderna",
      "anio": 1979,
      "temas": [
        "occidente"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Legitimación por eficiencia (la mejor relación input/output): «¿para qué sirve?» sustituye a «¿es verdad?»."
    },
    {
      "id": "lyotard_paralogia",
      "nombre": "paralogía",
      "autor": "lyotard",
      "etapa": 0,
      "libro": "La condición posmoderna",
      "anio": 1979,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Legitimación por el disenso y la invención de nuevas reglas, no por el consenso."
    },
    {
      "id": "lyotard_lazo_social",
      "nombre": "lazo social",
      "autor": "lyotard",
      "etapa": 0,
      "libro": "La condición posmoderna",
      "anio": 1979,
      "temas": [
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "El vínculo social está hecho de juegos de lenguaje heterogéneos."
    },
    {
      "id": "lyotard_nudos_de_comunicacion",
      "nombre": "nudos de comunicación",
      "autor": "lyotard",
      "etapa": 0,
      "libro": "La condición posmoderna",
      "anio": 1979,
      "temas": [
        "individuo"
      ],
      "importancia": 1,
      "dominio": 1,
      "definicion": "El individuo no está aislado: es un punto por el que pasan mensajes de distinta naturaleza."
    },
    {
      "id": "lyotard_disenso",
      "nombre": "disenso",
      "autor": "lyotard",
      "etapa": 0,
      "libro": "La condición posmoderna",
      "anio": 1979,
      "temas": [
        "unidad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "El consenso es solo un estado de la discusión; el fin es el disenso y la novedad."
    },
    {
      "id": "lyotard_heterogeneidad",
      "nombre": "heterogeneidad",
      "autor": "lyotard",
      "etapa": 0,
      "libro": "La condición posmoderna",
      "anio": 1979,
      "temas": [
        "unidad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Los juegos de lenguaje no pueden unificarse bajo un metalenguaje o metarrelato."
    },
    {
      "id": "habermas_esfera_publica",
      "nombre": "esfera pública",
      "autor": "habermas",
      "etapa": 0,
      "libro": "Historia y crítica de la opinión pública",
      "anio": 1962,
      "temas": [
        "sociedad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Espacio donde los ciudadanos discuten libremente asuntos de interés común y forman opinión."
    },
    {
      "id": "habermas_emancipacion",
      "nombre": "emancipación",
      "autor": "habermas",
      "etapa": 0,
      "libro": "Conocimiento e interés",
      "anio": 1968,
      "temas": [
        "libertad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Interés de la razón por liberarse de la dominación y de la falsa conciencia mediante la autorreflexión."
    },
    {
      "id": "habermas_proyecto_inacabado_de_la_modernidad",
      "nombre": "proyecto inacabado de la modernidad",
      "autor": "habermas",
      "etapa": 0,
      "libro": "La modernidad, un proyecto incompleto",
      "anio": 1980,
      "temas": [
        "progreso"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "No hay que abandonar la Ilustración sino completarla corrigiendo sus patologías."
    },
    {
      "id": "habermas_razon_comunicativa",
      "nombre": "razón comunicativa",
      "autor": "habermas",
      "etapa": 0,
      "libro": "Teoría de la acción comunicativa",
      "anio": 1981,
      "temas": [
        "razon"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Razón orientada al entendimiento entre sujetos que se dan razones."
    },
    {
      "id": "habermas_accion_comunicativa",
      "nombre": "acción comunicativa",
      "autor": "habermas",
      "etapa": 0,
      "libro": "Teoría de la acción comunicativa",
      "anio": 1981,
      "temas": [
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Acción coordinada por el entendimiento lingüístico, no por el cálculo de éxito."
    },
    {
      "id": "habermas_razon_instrumental",
      "nombre": "razón instrumental",
      "autor": "habermas",
      "etapa": 0,
      "libro": "Teoría de la acción comunicativa",
      "anio": 1981,
      "temas": [
        "occidente"
      ],
      "importancia": 5,
      "dominio": 1,
      "definicion": "Razón orientada al éxito y al control de medios; Habermas critica que se tome por la razón entera."
    },
    {
      "id": "habermas_mundo_de_la_vida",
      "nombre": "mundo de la vida",
      "autor": "habermas",
      "etapa": 0,
      "libro": "Teoría de la acción comunicativa",
      "anio": 1981,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Trasfondo de saberes y normas compartidos que se reproduce comunicativamente."
    },
    {
      "id": "habermas_sistema",
      "nombre": "sistema",
      "autor": "habermas",
      "etapa": 0,
      "libro": "Teoría de la acción comunicativa",
      "anio": 1981,
      "temas": [
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Mercado y Estado, coordinados por dinero y poder, no por el entendimiento."
    },
    {
      "id": "habermas_colonizacion_del_mundo_de_la_vida",
      "nombre": "colonización del mundo de la vida",
      "autor": "habermas",
      "etapa": 0,
      "libro": "Teoría de la acción comunicativa",
      "anio": 1981,
      "temas": [
        "occidente"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Los imperativos del sistema invaden ámbitos que deberían regirse por la comunicación."
    },
    {
      "id": "habermas_consenso",
      "nombre": "consenso",
      "autor": "habermas",
      "etapa": 0,
      "libro": "Teoría de la acción comunicativa",
      "anio": 1981,
      "temas": [
        "unidad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Acuerdo racional alcanzado sin coacción, solo por la fuerza del mejor argumento."
    },
    {
      "id": "pellicani_secularizacion",
      "nombre": "secularización",
      "autor": "pellicani",
      "etapa": 0,
      "libro": "La génesis del capitalismo y los orígenes de la modernidad",
      "anio": 1988,
      "temas": [
        "progreso",
        "dios"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "La sociedad se libera del control religioso; con la autonomía del mercado y de la ciudad nace la modernidad occidental."
    },
    {
      "id": "pellicani_autocontradiccion_de_la_ilustracion",
      "nombre": "autocontradicción de la Ilustración",
      "autor": "pellicani",
      "etapa": 0,
      "libro": "Pellicani leído por Picó, Modernidad y postmodernidad",
      "anio": 1988,
      "temas": [
        "razon",
        "occidente",
        "dios"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Al someter todo a la crítica racional, la Ilustración disuelve también lo «sagrado»: los principios intocables que la democracia necesita para sostenerse."
    },
    {
      "id": "tocqueville_igualdad_de_condiciones",
      "nombre": "igualdad de condiciones",
      "autor": "tocqueville",
      "etapa": 0,
      "libro": "La democracia en América",
      "anio": 1835,
      "temas": [
        "progreso",
        "sociedad"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Hecho del que dependen todos los demás en Estados Unidos: pierden peso los privilegios de nacimiento. Según Bury, para Tocqueville es la meta hacia la que avanza la humanidad."
    },
    {
      "id": "tocqueville_progreso_providencial",
      "nombre": "progreso providencial",
      "autor": "tocqueville",
      "etapa": 0,
      "libro": "La democracia en América",
      "anio": 1835,
      "temas": [
        "progreso",
        "dios"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "El avance de la igualdad es un «hecho providencial»: universal, permanente y fuera del poder humano. Bury ve ahí un fatalismo: la historia se mueve como un reloj y nadie puede detenerla."
    },
    {
      "id": "tocqueville_tirania_de_la_mayoria",
      "nombre": "tiranía de la mayoría",
      "autor": "tocqueville",
      "etapa": 0,
      "libro": "La democracia en América",
      "anio": 1835,
      "temas": [
        "libertad",
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "La igualdad no trae por sí sola la libertad: puede convivir con la opresión de la mayoría y la centralización del poder. La tarea política es proteger la libertad dentro de la igualdad."
    },
    {
      "id": "leroux_progreso_hacia_la_igualdad",
      "nombre": "progreso hacia la igualdad",
      "autor": "leroux",
      "etapa": 0,
      "libro": "De la humanidad",
      "anio": 1840,
      "temas": [
        "progreso",
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "El progreso se mide por el acercamiento a la igualdad: las castas y las clases se van disolviendo. «Hoy, hombre es sinónimo de igual»."
    },
    {
      "id": "leroux_palanca_del_progreso",
      "nombre": "el progreso como palanca",
      "autor": "leroux",
      "etapa": 0,
      "libro": "De la humanidad",
      "anio": 1840,
      "temas": [
        "progreso",
        "hombre"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Para llegar a la ciudad futura, el hombre es la fuerza, la idea de progreso es la palanca y la solidaridad humana es el punto de apoyo."
    },
    {
      "id": "leroux_solidaridad_humana",
      "nombre": "solidaridad humana",
      "autor": "leroux",
      "etapa": 0,
      "libro": "De la humanidad",
      "anio": 1840,
      "temas": [
        "progreso",
        "unidad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Lazo místico, no solo moral, entre todas las generaciones: no somos únicamente hijos de las pasadas, somos ellas mismas que han vuelto a nacer."
    },
    {
      "id": "leroux_palingenesia",
      "nombre": "palingenesia",
      "autor": "leroux",
      "etapa": 0,
      "libro": "De la humanidad",
      "anio": 1840,
      "temas": [
        "progreso",
        "vida"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "Renacimiento de las generaciones pasadas en las presentes. Resuelve una injusticia del progreso: quienes se sacrifican por el futuro volverán a nacer para disfrutarlo."
    },
    {
      "id": "proudhon_justicia_como_igualdad",
      "nombre": "justicia como igualdad",
      "autor": "proudhon",
      "etapa": 0,
      "libro": "¿Qué es la propiedad?",
      "anio": 1840,
      "temas": [
        "progreso",
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Fin del progreso: establecer la justicia, entendida como igualdad. Su choque con la libertad se reduciría poco a poco, al disminuir las diferencias entre las capacidades humanas."
    },
    {
      "id": "proudhon_anarquia",
      "nombre": "anarquía",
      "autor": "proudhon",
      "etapa": 0,
      "libro": "¿Qué es la propiedad?",
      "anio": 1840,
      "temas": [
        "progreso",
        "libertad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "No es desorden: es un futuro en el que el gobierno sobra porque cada persona actúa bien sin autoridad externa. Se llega por un proceso largo y lento, no por un cambio inmediato de organización."
    },
    {
      "id": "proudhon_progreso_contra_lo_absoluto",
      "nombre": "progreso contra lo Absoluto",
      "autor": "proudhon",
      "etapa": 0,
      "libro": "Filosofía del progreso",
      "anio": 1851,
      "temas": [
        "progreso",
        "razon"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "«Afirmo el progreso resueltamente, irrevocablemente y en todas partes, y niego lo Absoluto». Todo es movimiento y revisión; no hay un estado final definitivo."
    },
    {
      "id": "proudhon_ferrocarril_de_la_libertad",
      "nombre": "ferrocarril de la libertad",
      "autor": "proudhon",
      "etapa": 0,
      "libro": "Filosofía del progreso",
      "anio": 1851,
      "temas": [
        "progreso",
        "libertad",
        "individuo"
      ],
      "importancia": 4,
      "dominio": 1,
      "definicion": "Así llama Proudhon a la idea de progreso. La libertad y la energía de los individuos son condición del avance de la civilización, no un obstáculo."
    },
    {
      "id": "renan_dominio_de_la_razon",
      "nombre": "dominio creciente de la razón",
      "autor": "renan",
      "etapa": 1,
      "libro": "El porvenir de la ciencia",
      "anio": 1848,
      "temas": [
        "progreso",
        "razon"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "La historia tiene una meta: la humanidad avanza, con oscilaciones, hacia un estado más perfecto en el que la razón domina al instinto y al capricho. Con la Revolución francesa toma por primera vez las riendas."
    },
    {
      "id": "renan_fe_en_la_razon",
      "nombre": "fe en la razón",
      "autor": "renan",
      "etapa": 1,
      "libro": "El porvenir de la ciencia",
      "anio": 1848,
      "temas": [
        "progreso",
        "razon",
        "dios"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Hay que elegir entre dos fes: la autoridad externa de la Iglesia o la razón. Renan elige la razón y confía en que ciencia, filosofía y arte realizarán una civilización ideal de iguales."
    },
    {
      "id": "renan_estado_maquina_del_progreso",
      "nombre": "Estado, máquina del progreso",
      "autor": "renan",
      "etapa": 1,
      "libro": "El porvenir de la ciencia",
      "anio": 1848,
      "temas": [
        "progreso",
        "sociedad",
        "libertad"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "El Estado es la máquina del progreso. Los socialistas plantean bien el problema, pero su solución es mala porque limita la libertad individual, que ya es una conquista."
    },
    {
      "id": "renan_grandes_hombres",
      "nombre": "grandes hombres como fin",
      "autor": "renan",
      "etapa": 2,
      "libro": "Diálogos filosóficos",
      "anio": 1871,
      "temas": [
        "progreso",
        "hombre"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "El fin de la humanidad es producir grandes hombres. La gran obra se cumplirá por la ciencia, no por la democracia."
    },
    {
      "id": "renan_desigualdad_necesaria",
      "nombre": "desigualdad necesaria",
      "autor": "renan",
      "etapa": 2,
      "libro": "El porvenir de la ciencia (prefacio)",
      "anio": 1890,
      "temas": [
        "progreso",
        "sociedad"
      ],
      "importancia": 3,
      "dominio": 1,
      "definicion": "Renan abandona su optimismo igualitario: la desigualdad está escrita en la naturaleza, es consecuencia de la libertad y condición del progreso. Siempre habrá una minoría superior."
    },
    {
      "id": "renan_meta_incierta",
      "nombre": "meta incierta",
      "autor": "renan",
      "etapa": 2,
      "libro": "El porvenir de la ciencia (prefacio)",
      "anio": 1890,
      "temas": [
        "progreso"
      ],
      "importancia": 2,
      "dominio": 1,
      "definicion": "La ciencia puede mejorar la condición humana, pero el destino último es incierto. Solo consuela saber que «se llega necesariamente a alguna parte»."
    }
  ],
  "enlaces": [
    {
      "origen": "comte_ley_de_los_tres_estadios",
      "destino": "lyotard_metarrelatos",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "La ley de los tres estadios es un metarrelato de progreso por la ciencia: justo lo que la posmodernidad deja de creer."
    },
    {
      "origen": "marx_materialismo_historico",
      "destino": "lyotard_metarrelatos",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "La emancipación del proletariado es uno de los grandes relatos que Lyotard declara agotados."
    },
    {
      "origen": "spencer_evolucion",
      "destino": "lyotard_metarrelatos",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "La evolución como progreso universal es otro metarrelato moderno."
    },
    {
      "origen": "comte_ley_de_los_tres_estadios",
      "destino": "marx_materialismo_historico",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Ambos ven leyes en la historia, pero para Comte el motor son las ideas y para Marx la producción material."
    },
    {
      "origen": "comte_ley_de_los_tres_estadios",
      "destino": "weber_desencantamiento_del_mundo",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Los dos describen la retirada de lo religioso. Comte lo celebra como madurez; Weber lo vive como pérdida de sentido."
    },
    {
      "origen": "comte_dinamica_social",
      "destino": "spencer_evolucion",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Leyes del progreso social en el siglo XIX positivista."
    },
    {
      "origen": "spencer_evolucion",
      "destino": "bergson_evolucion_creadora",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Bergson critica el evolucionismo mecanicista de Spencer: la evolución es creación imprevisible, no una ley."
    },
    {
      "origen": "spencer_diferenciacion",
      "destino": "durkheim_division_del_trabajo_social",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La especialización creciente como rasgo de la sociedad moderna, en los dos."
    },
    {
      "origen": "spencer_integracion",
      "destino": "durkheim_solidaridad_organica",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Spencer cree que la interdependencia y el contrato bastan; Durkheim exige una base moral («no todo es contractual en el contrato»)."
    },
    {
      "origen": "nietzsche_eterno_retorno",
      "destino": "spencer_evolucion",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Tiempo circular frente a una historia lineal que avanza hacia algo mejor."
    },
    {
      "origen": "nietzsche_eterno_retorno",
      "destino": "bergson_duracion",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Repetición de lo mismo frente a una duración irreversible y siempre nueva."
    },
    {
      "origen": "nietzsche_ultimo_hombre",
      "destino": "mill_estado_estacionario",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Mill ve en el estado estacionario una oportunidad moral; Nietzsche teme al hombre satisfecho y sin metas."
    },
    {
      "origen": "nietzsche_ultimo_hombre",
      "destino": "gehlen_posthistoria",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Una época sin grandes metas: el último hombre y la posthistoria."
    },
    {
      "origen": "freud_renuncia_pulsional",
      "destino": "spencer_evolucion",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "El progreso de la civilización no trae más felicidad: trae más renuncia y culpa."
    },
    {
      "origen": "freud_malestar_en_la_cultura",
      "destino": "comte_orden_y_progreso",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "El optimismo positivista del progreso contra el precio psíquico de la civilización."
    },
    {
      "origen": "weber_racionalizacion",
      "destino": "comte_espiritu_positivo",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El triunfo del cálculo y del método: Comte lo celebra y Weber lo diagnostica."
    },
    {
      "origen": "weber_racionalizacion",
      "destino": "habermas_proyecto_inacabado_de_la_modernidad",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Habermas parte de la teoría weberiana de la racionalización para defender la modernidad."
    },
    {
      "origen": "habermas_proyecto_inacabado_de_la_modernidad",
      "destino": "lyotard_metarrelatos",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Completar la modernidad frente a declarar el fin de sus grandes relatos."
    },
    {
      "origen": "habermas_proyecto_inacabado_de_la_modernidad",
      "destino": "lyotard_condicion_posmoderna",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "El debate modernidad–posmodernidad de finales de los setenta."
    },
    {
      "origen": "bell_sociedad_postindustrial",
      "destino": "lyotard_condicion_posmoderna",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Lyotard parte del diagnóstico de Bell: en la sociedad postindustrial el saber se vuelve información y mercancía."
    },
    {
      "origen": "bell_sociedad_postindustrial",
      "destino": "comte_fisica_social",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "El saber teórico y los técnicos guían a la sociedad, como en el ideal de Comte."
    },
    {
      "origen": "gehlen_cristalizacion",
      "destino": "spencer_evolucion",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Frente al progreso ilimitado, la cultura se estanca en combinaciones de lo ya dado."
    },
    {
      "origen": "gehlen_posthistoria",
      "destino": "lyotard_metarrelatos",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El agotamiento de las metas históricas en dos versiones, conservadora y posmoderna."
    },
    {
      "origen": "baudrillard_hiperrealidad",
      "destino": "lyotard_condicion_posmoderna",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Diagnósticos posmodernos: caída de los relatos y sustitución de lo real por signos."
    },
    {
      "origen": "pellicani_secularizacion",
      "destino": "weber_desencantamiento_del_mundo",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La secularización como rasgo de la modernidad occidental; Pellicani dialoga con Weber."
    },
    {
      "origen": "pellicani_secularizacion",
      "destino": "weber_ascetismo_intramundano",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Pellicani discute a Weber: el capitalismo nace de la autonomía del mercado y de la ciudad secular, no del ascetismo calvinista."
    },
    {
      "origen": "pellicani_secularizacion",
      "destino": "comte_estado_teologico",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Salida del orden religioso hacia una sociedad secular."
    },
    {
      "origen": "marx_fuerzas_productivas",
      "destino": "marx_relaciones_de_produccion",
      "tipo": "choque indirecto",
      "fuerza": 3,
      "explicacion": "Su contradicción es el motor del cambio de modo de producción."
    },
    {
      "origen": "marx_lucha_de_clases",
      "destino": "spencer_sociedad_industrial",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Para Spencer la sociedad industrial es pacífica y voluntaria; para Marx está hecha de explotación y conflicto."
    },
    {
      "origen": "heidegger_historicidad",
      "destino": "comte_dinamica_social",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "La historia como modo de ser de la existencia frente a la historia como ley del progreso."
    },
    {
      "origen": "mill_principio_del_dano",
      "destino": "comte_religion_de_la_humanidad",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Mill critica al segundo Comte: su religión de la Humanidad es un «despotismo espiritual»."
    },
    {
      "origen": "mill_individualidad",
      "destino": "comte_altruismo",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "El libre desarrollo del individuo frente al «vivir para otros» y la Humanidad como única realidad."
    },
    {
      "origen": "mill_principio_del_dano",
      "destino": "bradley_mi_posicion_y_sus_deberes",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Bradley rechaza el individuo soberano: el yo se constituye en la comunidad."
    },
    {
      "origen": "mill_individualidad",
      "destino": "nietzsche_superhombre",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Contra la mediocridad conformista, ambos defienden al individuo excepcional, aunque Nietzsche desprecia el liberalismo."
    },
    {
      "origen": "mill_tirania_de_la_mayoria",
      "destino": "heidegger_das_man",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La presión de lo que «se» hace y la tiranía de la opinión absorben al individuo."
    },
    {
      "origen": "mill_tirania_de_la_mayoria",
      "destino": "nietzsche_moral_de_rebano",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Dos críticas a la uniformidad impuesta por la mayoría."
    },
    {
      "origen": "mill_despotismo_de_la_costumbre",
      "destino": "gehlen_instituciones",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Para Mill la costumbre ahoga; para Gehlen las instituciones y hábitos son necesarios para el hombre."
    },
    {
      "origen": "nietzsche_superhombre",
      "destino": "comte_altruismo",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "La afirmación del individuo creador frente a la moral de vivir para otros."
    },
    {
      "origen": "nietzsche_superhombre",
      "destino": "heidegger_pastor_del_ser",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Heidegger ve en el superhombre la culminación de la metafísica de la voluntad: el hombre como amo, no como pastor."
    },
    {
      "origen": "nietzsche_voluntad_de_poder",
      "destino": "bergson_elan_vital",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Vitalismos: la vida como fuerza creadora por encima de la razón calculadora."
    },
    {
      "origen": "nietzsche_espiritu_libre",
      "destino": "mill_libertad_de_pensamiento_y_discusion",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Pensar sin la tutela de la tradición."
    },
    {
      "origen": "marx_enajenacion",
      "destino": "durkheim_anomia",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Dos diagnósticos del malestar moderno: explotación estructural (Marx) frente a falta de normas (Durkheim)."
    },
    {
      "origen": "marx_enajenacion",
      "destino": "freud_malestar_en_la_cultura",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "La civilización moderna produce sujetos escindidos e infelices (luego unidos en el freudomarxismo)."
    },
    {
      "origen": "freud_superyo",
      "destino": "durkheim_hecho_social",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El superyó es la sociedad interiorizada, como la coerción exterior del hecho social."
    },
    {
      "origen": "freud_inconsciente",
      "destino": "comte_espiritu_positivo",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "La razón consciente pierde su soberanía: el optimismo racionalista se tambalea."
    },
    {
      "origen": "freud_ello",
      "destino": "freud_superyo",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "El yo media entre las exigencias pulsionales del ello y la conciencia moral del superyó."
    },
    {
      "origen": "durkheim_homo_duplex",
      "destino": "freud_ello",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El hombre partido entre apetitos individuales y exigencias sociales, como el ello frente al superyó."
    },
    {
      "origen": "durkheim_culto_al_individuo",
      "destino": "comte_altruismo",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Comte disuelve al individuo en la Humanidad; Durkheim sacraliza a la persona."
    },
    {
      "origen": "durkheim_culto_al_individuo",
      "destino": "mill_individualidad",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "El individuo como valor central de la modernidad liberal."
    },
    {
      "origen": "durkheim_anomia",
      "destino": "gehlen_descarga",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Sin instituciones que descarguen y regulen, el individuo queda sobrecargado y sin límites: la anomia."
    },
    {
      "origen": "weber_beruf",
      "destino": "bell_hedonismo",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Bell parte de Weber: la ética de la vocación se disuelve en el hedonismo del consumo."
    },
    {
      "origen": "weber_ascetismo_intramundano",
      "destino": "bell_contradicciones_culturales_del_capitalismo",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "El capitalismo pierde el fundamento ascético que lo creó."
    },
    {
      "origen": "wittgenstein_sujeto_metafisico",
      "destino": "heidegger_ser_en_el_mundo",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "El sujeto como límite fuera del mundo frente al Dasein que ya está siempre en el mundo."
    },
    {
      "origen": "wittgenstein_lenguaje_privado",
      "destino": "wittgenstein_solipsismo",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "El segundo Wittgenstein desmonta el solipsismo del Tractatus: no hay lenguaje privado."
    },
    {
      "origen": "wittgenstein_lenguaje_privado",
      "destino": "lyotard_nudos_de_comunicacion",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "El individuo no es un interior aislado sino un lugar de prácticas lingüísticas públicas."
    },
    {
      "origen": "heidegger_propiedad_impropiedad",
      "destino": "nietzsche_ultimo_hombre",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "La existencia impropia y conformista se parece al último hombre."
    },
    {
      "origen": "baudrillard_masas",
      "destino": "durkheim_conciencia_colectiva",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Durkheim busca lo que une a la sociedad; las masas de Baudrillard absorben todo sin cohesión ni sentido."
    },
    {
      "origen": "baudrillard_mayorias_silenciosas",
      "destino": "mill_tirania_de_la_mayoria",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Para Mill la mayoría oprime; para Baudrillard la mayoría ni siquiera habla."
    },
    {
      "origen": "lyotard_nudos_de_comunicacion",
      "destino": "habermas_accion_comunicativa",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "El individuo como punto de paso de mensajes frente al sujeto que busca entenderse."
    },
    {
      "origen": "bradley_mi_posicion_y_sus_deberes",
      "destino": "durkheim_solidaridad_organica",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El individuo realizado en su función dentro del todo social."
    },
    {
      "origen": "bradley_mi_posicion_y_sus_deberes",
      "destino": "spencer_sociedad_industrial",
      "tipo": "choque directo",
      "fuerza": 1,
      "explicacion": "Idealismo comunitario frente al individualismo contractual."
    },
    {
      "origen": "gehlen_descarga",
      "destino": "bell_hedonismo",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "La cultura de la autorrealización erosiona las instituciones que descargaban al individuo."
    },
    {
      "origen": "nietzsche_muerte_de_dios",
      "destino": "weber_desencantamiento_del_mundo",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Pérdida del sentido unificador religioso; Weber reconoce la influencia de Nietzsche."
    },
    {
      "origen": "nietzsche_muerte_de_dios",
      "destino": "comte_religion_de_la_humanidad",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Sustituir a Dios por la Humanidad conserva la sombra de Dios: moral cristiana sin Dios."
    },
    {
      "origen": "nietzsche_nihilismo",
      "destino": "heidegger_olvido_del_ser",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Heidegger lee el nihilismo como consumación de la metafísica que olvidó el ser."
    },
    {
      "origen": "nietzsche_socratismo",
      "destino": "comte_espiritu_positivo",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "El optimismo de la razón científica es decadencia para Nietzsche y madurez para Comte."
    },
    {
      "origen": "nietzsche_mala_conciencia",
      "destino": "freud_sentimiento_de_culpa",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La agresión que no se descarga se vuelve contra uno mismo: origen de la culpa en ambos."
    },
    {
      "origen": "nietzsche_resentimiento",
      "destino": "marx_lucha_de_clases",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Desde Nietzsche, la rebelión igualitaria se lee como resentimiento de los débiles."
    },
    {
      "origen": "nietzsche_ideal_ascetico",
      "destino": "weber_ascetismo_intramundano",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El ascetismo como forma moral que domina la vida; Weber lo encuentra en el origen del capitalismo."
    },
    {
      "origen": "nietzsche_moral_de_esclavos",
      "destino": "nietzsche_moral_de_senores",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Inversión de valores: lo noble pasa a ser «malvado»."
    },
    {
      "origen": "marx_fetichismo_de_la_mercancia",
      "destino": "baudrillard_simulacro",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Baudrillard radicaliza el fetichismo: ya no se fetichiza la mercancía sino el signo."
    },
    {
      "origen": "marx_plusvalia",
      "destino": "baudrillard_simulacion",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Para Baudrillard el valor-trabajo de Marx queda desplazado por el valor-signo."
    },
    {
      "origen": "marx_ideologia",
      "destino": "habermas_razon_instrumental",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La crítica de la ideología continúa en la crítica de la razón técnica como legitimación de la dominación."
    },
    {
      "origen": "marx_ideologia",
      "destino": "nietzsche_perspectivismo",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Las ideas como expresión de intereses o de fuerzas, no como verdad neutral."
    },
    {
      "origen": "freud_malestar_en_la_cultura",
      "destino": "bell_contradicciones_culturales_del_capitalismo",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Freud ve la cultura como renuncia; Bell ve una cultura moderna que ya no pide renuncia."
    },
    {
      "origen": "weber_jaula_de_hierro",
      "destino": "habermas_colonizacion_del_mundo_de_la_vida",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Habermas reformula la jaula de hierro: no es la razón en sí, sino el sistema el que coloniza la vida."
    },
    {
      "origen": "weber_jaula_de_hierro",
      "destino": "spencer_sociedad_industrial",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Spencer ve en la sociedad industrial libertad creciente; Weber, una burocratización que encierra."
    },
    {
      "origen": "habermas_razon_instrumental",
      "destino": "weber_racionalidad_con_arreglo_a_fines",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La razón instrumental es la racionalidad con arreglo a fines elevada a forma dominante."
    },
    {
      "origen": "lyotard_performatividad",
      "destino": "weber_racionalidad_con_arreglo_a_fines",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La performatividad es la racionalidad con arreglo a fines aplicada al saber."
    },
    {
      "origen": "lyotard_performatividad",
      "destino": "habermas_razon_instrumental",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Ambos ven al saber reducido a eficiencia; Habermas lo critica con la razón comunicativa."
    },
    {
      "origen": "bell_disyuncion_de_esferas",
      "destino": "weber_esferas_de_valor",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Bell retoma la diferenciación weberiana de esferas con lógicas incompatibles."
    },
    {
      "origen": "heidegger_ontoteologia",
      "destino": "comte_estado_teologico",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Dios como causa explicativa: Comte lo supera con la ciencia; Heidegger lo critica como olvido del ser."
    },
    {
      "origen": "heidegger_olvido_del_ser",
      "destino": "habermas_proyecto_inacabado_de_la_modernidad",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Habermas acusa a Heidegger de huir de la razón moderna con la «superación de la metafísica»."
    },
    {
      "origen": "wittgenstein_pseudoproblemas",
      "destino": "comte_espiritu_metafisico",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La metafísica como discurso sin sentido o etapa a superar."
    },
    {
      "origen": "wittgenstein_hechizo_del_lenguaje",
      "destino": "nietzsche_perspectivismo",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Nuestras categorías filosóficas son trampas del lenguaje."
    },
    {
      "origen": "bergson_mecanica_y_mistica",
      "destino": "heidegger_pastor_del_ser",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "La técnica moderna necesita algo que la técnica no da: un suplemento de alma o un pensar del ser."
    },
    {
      "origen": "comte_anarquia_intelectual",
      "destino": "durkheim_anomia",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Crisis moderna por falta de creencias y normas comunes."
    },
    {
      "origen": "gehlen_posthistoria",
      "destino": "baudrillard_hiperrealidad",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Una cultura que recombina y simula sin producir novedad real."
    },
    {
      "origen": "habermas_razon_comunicativa",
      "destino": "lyotard_paralogia",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Habermas busca el consenso racional; Lyotard defiende el disenso y desconfía del consenso."
    },
    {
      "origen": "habermas_consenso",
      "destino": "lyotard_disenso",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "El consenso como fin de la discusión frente al consenso como un mero estado de ella."
    },
    {
      "origen": "habermas_razon_comunicativa",
      "destino": "wittgenstein_juegos_de_lenguaje",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Habermas se apoya en la pragmática del lenguaje del segundo Wittgenstein."
    },
    {
      "origen": "lyotard_heterogeneidad",
      "destino": "wittgenstein_juegos_de_lenguaje",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Lyotard toma de Wittgenstein la idea de juegos de lenguaje con reglas propias e inconmensurables."
    },
    {
      "origen": "lyotard_saber_narrativo",
      "destino": "lyotard_legitimacion",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El saber narrativo se legitima a sí mismo; el científico necesita metarrelatos."
    },
    {
      "origen": "wittgenstein_figura_logica",
      "destino": "wittgenstein_juegos_de_lenguaje",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "El segundo Wittgenstein refuta al primero: el significado está en el uso, no en la figuración."
    },
    {
      "origen": "wittgenstein_parecidos_de_familia",
      "destino": "bradley_monismo",
      "tipo": "choque directo",
      "fuerza": 1,
      "explicacion": "No hay esencia ni todo único detrás de los conceptos."
    },
    {
      "origen": "wittgenstein_lo_mistico",
      "destino": "bergson_intuicion",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Lo decisivo no se capta con conceptos: se muestra o se intuye."
    },
    {
      "origen": "wittgenstein_decir_mostrar",
      "destino": "comte_leyes_invariables",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Ambos limitan el discurso con sentido a los hechos, pero Wittgenstein deja un ámbito inefable que importa más."
    },
    {
      "origen": "bergson_intuicion",
      "destino": "bergson_inteligencia",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "La inteligencia divide y fabrica; solo la intuición capta la vida."
    },
    {
      "origen": "bergson_homo_faber",
      "destino": "gehlen_ser_carente",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El hombre definido por la técnica y la fabricación."
    },
    {
      "origen": "bergson_inteligencia",
      "destino": "weber_racionalidad_con_arreglo_a_fines",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "La razón como instrumento de fabricación y control."
    },
    {
      "origen": "nietzsche_apolineo",
      "destino": "nietzsche_dionisiaco",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Los dos impulsos del arte griego: forma y medida frente a embriaguez y exceso."
    },
    {
      "origen": "nietzsche_voluntad_de_verdad",
      "destino": "comte_espiritu_positivo",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Nietzsche sospecha de la fe en la ciencia que Comte eleva a culminación."
    },
    {
      "origen": "nietzsche_perspectivismo",
      "destino": "lyotard_heterogeneidad",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "No hay una perspectiva o metalenguaje que unifique todos los saberes."
    },
    {
      "origen": "freud_principio_de_realidad",
      "destino": "weber_racionalidad_con_arreglo_a_fines",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Posponer la satisfacción calculando medios."
    },
    {
      "origen": "durkheim_hecho_social",
      "destino": "comte_fisica_social",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Durkheim continúa el proyecto positivista de una ciencia de la sociedad."
    },
    {
      "origen": "durkheim_hecho_social",
      "destino": "weber_accion_social",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Hechos sociales exteriores y coercitivos frente al sentido subjetivo de la acción."
    },
    {
      "origen": "durkheim_representaciones_colectivas",
      "destino": "marx_conciencia",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Las ideas como producto social: de la sociedad entera (Durkheim) o de las relaciones de producción (Marx)."
    },
    {
      "origen": "marx_praxis",
      "destino": "bradley_apariencia_y_realidad",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Transformar el mundo frente a contemplar la totalidad."
    },
    {
      "origen": "mill_principio_de_utilidad",
      "destino": "bradley_autorrealizacion",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Bradley critica el hedonismo utilitarista: el placer no forma un yo ni un todo."
    },
    {
      "origen": "mill_placeres_superiores",
      "destino": "nietzsche_moral_de_rebano",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Nietzsche ridiculiza el utilitarismo inglés como moral de rebaño que busca comodidad."
    },
    {
      "origen": "spencer_lo_incognoscible",
      "destino": "bradley_el_absoluto",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Spencer declara la realidad última incognoscible; Bradley la piensa como Absoluto."
    },
    {
      "origen": "heidegger_aletheia",
      "destino": "wittgenstein_figura_logica",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Verdad como desocultamiento frente a verdad como figura que coincide con el hecho."
    },
    {
      "origen": "heidegger_comprender",
      "destino": "wittgenstein_formas_de_vida",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "El sentido descansa en un trasfondo práctico previo a la teoría."
    },
    {
      "origen": "freud_eros",
      "destino": "freud_tanatos",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "El dualismo pulsional: pulsión de vida frente a pulsión de muerte."
    },
    {
      "origen": "freud_tanatos",
      "destino": "bergson_elan_vital",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Frente a una vida que solo crea, Freud postula una pulsión de muerte en la vida misma."
    },
    {
      "origen": "freud_tanatos",
      "destino": "heidegger_ser_para_la_muerte",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "La muerte como pulsión biológica frente a la muerte como posibilidad existencial."
    },
    {
      "origen": "freud_eros",
      "destino": "nietzsche_dionisiaco",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "La fuerza que une y rompe los límites individuales."
    },
    {
      "origen": "nietzsche_amor_fati",
      "destino": "nietzsche_eterno_retorno",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Amar el destino es poder querer el eterno retorno."
    },
    {
      "origen": "bergson_duracion",
      "destino": "heidegger_temporalidad",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Tiempo vivido frente a tiempo medido: la temporalidad es constitutiva de la existencia."
    },
    {
      "origen": "spencer_adaptacion",
      "destino": "bergson_elan_vital",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Adaptación mecánica al medio frente a impulso creador."
    },
    {
      "origen": "spencer_supervivencia_del_mas_apto",
      "destino": "nietzsche_superhombre",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Nietzsche desprecia el darwinismo inglés: la adaptación premia al mediocre, no al superior."
    },
    {
      "origen": "gehlen_ser_carente",
      "destino": "spencer_adaptacion",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "El hombre no está adaptado a ningún medio: por eso necesita cultura."
    },
    {
      "origen": "gehlen_apertura_al_mundo",
      "destino": "heidegger_dasein",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Antropología alemana: el hombre como ser abierto al mundo, no encerrado en un medio."
    },
    {
      "origen": "gehlen_ser_carente",
      "destino": "freud_renuncia_pulsional",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "La cultura como respuesta a una constitución pulsional que no basta para vivir."
    },
    {
      "origen": "heidegger_caida",
      "destino": "heidegger_das_man",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La caída es la absorción del Dasein en el «uno»."
    },
    {
      "origen": "wittgenstein_formas_de_vida",
      "destino": "gehlen_instituciones",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Prácticas e instituciones compartidas como suelo que no se justifica más allá."
    },
    {
      "origen": "bergson_acto_libre",
      "destino": "freud_determinismo_psiquico",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Bergson defiende la libertad vivida; Freud sostiene que todo acto psíquico tiene causas."
    },
    {
      "origen": "bergson_sociedad_abierta",
      "destino": "bergson_sociedad_cerrada",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Presión social e instinto de grupo frente al amor a toda la humanidad."
    },
    {
      "origen": "bergson_sociedad_abierta",
      "destino": "pellicani_secularizacion",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Sociedad cerrada y sociedad abierta: la dicotomía reaparece en Pellicani."
    },
    {
      "origen": "comte_libertad_de_examen",
      "destino": "mill_libertad_de_pensamiento_y_discusion",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Para Comte la libertad de examen es disolvente; para Mill es condición de la verdad."
    },
    {
      "origen": "marx_abolicion_de_la_propiedad_privada",
      "destino": "mill_laissez_faire",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Supresión de la propiedad privada frente a la no intervención del Estado."
    },
    {
      "origen": "marx_abolicion_de_la_propiedad_privada",
      "destino": "spencer_sociedad_industrial",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Comunismo frente a individualismo contractual."
    },
    {
      "origen": "heidegger_resolucion",
      "destino": "nietzsche_amor_fati",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Asumir la propia existencia y su destino."
    },
    {
      "origen": "heidegger_estado_de_yecto",
      "destino": "heidegger_proyecto",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "El Dasein es proyecto arrojado: posibilidades desde una situación que no eligió."
    },
    {
      "origen": "weber_politeismo_de_valores",
      "destino": "nietzsche_muerte_de_dios",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Sin un Dios único, los valores entran en conflicto irresoluble."
    },
    {
      "origen": "weber_politeismo_de_valores",
      "destino": "habermas_consenso",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Weber cree que los valores últimos no se deciden racionalmente; Habermas apuesta por el consenso argumentado."
    },
    {
      "origen": "habermas_emancipacion",
      "destino": "lyotard_metarrelatos",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "La emancipación es justo uno de los relatos de legitimación que Lyotard abandona."
    },
    {
      "origen": "habermas_emancipacion",
      "destino": "marx_praxis",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Interés emancipatorio heredado de la tradición marxista."
    },
    {
      "origen": "bradley_autorrealizacion",
      "destino": "nietzsche_superhombre",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Realizarse integrándose al todo frente a realizarse superándolo."
    },
    {
      "origen": "nietzsche_mas_alla_del_bien_y_del_mal",
      "destino": "bradley_organismo_moral",
      "tipo": "choque directo",
      "fuerza": 1,
      "explicacion": "Crear valores propios frente a realizar los deberes de la comunidad."
    },
    {
      "origen": "freud_ilusion",
      "destino": "marx_ideologia",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La religión como consuelo ilusorio que nace de una necesidad (desamparo o miseria social)."
    },
    {
      "origen": "freud_ilusion",
      "destino": "bergson_religion_dinamica",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Para Freud la religión es ilusión infantil; para Bergson, la religión dinámica es contacto con la vida creadora."
    },
    {
      "origen": "freud_sentimiento_oceanico",
      "destino": "bergson_misticismo",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "La experiencia de unión con el todo: residuo infantil para Freud, cima espiritual para Bergson."
    },
    {
      "origen": "bergson_religion_estatica",
      "destino": "durkheim_sagrado_profano",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La religión como función protectora y cohesiva del grupo."
    },
    {
      "origen": "bergson_obligacion_moral",
      "destino": "durkheim_hecho_social",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Bergson discute a Durkheim: la moral no se reduce a presión social, existe una moral abierta."
    },
    {
      "origen": "bergson_funcion_fabuladora",
      "destino": "freud_ilusion",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "La religión como ficción con función vital o psíquica."
    },
    {
      "origen": "durkheim_sagrado_profano",
      "destino": "comte_religion_de_la_humanidad",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La religión como cemento social: Durkheim hereda de Comte la idea de que la sociedad necesita algo sagrado."
    },
    {
      "origen": "durkheim_efervescencia_colectiva",
      "destino": "comte_gran_ser",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Al adorar a Dios, la sociedad se adora a sí misma, y Comte propone adorar directamente a la Humanidad."
    },
    {
      "origen": "nietzsche_el_loco",
      "destino": "nietzsche_muerte_de_dios",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "El loco es quien anuncia la muerte de Dios."
    },
    {
      "origen": "nietzsche_sacerdote_ascetico",
      "destino": "weber_predestinacion",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "La religión como organización de la culpa y la disciplina de vida."
    },
    {
      "origen": "weber_predestinacion",
      "destino": "weber_beruf",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La angustia por la salvación impulsa el trabajo metódico como signo de elección."
    },
    {
      "origen": "wittgenstein_lo_mistico",
      "destino": "heidegger_lo_sagrado",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Lo decisivo no se dice ni se demuestra."
    },
    {
      "origen": "heidegger_ontoteologia",
      "destino": "bradley_el_absoluto",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Pensar la realidad como un todo supremo es para Heidegger otra figura de la metafísica."
    },
    {
      "origen": "spencer_lo_incognoscible",
      "destino": "comte_estado_positivo",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Renunciar a conocer las causas últimas."
    },
    {
      "origen": "comte_estado_teologico",
      "destino": "freud_ilusion",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "La religión como etapa infantil a superar por la ciencia."
    },
    {
      "origen": "comte_altruismo",
      "destino": "comte_egoismo",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Los instintos benévolos deben dominar a los egoístas."
    },
    {
      "origen": "marx_trabajo",
      "destino": "gehlen_ser_carente",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "El hombre se produce a sí mismo transformando la naturaleza."
    },
    {
      "origen": "marx_ser_social",
      "destino": "durkheim_homo_duplex",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La dimensión social constituye al ser humano."
    },
    {
      "origen": "freud_homo_homini_lupus",
      "destino": "comte_altruismo",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "La agresividad innata frente a la confianza en los instintos benévolos."
    },
    {
      "origen": "freud_aparato_psiquico",
      "destino": "durkheim_homo_duplex",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "El ser humano dividido por dentro."
    },
    {
      "origen": "heidegger_ek_sistencia",
      "destino": "comte_humanidad",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Heidegger critica todo humanismo que pone al hombre en el centro."
    },
    {
      "origen": "heidegger_pastor_del_ser",
      "destino": "gehlen_apertura_al_mundo",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "El hombre abierto al ser frente al hombre abierto al mundo por carencia biológica."
    },
    {
      "origen": "weber_especialistas_sin_espiritu",
      "destino": "nietzsche_ultimo_hombre",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "El tipo humano mediocre de la modernidad; Weber cita a Nietzsche."
    },
    {
      "origen": "mill_jueces_competentes",
      "destino": "nietzsche_moral_de_senores",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Una jerarquía de valores, pero Mill la funda en la experiencia del placer y Nietzsche en la nobleza."
    },
    {
      "origen": "durkheim_solidaridad_mecanica",
      "destino": "durkheim_solidaridad_organica",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "De la cohesión por semejanza a la cohesión por interdependencia."
    },
    {
      "origen": "spencer_organicismo_social",
      "destino": "comte_estatica_social",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La sociedad como organismo con partes solidarias."
    },
    {
      "origen": "spencer_sociedad_militar",
      "destino": "spencer_sociedad_industrial",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Cooperación obligatoria frente a cooperación voluntaria."
    },
    {
      "origen": "spencer_organicismo_social",
      "destino": "bradley_organismo_moral",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Organismo biológico frente a organismo moral: Bradley pide una base ética."
    },
    {
      "origen": "weber_burocracia",
      "destino": "marx_base_superestructura",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Weber ve la burocracia como destino de toda sociedad moderna, también la socialista."
    },
    {
      "origen": "weber_dominacion",
      "destino": "marx_lucha_de_clases",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "El poder se explica por la legitimidad, no solo por la propiedad."
    },
    {
      "origen": "habermas_sistema",
      "destino": "habermas_mundo_de_la_vida",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Dinero y poder frente a la comunicación: el sistema coloniza el mundo de la vida."
    },
    {
      "origen": "habermas_esfera_publica",
      "destino": "baudrillard_fin_de_lo_social",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "El espacio de deliberación frente a masas que ya no deliberan."
    },
    {
      "origen": "lyotard_lazo_social",
      "destino": "durkheim_solidaridad",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "El vínculo social como juegos de lenguaje heterogéneos, no como consenso moral."
    },
    {
      "origen": "bell_tres_esferas",
      "destino": "habermas_sistema",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "La sociedad diferenciada en esferas con lógicas propias."
    },
    {
      "origen": "gehlen_instituciones",
      "destino": "durkheim_conciencia_colectiva",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Normas compartidas que estabilizan la conducta."
    },
    {
      "origen": "baudrillard_implosion",
      "destino": "durkheim_solidaridad",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Lo social se disuelve en vez de cohesionarse."
    },
    {
      "origen": "nietzsche_moral_de_rebano",
      "destino": "comte_sociocracia",
      "tipo": "choque directo",
      "fuerza": 1,
      "explicacion": "La organización igualitaria y gregaria que Nietzsche desprecia."
    },
    {
      "origen": "freud_sublimacion",
      "destino": "freud_renuncia_pulsional",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La cultura transforma la energía pulsional renunciada en arte, ciencia y trabajo."
    },
    {
      "origen": "freud_superyo_cultural",
      "destino": "durkheim_conciencia_colectiva",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Exigencias morales de una sociedad interiorizadas por sus miembros."
    },
    {
      "origen": "comte_poder_espiritual",
      "destino": "marx_ideologia",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "La autoridad que organiza las creencias: Comte la quiere; Marx la denuncia."
    },
    {
      "origen": "heidegger_ser_con",
      "destino": "habermas_mundo_de_la_vida",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "El mundo siempre es compartido."
    },
    {
      "origen": "marx_mercancia",
      "destino": "baudrillard_simulacro",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Del objeto con valor de uso y de cambio al signo sin referente."
    },
    {
      "origen": "comte_consenso",
      "destino": "habermas_consenso",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El consenso como base de la sociedad: positivista (creencias comunes) o comunicativo (argumentos)."
    },
    {
      "origen": "comte_sistematizacion",
      "destino": "lyotard_heterogeneidad",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Unificar todo el saber frente a la imposibilidad de un metalenguaje común."
    },
    {
      "origen": "marx_totalidad",
      "destino": "lyotard_heterogeneidad",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Pensar la sociedad como totalidad frente a la fragmentación posmoderna."
    },
    {
      "origen": "nietzsche_uno_primordial",
      "destino": "bradley_el_absoluto",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Un fondo único de la realidad más allá de la individuación."
    },
    {
      "origen": "nietzsche_principio_de_individuacion",
      "destino": "nietzsche_uno_primordial",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Lo apolíneo separa en individuos; lo dionisiaco devuelve al Uno."
    },
    {
      "origen": "bergson_multiplicidad_cualitativa",
      "destino": "bradley_monismo",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Una unidad viva y fluida frente a una unidad absoluta y lógica."
    },
    {
      "origen": "heidegger_cura",
      "destino": "heidegger_extasis_temporales",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La temporalidad es el sentido de la cura."
    },
    {
      "origen": "heidegger_sentido_del_ser",
      "destino": "heidegger_diferencia_ontologica",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Preguntar por el ser exige no confundirlo con un ente."
    },
    {
      "origen": "spencer_integracion",
      "destino": "durkheim_solidaridad",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La cohesión de las partes diferenciadas."
    },
    {
      "origen": "weber_esferas_de_valor",
      "destino": "habermas_consenso",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "La separación de esferas plantea si una sola razón puede unir ciencia, moral y arte."
    },
    {
      "origen": "bell_disyuncion_de_esferas",
      "destino": "durkheim_solidaridad_organica",
      "tipo": "choque directo",
      "fuerza": 1,
      "explicacion": "La diferenciación moderna ya no produce unidad sino choque."
    },
    {
      "origen": "baudrillard_implosion",
      "destino": "marx_totalidad",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "La totalidad social ya no se articula: implota."
    },
    {
      "origen": "nietzsche_sabiduria_del_sileno",
      "destino": "nietzsche_socratismo",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Aceptar el horror de existir y justificarlo con arte frente a creer que la razón lo corrige todo."
    },
    {
      "origen": "nietzsche_sabiduria_del_sileno",
      "destino": "freud_fuentes_del_sufrimiento",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Los dos parten de que el sufrimiento es parte de la existencia y no un accidente corregible."
    },
    {
      "origen": "nietzsche_culpa_como_deuda",
      "destino": "freud_sentimiento_de_culpa",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "En ambos la culpa tiene un origen no moral: agresión o crueldad vuelta hacia adentro."
    },
    {
      "origen": "nietzsche_culpa_como_deuda",
      "destino": "nietzsche_sacerdote_ascetico",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El sacerdote convierte la deuda en pecado: «tú eres el culpable de tu dolor»."
    },
    {
      "origen": "freud_neurosis",
      "destino": "nietzsche_socratismo",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Dos diagnósticos de Occidente enfermo por negar lo instintivo."
    },
    {
      "origen": "freud_neurosis",
      "destino": "freud_complejo_de_edipo",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "El Edipo no resuelto es la causa principal de la neurosis."
    },
    {
      "origen": "freud_represion",
      "destino": "freud_inconsciente",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Lo reprimido es el modelo de lo inconsciente."
    },
    {
      "origen": "freud_complejo_de_edipo",
      "destino": "freud_superyo",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "El superyó es el heredero del complejo de Edipo."
    },
    {
      "origen": "freud_principio_de_placer",
      "destino": "mill_principio_de_mayor_felicidad",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Para Mill la felicidad es un fin alcanzable y moral; para Freud es un programa irrealizable."
    },
    {
      "origen": "freud_principio_de_placer",
      "destino": "freud_renuncia_pulsional",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "El individuo quiere satisfacción; la cultura exige renuncia."
    },
    {
      "origen": "freud_fuentes_del_sufrimiento",
      "destino": "freud_malestar_en_la_cultura",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La tercera fuente, los vínculos sociales, abre el problema del malestar."
    },
    {
      "origen": "freud_hipocresia_cultural",
      "destino": "comte_altruismo",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Comte confía en que el sentimiento social progrese; Freud ve mucha obediencia por conveniencia."
    },
    {
      "origen": "freud_hipocresia_cultural",
      "destino": "comte_orden_y_progreso",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "La guerra de 1914 muestra lo frágil que era el progreso moral de Europa."
    },
    {
      "origen": "freud_actitud_ante_la_muerte",
      "destino": "heidegger_ser_para_la_muerte",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Los dos ven que huimos de la propia muerte. Freud lo explica por el inconsciente; Heidegger, como estructura de la existencia."
    },
    {
      "origen": "weber_reificacion",
      "destino": "marx_fetichismo_de_la_mercancia",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Relaciones entre personas que se presentan como cosas o mecanismos impersonales."
    },
    {
      "origen": "weber_reificacion",
      "destino": "habermas_razon_instrumental",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Cosificar es lo que pasa cuando la razón se reduce a cálculo y control."
    },
    {
      "origen": "weber_reificacion",
      "destino": "heidegger_util_a_la_mano",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Personas tratadas como objetos administrables o como útiles."
    },
    {
      "origen": "bergson_mecanicismo_y_finalismo",
      "destino": "spencer_evolucion",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Bergson acusa a Spencer de recomponer la evolución con trozos ya evolucionados."
    },
    {
      "origen": "bergson_mecanicismo_y_finalismo",
      "destino": "comte_leyes_invariables",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "«Ver para prever» frente a la novedad imprevisible de la vida."
    },
    {
      "origen": "wittgenstein_significado_como_uso",
      "destino": "wittgenstein_figura_logica",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Segundo Wittgenstein contra el primero: usar frente a representar."
    },
    {
      "origen": "wittgenstein_significado_como_uso",
      "destino": "wittgenstein_juegos_de_lenguaje",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "El uso solo existe dentro de un juego de lenguaje."
    },
    {
      "origen": "heidegger_angustia",
      "destino": "heidegger_das_man",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "La angustia saca al Dasein de la tranquilidad del «uno»."
    },
    {
      "origen": "heidegger_angustia",
      "destino": "freud_neurosis",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "En Freud la angustia es síntoma; en Heidegger revela la existencia y «es algo bueno»."
    },
    {
      "origen": "heidegger_util_a_la_mano",
      "destino": "mill_principio_de_utilidad",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Medir todo por su utilidad es, para Heidegger, tratar como útil lo que es en sí."
    },
    {
      "origen": "pellicani_autocontradiccion_de_la_ilustracion",
      "destino": "habermas_proyecto_inacabado_de_la_modernidad",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "La crítica racional destruye sus propias bases frente a completar la Ilustración con más razón comunicativa."
    },
    {
      "origen": "pellicani_autocontradiccion_de_la_ilustracion",
      "destino": "nietzsche_muerte_de_dios",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Qué queda cuando nada es intocable."
    },
    {
      "origen": "tocqueville_igualdad_de_condiciones",
      "destino": "proudhon_justicia_como_igualdad",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Bury considera probable que La democracia en América influyera en Proudhon: en los dos, la historia va hacia la igualdad."
    },
    {
      "origen": "tocqueville_igualdad_de_condiciones",
      "destino": "leroux_progreso_hacia_la_igualdad",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La igualdad como dirección del progreso: Tocqueville la presenta como un hecho; Leroux, como un ideal."
    },
    {
      "origen": "tocqueville_igualdad_de_condiciones",
      "destino": "comte_orden_y_progreso",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Bury opone esta teoría a la de Comte: el progreso como igualdad frente a un orden social jerárquico."
    },
    {
      "origen": "tocqueville_progreso_providencial",
      "destino": "comte_ley_de_los_tres_estadios",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Los dos ven un curso histórico necesario, pero uno lo atribuye a la Providencia y el otro a una ley positiva del espíritu."
    },
    {
      "origen": "tocqueville_progreso_providencial",
      "destino": "proudhon_ferrocarril_de_la_libertad",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Un movimiento que nadie puede desviar frente a un progreso que depende de la libertad y la energía de los individuos."
    },
    {
      "origen": "tocqueville_progreso_providencial",
      "destino": "lyotard_metarrelatos",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "La marcha inevitable hacia la igualdad es el tipo de gran relato en el que la posmodernidad deja de creer."
    },
    {
      "origen": "tocqueville_tirania_de_la_mayoria",
      "destino": "mill_tirania_de_la_mayoria",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "Mill retoma la expresión de Tocqueville y la extiende a la presión de la opinión sobre la vida privada."
    },
    {
      "origen": "tocqueville_igualdad_de_condiciones",
      "destino": "tocqueville_tirania_de_la_mayoria",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "La misma igualdad que marca la dirección de la historia puede poner en peligro la libertad."
    },
    {
      "origen": "leroux_palanca_del_progreso",
      "destino": "leroux_solidaridad_humana",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La solidaridad es el punto de apoyo que necesita la palanca del progreso."
    },
    {
      "origen": "leroux_palingenesia",
      "destino": "leroux_solidaridad_humana",
      "tipo": "afinidad",
      "fuerza": 3,
      "explicacion": "La solidaridad es mística porque las generaciones pasadas renacen en nosotros."
    },
    {
      "origen": "leroux_solidaridad_humana",
      "destino": "comte_humanidad",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Los dos unen a las generaciones pasadas, presentes y futuras en una sola Humanidad. Leroux añade que renacen."
    },
    {
      "origen": "leroux_palingenesia",
      "destino": "nietzsche_eterno_retorno",
      "tipo": "choque indirecto",
      "fuerza": 1,
      "explicacion": "Renacer para alcanzar una meta mejor frente a repetir la misma vida sin meta alguna."
    },
    {
      "origen": "leroux_progreso_hacia_la_igualdad",
      "destino": "marx_lucha_de_clases",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Los dos esperan el fin de las clases: Leroux por una disolución gradual, Marx por la lucha y la revolución."
    },
    {
      "origen": "leroux_progreso_hacia_la_igualdad",
      "destino": "renan_desigualdad_necesaria",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "Para Leroux, acercarse a la igualdad es la medida del progreso; para el último Renan, el progreso exige la desigualdad."
    },
    {
      "origen": "proudhon_progreso_contra_lo_absoluto",
      "destino": "comte_estado_positivo",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Un progreso sin estado final frente a una historia que culmina en el estadio positivo."
    },
    {
      "origen": "proudhon_progreso_contra_lo_absoluto",
      "destino": "renan_dominio_de_la_razon",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Proudhon niega todo término definitivo; el joven Renan cree que la historia tiene una meta de perfección."
    },
    {
      "origen": "proudhon_ferrocarril_de_la_libertad",
      "destino": "mill_individualidad",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "La energía y la iniciativa de los individuos son condición del progreso, en los dos."
    },
    {
      "origen": "proudhon_anarquia",
      "destino": "marx_comunismo",
      "tipo": "choque indirecto",
      "fuerza": 2,
      "explicacion": "Comparten la meta de una sociedad sin Estado. Proudhon llega por un cambio moral lento; Marx, por la revolución del proletariado."
    },
    {
      "origen": "proudhon_justicia_como_igualdad",
      "destino": "renan_desigualdad_necesaria",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "Proudhon espera que las diferencias de capacidad se reduzcan; Renan las cree naturales y necesarias para progresar."
    },
    {
      "origen": "renan_fe_en_la_razon",
      "destino": "nietzsche_socratismo",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "La confianza en que la razón y la ciencia perfeccionan la vida es el optimismo que Nietzsche critica."
    },
    {
      "origen": "renan_fe_en_la_razon",
      "destino": "comte_espiritu_positivo",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "Los dos confían el futuro a la ciencia, aunque Renan critica a Comte por reducir la vida humana a fórmulas científicas."
    },
    {
      "origen": "renan_dominio_de_la_razon",
      "destino": "renan_meta_incierta",
      "tipo": "choque indirecto",
      "fuerza": 3,
      "explicacion": "De 1848 a 1890: pasa de una historia con meta clara a solo saber que se llega a alguna parte."
    },
    {
      "origen": "renan_fe_en_la_razon",
      "destino": "renan_desigualdad_necesaria",
      "tipo": "choque directo",
      "fuerza": 3,
      "explicacion": "En 1848 esperaba una civilización de iguales; en 1890 niega que los hombres puedan llegar a serlo."
    },
    {
      "origen": "renan_estado_maquina_del_progreso",
      "destino": "proudhon_anarquia",
      "tipo": "choque directo",
      "fuerza": 2,
      "explicacion": "El Estado como máquina del progreso frente a un progreso que vuelve innecesario al gobierno."
    },
    {
      "origen": "renan_grandes_hombres",
      "destino": "nietzsche_superhombre",
      "tipo": "afinidad",
      "fuerza": 2,
      "explicacion": "El sentido de la humanidad está en producir tipos superiores, no en la igualdad de la mayoría."
    },
    {
      "origen": "renan_desigualdad_necesaria",
      "destino": "nietzsche_moral_de_rebano",
      "tipo": "afinidad",
      "fuerza": 1,
      "explicacion": "Los dos desconfían del ideal de igualdad y defienden a una minoría superior."
    }
  ]
};
