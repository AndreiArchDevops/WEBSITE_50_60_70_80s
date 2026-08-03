# Concepto Web Interactivo: Cultura 1950s-1980s

## Objetivo Creativo

Diseñar un sitio web inmersivo, navegable por décadas, que combine estética visual, moda, música e hitos mundiales de 1950 a 1989. La experiencia debe sentirse como una cápsula temporal interactiva: cada década tendrá una identidad cromática, tipográfica y sonora propia, manteniendo una estructura común para facilitar la comparación.

## Dirección Visual General

- **1950s:** optimismo de posguerra, diners, rock and roll temprano, electrodomésticos cromados, autos con aletas, jukeboxes y publicidad ilustrada.
- **1960s:** pop art, psicodelia, Swinging London, contracultura, patrones ópticos, colores saturados y composición experimental.
- **1970s:** tonos tierra, textura de papel, pana, denim, vinilos, luces de disco, tipografía redondeada y espíritu de club.
- **1980s:** neón, synthwave, MTV, arcade, VHS, computación personal, moda maximalista y contraste alto sobre fondos oscuros.

---

## 1. Paleta de Colores

### 1950s: Pastel Diner

Inspiración: cafeterías americanas, letreros cromados, helados, turquesa de electrodomésticos, rosa chicle y vinilo rojo.

| Uso | Color | HEX |
|---|---:|---:|
| Fondo principal | Mint Soda | `#B8E6D9` |
| Fondo alterno | Cream Counter | `#FFF3D6` |
| Primario | Diner Turquoise | `#3BB7B0` |
| Secundario | Bubblegum Pink | `#F5A6C8` |
| Acento fuerte | Cherry Red | `#D94141` |
| Detalle metálico | Chrome Gray | `#C7CCD1` |
| Texto principal | Ink Navy | `#1F2A44` |

**Aplicación recomendada:** fondos crema o menta, botones turquesa, detalles rojos para llamadas a la acción, bordes tipo cromo y patrones de checkerboard blanco/negro en pequeñas dosis.

### 1960s: Psicodelia y Pop Art

Inspiración: carteles psicodélicos, serigrafía pop, moda mod, portadas de rock y color blocking.

| Uso | Color | HEX |
|---|---:|---:|
| Fondo principal | Poster Yellow | `#FFD23F` |
| Fondo alterno | Acid Lime | `#B6E61D` |
| Primario | Groovy Purple | `#7B2CBF` |
| Secundario | Pop Magenta | `#F72585` |
| Acento | Tangerine Flash | `#FF6B35` |
| Contraste frío | Electric Blue | `#00A6FB` |
| Texto oscuro | Deep Plum | `#241332` |

**Aplicación recomendada:** secciones con ondas, círculos concéntricos, overlays de semitono, botones de alto contraste y animaciones suaves de color para simular cartel psicodélico sin dañar la legibilidad.

### 1970s: Tierra, Vinilo y Disco

Inspiración: marrones, mostaza, naranja quemado, verde oliva, madera, cuero, textiles y brillo dorado de pista de baile.

| Uso | Color | HEX |
|---|---:|---:|
| Fondo principal | Warm Avocado | `#6B7D3A` |
| Fondo alterno | Harvest Gold | `#D6A23A` |
| Primario | Burnt Orange | `#C65A2E` |
| Secundario | Walnut Brown | `#5A3825` |
| Acento claro | Vinyl Cream | `#F2E3C6` |
| Acento disco | Mirror Gold | `#E0B44C` |
| Texto oscuro | Espresso | `#2A1C14` |

**Aplicación recomendada:** fondos con grano sutil, tarjetas de vinilo, divisores curvos, gradientes cálidos discretos y destellos dorados para momentos disco.

### 1980s: Neón y Synthwave

Inspiración: arcade, VHS, grid futurista, luz negra, sintetizadores, Miami Vice, MTV y ciencia ficción popular.

| Uso | Color | HEX |
|---|---:|---:|
| Fondo principal | Midnight Violet | `#160D2E` |
| Fondo alterno | Arcade Navy | `#081A33` |
| Primario | Neon Cyan | `#00F5FF` |
| Secundario | Hot Pink | `#FF2E88` |
| Acento | Laser Purple | `#8A2BE2` |
| Acento cálido | Sunset Orange | `#FF7A18` |
| Texto claro | VHS Lavender | `#E8D7FF` |

**Aplicación recomendada:** fondo oscuro, rejillas en perspectiva, bordes luminosos, texto grande en mayúsculas, microinteracciones con glow y transición tipo scanline.

---

## 2. Tipografía

Todas las fuentes propuestas están disponibles en Google Fonts y son aptas para integración web mediante `@import` o `<link>`.

### Sistema Tipográfico Base

