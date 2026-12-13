# Ideas en el tiempo

Grafo 3D para estudiar la **relación de ideas** del curso de filosofía. Cada nodo es un concepto de un autor, el **color** indica el autor (cada etapa es un tono), el **eje X es el tiempo** y el **tamaño** marca lo que te falta estudiar.

## Abrir la app

```bash
./iniciar.sh            # abre index.html en tu navegador
```

O haz doble clic en `index.html`. No necesita internet ni instalar nada: la librería 3D está en `vendor/`.
`index.html` lleva **todo adentro** (estilos, librería, datos y app): para verlo en otra computadora basta con copiar ese archivo.
Se genera con `python3 construir.py`; si cambias `plantilla.html`, `style.css`, `app.js` o `data/datos.js`, vuelve a correrlo. Si `data/datos.js` está junto a `index.html`, se usa ese.
Si tu navegador bloquea archivos locales, usa `./iniciar.sh --servidor` (levanta `python3 -m http.server` en http://localhost:8000).

## Cómo se usa

| Quiero… | Cómo |
|---|---|
| Moverme en el tiempo | Barra inferior, flechas ← → (5 años) o ▶ para recorrer toda la línea |
| Ver solo una época | Selector «± 10 / 25 / 50 años»: lo lejano del año actual se atenúa |
| Ver un concepto | Clic en el nodo: autor, etapa, libro, año, definición y sus relaciones explicadas |
| Ver un tema | Clic en un chip de tema (o en el nodo gris): se resaltan solo sus conceptos |
| Buscar | Tecla `/` o la caja de búsqueda (por concepto, autor o libro) |
| Ajustar prioridad | En el panel del concepto, o en Tablas → Conceptos: importancia y dominio |
| Cambiar acomodo | «Tiempo» (X = año, temas en un anillo alrededor del eje) o «Por temas» (fuerzas) |
| Ocultar autores o tipos de enlace | Panel de filtros a la izquierda |

### Estudiar por partes (pestaña Filtros)

1. Pica uno o varios **temas**: solo quedan las ideas de esos temas.
2. En «Estudiar autor por autor», pulsa **Empezar**: aparece un autor a la vez, en orden cronológico. Avanza con ‹ › (o `Shift` + ← →).
3. «Ver anteriores» deja atenuados a los autores que ya pasaste, para ir viendo cómo se conectan.
4. **Marcar estudiado** guarda tu avance por tema (los puntos de colores y la barra muestran cuántos autores llevas). Lo guarda el navegador.

### Análisis de red (pestaña Análisis)

Se calcula sobre lo que está visible (si filtras «Progreso», analiza solo Progreso). Los enlaces a temas no cuentan, solo las relaciones entre conceptos.

| Métrica | Qué significa | Para qué sirve |
|---|---|---|
| **Intermediación** | Cuántas veces el concepto queda en medio del camino más corto entre otros dos | Encontrar los puentes donde chocan o se conectan ideas de distintos autores |
| **Grado** | Número de relaciones directas | Ver dónde se concentran los choques y afinidades |
| **Excentricidad** (menor) | La distancia máxima a cualquier otro concepto de la red principal | Los conceptos del centro: desde ahí llegas a todo en pocos pasos |

«Solo choques» calcula todo usando únicamente choques directos e indirectos. Puedes hacer que el **tamaño del nodo** siga la métrica y **resaltar el top 10** con sus vecinos. Al abrir un concepto, el panel muestra sus tres valores y su lugar en cada ranking.

**Tamaño del nodo = importancia × (6 − dominio).** Importancia y dominio van de 1 a 5. Un concepto muy importante que no dominas (5 × 5 = 25) es enorme; uno que ya dominas se encoge. Las etiquetas aparecen solas en los nodos de tamaño 20 o más (`L` las muestra todas).

**Enlaces:** grosor = fuerza (1–3) · sólido = choque directo · punteado = choque indirecto · dorado = afinidad/influencia · línea tenue = pertenece a un tema.

## Editar los datos

Tienes dos caminos:

1. **Desde la app (pestaña Tablas).** Edita celdas, agrega o borra filas. Los cambios se guardan solos en tu navegador. Para que sean permanentes (o para pasarlos a otra computadora), usa **Exportar datos.js** y reemplaza `data/datos.js` con el archivo descargado. **Restaurar archivo** descarta los cambios del navegador y vuelve a leer `data/datos.js`.
2. **A mano, en `data/datos.js`.** Es el único archivo de datos. Es JSON dentro de `window.DATOS = { … };`.

### Agregar un concepto

```js
{ "id": "nietzsche_amor_fati", "nombre": "amor fati", "autor": "nietzsche", "etapa": 0,
  "libro": "La gaya ciencia", "anio": 1882, "temas": ["vida"],
  "importancia": 3, "dominio": 1, "definicion": "Amor al destino…" }
```

- `id`: único, sin espacios. Se usa en los enlaces.
- `autor`: el `id` de un autor de la lista `autores`.
- `etapa`: `0` si el autor no tiene etapas; si no, el número de la etapa (`1`, `2`…), definida en `etapas`.
- `temas`: ids de `temas` (`progreso`, `individuo`, `occidente`, `razon`, `vida`, `libertad`, `dios`, `hombre`, `sociedad`, `unidad`). El enlace con cada tema se dibuja solo.

### Agregar un enlace

```js
{ "origen": "habermas_razon_comunicativa", "destino": "lyotard_paralogia",
  "tipo": "choque directo", "fuerza": 3, "explicacion": "Consenso frente a disenso." }
```

`tipo`: `"choque directo"`, `"choque indirecto"`, `"afinidad"` o `"tema"`. `fuerza`: 1 a 3.

### Autores y etapas

```js
"autores": [ { "id": "freud", "nombre": "Freud", "color": "#e53935" } ]
"etapas":  [ { "autor": "freud", "n": 1, "nombre": "Freud 1", "obras": "Conferencias…" },
             { "autor": "freud", "n": 2, "nombre": "Freud 2", "obras": "El yo y el ello…" } ]
```

La etapa 1 toma el tono más claro del color del autor y la última el más fuerte.

## Contenido inicial

Los 273 conceptos y sus temas salen de tu lista de estudio por tema y autor, más 15 que se vieron en clase y faltaban. Otros 17 vienen del capítulo XVII de *La idea del progreso* de John Bury (Tocqueville, Leroux, Proudhon y Renan). Si un término aparece en varios temas (por ejemplo «élan vital» en Progreso, Vida y Unidad), es un solo nodo unido a todos ellos. La importancia sale de cuánto aparece cada idea en las clases y lecturas: 5 imprescindible, 4 clave, 3 conocer, 2 si sobra tiempo, 1 casi no aparece en el material. Dominio inicial: 1. Las definiciones, años, libros y los 246 enlaces entre autores son una primera versión: **revísalos contra tus apuntes**.

## Archivos

```
index.html        la app completa en un archivo (generado, no se edita)
plantilla.html    estructura de la página
construir.py      junta todo en index.html
style.css         estilos (claro / oscuro)
app.js            grafo 3D, filtros, línea de tiempo y tablas
data/datos.js     ← tus datos
vendor/           3d-force-graph + three.js empaquetados (funciona sin internet)
iniciar.sh        abre la app
```

Diseño: misma paleta minimalista que la página de estudio de Sistemas Operativos (un solo acento, el color fuerte reservado para los autores). Estilo del grafo inspirado en Gephi: color por categoría (autor), tamaño por una métrica (prioridad de estudio), enlaces semitransparentes y halo suave en modo oscuro.