- **Texto de lectura:** `Inter`, `Source Sans 3` o `Roboto Condensed`.
- **Números, etiquetas y UI retro-tecnológica:** `IBM Plex Mono` o `Space Mono`.
- **Titulares por década:** usar una fuente display distinta para reforzar identidad visual.

### Recomendaciones por Década

| Década | Fuente Display | Fuente de Apoyo | Uso recomendado |
|---|---|---|---|
| 1950s | `Pacifico` | `Roboto Condensed` | Titulares con sabor diner, rótulos de menú, botones grandes. |
| 1950s alternativa | `Lobster` | `Source Sans 3` | Títulos de jukebox, posters, nombres de artistas. |
| 1960s | `Bungee Shade` | `Bungee` | Pop art, titulares modulares, elementos tipo cartel. |
| 1960s alternativa | `Fascinate Inline` | `DM Sans` | Composición psicodélica y gráfica editorial. |
| 1970s | `Monoton` | `Nunito Sans` | Disco, luces, clubes, módulos musicales. |
| 1970s alternativa | `Righteous` | `Work Sans` | Estética setentera redondeada, menos teatral que Monoton. |
| 1980s | `Tilt Neon` | `Space Mono` | Neón, arcade, synthwave, interfaces retrofuturistas. |
| 1980s alternativa | `Orbitron` | `IBM Plex Mono` | Tecnología, videojuegos, computadoras y ciencia ficción. |

### Jerarquía Recomendada

- **H1 de cada década:** fuente display, 56-96 px en escritorio, 40-56 px en móvil.
- **H2 de subsecciones:** display secundaria o sans condensada, 28-40 px.
- **Cuerpo:** sans legible, 16-20 px, alto de línea 1.5.
- **Etiquetas interactivas:** mono o condensada, 12-14 px, mayúsculas, tracking moderado.

### Ejemplo de Importación

```css
@import url("https://fonts.googleapis.com/css2?family=Pacifico&family=Bungee+Shade&family=Monoton&family=Tilt+Neon&family=Roboto+Condensed:wght@400;700&family=Space+Mono:wght@400;700&display=swap");
```

---

## 3. Estructura de Contenido

## Navegación Principal

- **Intro interactiva:** línea temporal horizontal de 1950 a 1989 con selector de década.
- **Modo década:** cada década cambia paleta, tipografía, textura de fondo y animación.
- **Capas de exploración:** moda, música, historia e imágenes.
- **Extras interactivos:** reproductor simulado de jukebox/vinilo/cassette, tarjetas giratorias, timeline arrastrable y galería filtrable.

---

## 1950s

### Concepto Visual

Ambiente de diner nocturno, luces de neón suaves, piso checkerboard, menú ilustrado, rock and roll temprano y cultura juvenil emergente.

### Íconos de la Moda

- **Christian Dior y el New Look:** silueta reloj de arena, faldas amplias, cintura marcada y elegancia de posguerra.
- **Marilyn Monroe:** glamour hollywoodense, vestidos entallados, escotes halter y rubio platinado como imagen pop.
- **Audrey Hepburn:** elegancia limpia, pantalones capri, bailarinas y negro sofisticado.
- **James Dean:** camiseta blanca, jeans, chaqueta roja o de cuero, juventud rebelde.
- **Elvis Presley:** tupé, trajes llamativos, chaquetas, camisas abiertas y estética rockabilly.

### Tendencias e Íconos Musicales

- **Rock and roll:** Elvis Presley, Chuck Berry, Little Richard, Buddy Holly.
- **Doo-wop y vocal groups:** armonías callejeras, estética de jukebox y bailes juveniles.
- **Jazz y crooners:** Miles Davis, Frank Sinatra, Ella Fitzgerald, Nat King Cole.
- **Cultura de baile:** sock hops, twist temprano, salones escolares y radio como medio central.

### Acontecimientos e Hitos Históricos Mundiales

- **Guerra Fría:** tensión geopolítica entre Estados Unidos y la Unión Soviética.
- **Guerra de Corea:** conflicto clave de 1950 a 1953.
- **Movimiento por los derechos civiles en Estados Unidos:** boicot de autobuses de Montgomery en 1955 y avance de la lucha contra la segregación.
- **Carrera espacial:** lanzamiento del Sputnik 1 por la Unión Soviética en 1957.
- **Consumo de posguerra:** expansión suburbana, automóviles, electrodomésticos y televisión doméstica.

### Enlaces o Marcadores de Posición para Imágenes

- `[imagen-1950s-diner-jukebox]`: diner con jukebox, piso checkerboard y neón pastel.
- `[imagen-1950s-fashion-new-look]`: silueta New Look, falda amplia y cintura marcada.
- `[imagen-1950s-rock-roll]`: escenario con micrófono vintage, guitarra y público bailando.
- `[imagen-1950s-history-sputnik]`: composición visual con satélite Sputnik, TV antigua y titulares.

---

## 1960s

### Concepto Visual

Explosión de color, formas pop, patrones psicodélicos, juventud urbana, moda mod y transición hacia contracultura hippie.

### Íconos de la Moda

- **Mary Quant:** minifalda, vestidos mod, boutique culture y moda juvenil accesible.
- **Twiggy:** silueta andrógina, pestañas marcadas, minivestidos y estética Swinging London.
- **Jacqueline Kennedy:** trajes de falda, sombrero pillbox, guantes y elegancia política.
- **Pierre Cardin y André Courrèges:** Space Age, PVC, blanco, plata, botas altas y geometría futurista.
- **Jimi Hendrix y Janis Joplin:** chaquetas militares, flecos, terciopelo, estampados y joyería bohemia.

### Tendencias e Íconos Musicales

- **British Invasion:** The Beatles, The Rolling Stones, The Who.
- **Motown y soul:** The Supremes, Marvin Gaye, Stevie Wonder, Aretha Franklin.
- **Rock psicodélico:** Jimi Hendrix, Jefferson Airplane, The Doors.
- **Folk y protesta:** Bob Dylan, Joan Baez.
- **Festivales:** Woodstock en 1969 como símbolo contracultural.

### Acontecimientos e Hitos Históricos Mundiales

- **Construcción del Muro de Berlín:** 1961.
- **Crisis de los Misiles en Cuba:** 1962.
- **Movimiento por los derechos civiles:** Marcha sobre Washington en 1963 y Ley de Derechos Civiles de 1964 en Estados Unidos.
- **Guerra de Vietnam:** escalada militar, protestas estudiantiles y polarización social.
- **Llegada a la Luna:** Apolo 11 en 1969.
- **Mayo del 68:** protestas estudiantiles y obreras en Francia con resonancia global.

### Enlaces o Marcadores de Posición para Imágenes

- `[imagen-1960s-pop-art-pattern]`: patrones de puntos, colores primarios y bloques tipo serigrafía.
- `[imagen-1960s-mod-fashion]`: modelo con minivestido, botas go-go y fondo geométrico.
- `[imagen-1960s-psychedelic-concert]`: cartel de concierto psicodélico con tipografía deformada.
- `[imagen-1960s-history-moon]`: astronauta, superficie lunar y televisores retransmitiendo.

---

## 1970s

### Concepto Visual

Texturas cálidas, vinilo, madera, cuero, denim, salas con alfombra, luces de bola disco y transición entre hippie, glam, punk y disco.

### Íconos de la Moda

- **Diane von Furstenberg:** wrap dress, practicidad, elegancia y mujer profesional moderna.
- **Farrah Fawcett:** cabello voluminoso, denim, camisetas y glamour televisivo casual.
- **David Bowie:** glam rock, Ziggy Stardust, teatralidad, maquillaje y siluetas andróginas.
- **Bianca Jagger:** tailoring blanco, Studio 54, glamour nocturno y sastrería elegante.
- **Vivienne Westwood y Malcolm McLaren:** base punk, ropa intervenida, tartán, imperdibles y actitud DIY.

### Tendencias e Íconos Musicales

- **Disco:** Donna Summer, Bee Gees, ABBA, Chic.
- **Rock de estadio:** Led Zeppelin, Queen, Fleetwood Mac, Pink Floyd.
- **Funk y soul:** Stevie Wonder, Parliament-Funkadelic, Earth, Wind & Fire.
- **Punk:** Ramones, Sex Pistols, The Clash.
- **Singer-songwriters:** Elton John, Carole King, Joni Mitchell.

### Acontecimientos e Hitos Históricos Mundiales

- **Primer Día de la Tierra:** 1970, expansión del movimiento ambiental moderno.
- **Fin de la participación militar estadounidense en Vietnam:** 1973.
- **Crisis del petróleo:** embargo de la OPEP de 1973 y cambios en energía y economía.
- **Watergate:** escándalo político que culminó con la renuncia de Richard Nixon en 1974.
- **Revolución iraní:** 1979.
- **Tecnología y cultura:** popularización de cintas de cassette, videojuegos tempranos y blockbuster cinematográfico.

### Enlaces o Marcadores de Posición para Imágenes

- `[imagen-1970s-disco-ball]`: bola disco, luces doradas y pista de baile.
- `[imagen-1970s-fashion-bellbottoms]`: jeans acampanados, plataformas y tonos tierra.
- `[imagen-1970s-vinyl-room]`: sala con tocadiscos, vinilos y textura cálida.
- `[imagen-1970s-history-oil-crisis]`: gasolinera, automóviles y titulares de crisis energética.

---

## 1980s

### Concepto Visual

Interfaz nocturna de arcade, VHS, rejilla en perspectiva, neones cyan y magenta, tipografía tecnológica y movimiento inspirado en videoclips.

### Íconos de la Moda

- **Madonna:** encaje, guantes, crucifijos, capas, cabello voluminoso y actitud pop.
- **Prince:** trajes teatrales, púrpura, volantes, botas y ambigüedad glam.
- **Michael Jackson:** chaqueta militar, guante brillante, mocasines, calcetines blancos y siluetas escénicas.
- **Grace Jones:** geometría corporal, tailoring extremo, maquillaje gráfico y presencia editorial.
- **Vivienne Westwood y new wave/punk:** cuadros, cuero, botas, cabello teñido y estética rebelde.
- **Power dressing:** hombreras, trajes amplios, colores fuertes y estilo corporativo.

### Tendencias e Íconos Musicales

- **MTV y videoclip:** Madonna, Michael Jackson, Duran Duran, Cyndi Lauper.
- **Synthpop y new wave:** Depeche Mode, New Order, Eurythmics, The Human League.
- **Pop global:** Prince, Whitney Houston, George Michael.
- **Hip hop comercial temprano:** Run-D.M.C., Grandmaster Flash, Public Enemy.
- **Hard rock y metal:** Guns N' Roses, Bon Jovi, Metallica.
- **House y electrónica:** clubes de Chicago, sintetizadores, cajas de ritmo y cultura dance.

### Acontecimientos e Hitos Históricos Mundiales

- **CNN:** inicio de noticias 24 horas en 1980.
- **MTV:** debut en 1981 y transformación de música, moda y cultura visual.
- **Computación personal:** Apple Macintosh en 1984 y Microsoft Windows en 1985.
- **Crisis del SIDA:** impacto sanitario, social, cultural y político durante la década.
- **Chernóbil:** desastre nuclear en 1986.
- **Caída del Muro de Berlín:** 1989, cierre simbólico de la Guerra Fría.

### Enlaces o Marcadores de Posición para Imágenes

- `[imagen-1980s-arcade-grid]`: arcade con luces neón, máquinas y grid synthwave.
- `[imagen-1980s-mtv-fashion]`: collage de videoclip, hombreras, chaquetas y maquillaje fuerte.
- `[imagen-1980s-cassette-vhs]`: cassette, VHS, televisor CRT y textura scanline.
- `[imagen-1980s-history-berlin-wall]`: muro de Berlín, siluetas y colores de neón documental.

---

## Ideas de Interacción

- **Selector de década:** botón o dial central que cambia tema visual completo.
- **Timeline horizontal:** hitos como puntos desbloqueables con microanimaciones.
- **Tarjetas giratorias:** frente con imagen, reverso con contexto breve.
- **Reproductor musical simulado:** cambia de jukebox a vinilo, cassette o ecualizador según década.
- **Galería filtrable:** moda, música, historia y objetos cotidianos.
- **Transiciones por década:**
  - 1950s: wipe tipo cortina de diner.
  - 1960s: morph de ondas psicodélicas.
  - 1970s: fade cálido con grano y destellos.
  - 1980s: scanline, glitch suave y glow.

## Recomendaciones de Assets

- Usar imágenes con licencias abiertas desde Wikimedia Commons, Library of Congress, Europeana o archivos públicos.
- Mantener retratos de artistas y celebridades como enlaces externos o assets con licencia verificada.
- Para fondos atmosféricos no específicos, generar imágenes propias: diner 1950s, patrón psicodélico 1960s, sala vinilo 1970s y arcade synthwave 1980s.
- Evitar depender de marcas registradas como logos principales. Usarlas solo como referencia contextual si la licencia lo permite.

## Fuentes Consultadas

- Google Fonts: `Pacifico`, `Bungee`, `Monoton`, `Tilt Neon`, `Orbitron`, `Space Mono`.
- Google Design, artículo sobre `Tilt Neon`, `Tilt Prism` y `Tilt Warp`: https://design.google/library/neon-prism-tilt-variable-font
- Fashion History Timeline, 1960-1969: https://fashionhistory.fitnyc.edu/1960-1969/
- Fashion History Timeline, 1970-1979: https://fashionhistory.fitnyc.edu/1970-1979/
- Fashion History Timeline, 1980-1989: https://fashionhistory.fitnyc.edu/1980-1989/
- Vintage Fashion Guild, 1950 to 1960: https://vintagefashionguild.org/timeline/1950-to-1960/
- HISTORY, The 1950s: https://www.history.com/articles/1950s
- HISTORY, The 1960s: https://www.history.com/articles/1960s-history
- HISTORY, The 1970s: https://www.history.com/articles/1970s
- HISTORY, The 1980s: https://www.history.com/articles/1980s

