import type { FaqItem } from "./faq";

export type EsPage = {
  slug: string;
  /** Exact target keyword — also the visible H1. */
  h1: string;
  title: string;
  description: string;
  keywords: string[];
  badge: string;
  intro: string[];
  sections: { h2: string; paragraphs: string[]; steps?: string[] }[];
  faqs: FaqItem[];
};

export const ES_PAGES: EsPage[] = [
  {
    slug: "pantalla-negra-para-celular",
    h1: "Pantalla Negra para Celular",
    title:
      "Pantalla Negra para Celular – Fondo #000000 para Android y iPhone",
    description:
      "Pon tu celular en pantalla negra completa con un toque: fondo #000000 para Android y iPhone, ahorra batería AMOLED y úsalo para dormir. Gratis, sin app.",
    keywords: [
      "pantalla negra para celular",
      "pantalla negra para móvil",
      "fondo negro para celular",
      "pantalla negra android",
      "wallpaper negro iphone",
    ],
    badge: "Android · iPhone · sin app",
    intro: [
      "Esta página convierte tu celular en una pantalla negra completa directamente desde el navegador: no necesitas descargar ninguna aplicación ni cambiar ajustes. Toca el botón y el panel ocupará toda la pantalla, sin barras ni iconos.",
      "Además puedes descargar el fondo negro #000000 en las resoluciones exactas de los celulares más comunes, desde iPhone 16 Pro Max (1320 × 2868) hasta Android FHD+ (1080 × 2400) y QHD+ (1440 × 3120).",
    ],
    sections: [
      {
        h2: "Cómo activar la pantalla negra en tu celular",
        paragraphs: [],
        steps: [
          "Toca «Abrir pantalla completa» en el cuadro de arriba.",
          "El navegador mostrará el negro #000000 a pantalla completa; en iPhone Safari, si el modo nativo no está disponible, se activa una capa negra que cubre toda la ventana.",
          "Para salir, toca en cualquier punto de la pantalla o desliza para cerrar el navegador.",
        ],
      },
      {
        h2: "Para qué sirve un fondo negro en el móvil",
        paragraphs: [
          "En pantallas AMOLED y OLED —la mayoría de celulares de gama media y alta— cada píxel emite su propia luz. Con el negro total #000000 esos píxeles se apagan por completo, por lo que el consumo de pantalla cae casi a cero: útil para ahorrar batería con fondos oscuros y Always-On Display.",
          "También se usa para dormir (cero luz en la mesita), para detectar píxeles muertos o reflejos de luz en un cuarto oscuro, y como fondo minimalista que hace resaltar los iconos.",
        ],
      },
      {
        h2: "Cómo ponerlo como wallpaper en Android y iPhone",
        paragraphs: [
          "Descarga el PNG con el botón inferior del tamaño de tu equipo. En Android: mantén pulsada la imagen en Galería → «Establecer como fondo de pantalla». En iPhone: abre la imagen en Fotos → compartir → «Usar como fondo de pantalla» y desactiva el zoom de perspectiva para conservar el negro puro.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cómo pongo pantalla negra en mi celular?",
        answer:
          "Toca «Abrir pantalla completa» en esta página desde el navegador de tu celular. La pantalla se volverá negra al instante, sin instalar nada. Para volver, toca cualquier zona de la pantalla o pulsa Esc si usas teclado.",
      },
      {
        question: "¿Funciona en iPhone y en Android?",
        answer:
          "Sí. La herramienta funciona en Safari de iPhone y en Chrome, Edge o Firefox de Android. En iPhone Safari, si el modo de pantalla completa nativo no está disponible, se activa automáticamente una capa negra que cubre toda la ventana del navegador.",
      },
      {
        question: "¿La pantalla negra ahorra batería en el celular?",
        answer:
          "En celulares con pantalla AMOLED u OLED, sí: los píxeles negros se apagan y el consumo de pantalla es casi nulo. En pantallas LCD la luz de fondo sigue encendida aunque se muestre negro, así que allí el beneficio es solo visual, no de batería.",
      },
      {
        question: "¿Necesito descargar una aplicación?",
        answer:
          "No. Todo ocurre dentro del navegador: la pantalla negra se genera localmente en tu equipo y no requiere app, registro ni permisos especiales. La descarga de PNG es opcional, solo si quieres usar el negro como wallpaper permanente.",
      },
      {
        question: "¿El PNG queda exactamente del tamaño de mi pantalla?",
        answer:
          "Los botones de descarga incluyen las resoluciones nativas de los iPhone y Android más vendidos, como 1320 × 2868, 1170 × 2532, 1440 × 3120 y 1080 × 2400. Elige la de tu modelo para que el fondo negro llene la pantalla sin recortes ni zoom.",
      },
    ],
  },
  {
    slug: "pantalla-negra-para-dormir",
    h1: "Pantalla Negra para Dormir",
    title:
      "Pantalla Negra para Dormir – Cero Luz para Descansar Mejor",
    description:
      "Usa una pantalla negra #000000 para dormir: sin luz azul ni brillos en la oscuridad, ideal en AMOLED. Relájate, escucha música o medita con el display apagado de verdad.",
    keywords: [
      "pantalla negra para dormir",
      "pantalla negra para dormir bebé",
      "fondo negro para dormir",
      "pantalla oscura para dormir",
      "luz negra para dormir",
    ],
    badge: "Descanso · oscuridad total · sin luz azul",
    intro: [
      "Dormir con una pantalla encendida expone tus ojos a luz que el cerebro interpreta como señal de día. Una pantalla negra para dormir elimina por completo ese estímulo visual: el display muestra #000000 puro y, en paneles OLED, los píxeles quedan físicamente apagados.",
      "Es la solución más simple si quieres dejar el celular encendido junto a la cama —por ejemplo reproduciendo música, un podcast o una rutina de respiración— sin ningún resplandor.",
    ],
    sections: [
      {
        h2: "Por qué una pantalla negra ayuda a conciliar el sueño",
        paragraphs: [
          "La luz brillante, especialmente la azul de las pantallas, retrasa la producción de melatonina, la hormona que regula el sueño. Al mostrar negro auténtico, la pantalla no irradia luz hacia la habitación: no hay reflejos en el techo ni parpadeos que interrumpan la oscuridad que necesita tu cerebro.",
          "En paneles AMOLED y OLED el ahorro es también energético: los píxeles apagados casi no consumen, así que puedes dejar el equipo toda la noche sin que la batería sufra.",
        ],
      },
      {
        h2: "Cómo usarla por la noche",
        paragraphs: [],
        steps: [
          "Antes de acostarte, abre esta página y toca «Abrir pantalla completa».",
          "Sube el brillo al mínimo si tu teléfono permanece en una mesa: aunque el negro no emite luz en OLED, así eliminas cualquier brillo residual de LCD.",
          "Coloca el celular boca abajo o sobre una superficie oscura y reproduce tu audio o rutina de relajación con la pantalla en negro.",
          "Por la mañana, toca la pantalla o pulsa Esc para salir.",
        ],
      },
      {
        h2: "Mejor que el modo oscuro normal",
        paragraphs: [
          "El modo oscuro del sistema sigue mostrando textos y superficies grises iluminadas. Una pantalla negra total va un paso más allá: no deja ningún elemento visible, por lo que es más efectiva como ayuda para dormir, meditación o como luz de compañía para bebés y niños pequeños que necesitan oscuridad absoluta.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Una pantalla negra realmente ayuda a dormir?",
        answer:
          "Sí, porque elimina la luz que las pantallas emiten hacia la habitación, incluida la luz azul que frena la melatonina. Con negro #000000 no hay resplandor ni reflejos, y en OLED los píxeles están apagados: el efecto es equivalente a dejar el display físicamente oscuro.",
      },
      {
        question: "¿La pantalla negra emite luz azul?",
        answer:
          "No. El negro #000000 significa que ningún subpíquel rojo, verde o azul está activo, por lo que no hay emisión de luz azul. En pantallas LCD puede quedar un brillo mínimo de la retroiluminación; en OLED y AMOLED el apagado es total.",
      },
      {
        question: "¿Puedo dejarla toda la noche?",
        answer:
          "Sí. La página no ejecuta animaciones ni reproduce vídeo, y en un panel OLED el consumo es casi cero. Para mayor tranquilidad, conecta el cargador y activa el modo no molestar para que las notificaciones no enciendan la pantalla.",
      },
      {
        question: "¿Es mejor que el modo oscuro del teléfono?",
        answer:
          "Para dormir, sí: el modo oscuro mantiene textos e iconos grises visibles y emitiendo luz, mientras que la pantalla negra total no muestra ningún elemento. Puedes combinar ambos: modo oscuro en el sistema y esta pantalla negra durante la noche.",
      },
      {
        question: "¿Sirve para un bebé o un niño pequeño?",
        answer:
          "Sí, como refuerzo de oscuridad en la habitación: al no emitir luz, no interfiere con el ambiente de sueño. No sustituye las recomendaciones pediátricas sobre exposición a pantallas, pero es preferible a dejar un vídeo o una luz nocturna encendida.",
      },
    ],
  },
  {
    slug: "pantalla-negra-amoled",
    h1: "Pantalla Negra AMOLED",
    title:
      "Pantalla Negra AMOLED – Negro #000000 que Apaga los Píxeles",
    description:
      "Pantalla negra AMOLED real: con #000000 los píxeles autoemisivos se apagan, ahorras batería y reduces el burn-in. Comprueba tu panel OLED gratis, online y sin app.",
    keywords: [
      "pantalla negra amoled",
      "fondo amoled negro",
      "pantalla negra oled",
      "wallpaper amoled negro puro",
      "ahorro bateria amoled",
    ],
    badge: "OLED · AMOLED · píxeles apagados",
    intro: [
      "Las pantallas AMOLED y OLED son autoemisivas: cada píxel genera su propia luz sin una lámpara de fondo común. Cuando reciben el color negro #000000, esos píxeles se apagan por completo, de forma que una pantalla negra AMOLED auténtica no consume energía de display.",
      "Esta herramienta muestra negro RGB 0,0,0 estricto —no un gris oscuro— para que el efecto de ahorro y descanso de los píxeles sea real.",
    ],
    sections: [
      {
        h2: "Negro AMOLED verdadero frente a gris oscuro",
        paragraphs: [
          "Muchos fondos «negros» que se descargan en realidad son grises como #1B1B1B o #121212. Se ven oscuros, pero el píxel sigue encendido y consumiendo. Solo el #000000 puro apaga el píxel: por eso los wallpapers que promocionan ahorro en AMOLED deben ser negro total, y eso es exactamente lo que genera esta página.",
        ],
      },
      {
        h2: "Ahorro de batería y prevención del burn-in",
        paragraphs: [
          "El display suele ser uno de los componentes que más batería consume en un celular. Combinar un fondo #000000 con el modo oscuro del sistema y el Always-On Display reduce de forma notable el gasto en paneles OLED, especialmente si pasas muchas horas en la pantalla de inicio.",
          "El burn-in (quemado de imagen) aparece cuando los mismos píxeles permanecen encendidos con estática durante meses. Un fondo negro da descanso real a esas zonas orgánicas y ayuda a repartir el desgaste del panel.",
        ],
      },
      {
        h2: "Cómo comprobar si tu pantalla es AMOLED",
        paragraphs: [
          "Abre la pantalla completa en una habitación a oscuras. En un panel OLED, el negro se funde con la habitación y no verás ningún halo. En una LCD notarás un brillo grisáceo uniforme porque la retroiluminación sigue activa. Es la prueba más rápida y fiable que puedes hacer tú mismo.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es una pantalla negra AMOLED?",
        answer:
          "Es una visualización a pantalla completa del color #000000 en un panel AMOLED u OLED. Como estos paneles encienden cada píxel de forma independiente, el negro puro apaga los píxeles por completo en lugar de mostrar un gris iluminado por una luz de fondo.",
      },
      {
        question: "¿Cuánta batería ahorra el negro en AMOLED?",
        answer:
          "Depende del brillo y del uso, pero en pantallas OLED el consumo del display con negro total es cercano a cero. Estudios independientes sitúan el ahorro entre un 20 % y más del 50 % en escenarios de interfaz oscura frente a interfaz clara, con el mayor beneficio en brillo alto.",
      },
      {
        question: "¿Funciona el ahorro en una pantalla LCD?",
        answer:
          "No. Las pantallas LCD usan una retroiluminación permanente: aunque el pídel muestre negro, la lámpara sigue encendida. En LCD la pantalla negra sigue siendo útil para pruebas de píxeles y descanso visual, pero no reduce el consumo.",
      },
      {
        question: "¿Por qué mi fondo «negro» se ve gris?",
        answer:
          "Porque probablemente no es #000000: muchos fondos usan tonos como #121212 o #1B1B1B, que siguen iluminando los píxeles. Descarga el PNG de esta página o usa la pantalla completa para obtener negro RGB 0,0,0 auténtico.",
      },
      {
        question: "¿El fondo negro previene el burn-in?",
        answer:
          "Ayuda a reducirlo: al apagar grandes zonas del panel durante los momentos en que solo ves la pantalla de inicio, los compuestos orgánicos de esos píxeles se desgastan menos. No lo elimina por completo si usas elementos estáticos brillantes muchas horas al día, pero es una de las medidas preventivas más recomendadas.",
      },
    ],
  },
  {
    slug: "pantalla-negra-entera",
    h1: "Pantalla Negra Entera",
    title:
      "Pantalla Negra Entera – Negro Completamente a Pantalla Completa",
    description:
      "Activa una pantalla negra entera sin barras ni bordes: un clic y tu monitor o celular quedan 100 % negros. Sal con Esc o tocando la pantalla. Gratis, online y sin descarga.",
    keywords: [
      "pantalla negra entera",
      "pantalla completa negra",
      "negro a pantalla completa",
      "pantalla negra completa",
      "full screen negro",
    ],
    badge: "Pantalla completa · sin bordes · Esc para salir",
    intro: [
      "«Pantalla negra entera» significa ver el negro #000000 ocupando absolutamente todo el display: sin barra de direcciones, sin menús, sin iconos ni cursores visibles. Esta herramienta usa la API de pantalla completa del navegador para lograrlo con un solo clic.",
      "Funciona en Windows, macOS, Linux, Android y iPhone, directamente en la web, sin descargar nada.",
    ],
    sections: [
      {
        h2: "Cómo poner la pantalla negra entera",
        paragraphs: [],
        steps: [
          "Pulsa «Abrir pantalla completa» en el recuadro superior.",
          "El navegador pedirá permiso la primera vez y cambiará a modo pantalla completa automáticamente.",
          "Toda la superficie pasará a negro #000000, incluidas las zonas donde estaban las barras del navegador.",
          "Para salir, pulsa la tecla Esc o haz clic en cualquier punto de la pantalla.",
        ],
      },
      {
        h2: "Qué hacer si se ven bordes o barras",
        paragraphs: [
          "En algunos celulares, sobre todo iPhone Safari, la API de pantalla completa no está disponible para páginas web. En ese caso la herramienta activa una capa negra que cubre toda la ventana: si aún así ves la barra de estado, añade la página a la pantalla de inicio (Compartir → «Añadir a inicio») y ábrela desde ahí para mostrarse sin barras del navegador.",
          "En escritorio, comprueba que no esté activado el modo ventana: F11 en Windows o Ctrl+Cmd+F en macOS fuerzan el navegador a pantalla completa.",
        ],
      },
      {
        h2: "Cuándo usar una pantalla completamente negra",
        paragraphs: [
          "Los usos más habituales son la prueba de píxeles muertos y fugas de luz en un cuarto oscuro, la calibración de proyectores y monitores, la reproducción de música sin estímulo visual y la presentación de contenido en reuniones sin mostrar el escritorio.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cómo hago para que la pantalla quede completamente negra?",
        answer:
          "Pulsa el botón «Abrir pantalla completa» de esta página. El navegador entrará en modo pantalla completa y todo el display mostrará negro #000000, sin barras ni bordes. Para volver al navegador, pulsa Esc o toca la pantalla.",
      },
      {
        question: "¿Cómo salgo de la pantalla negra?",
        answer:
          "Pulsa la tecla Esc en teclado, o haz clic / toca en cualquier lugar de la superficie negra. En celular también puedes deslizar para cambiar de app o cerrar el navegador; no se modifica ninguna configuración del equipo.",
      },
      {
        question: "En mi iPhone todavía se ve la barra de Safari",
        answer:
          "Safari en iPhone no permite pantalla completa nativa a todas las webs. La herramienta activa una capa negra que cubre la ventana, y para eliminar también las barras del navegador puedes añadir la página a la pantalla de inicio desde Compartir → «Añadir a inicio» y abrirla desde el icono creado.",
      },
      {
        question: "¿Funciona sin conexión a internet?",
        answer:
          "La primera carga sí necesita internet, pero una vez abierta la página, la pantalla negra se genera localmente en tu navegador. Si necesitas usarla sin conexión de forma habitual, puedes descargar uno de los PNG negros y abrirlo a pantalla completa.",
      },
      {
        question: "¿Se ve igual de negra en cualquier monitor?",
        answer:
          "El color enviado es siempre #000000, pero la percepción depende del panel: en OLED el negro se apaga por completo, mientras que en LCD puede verse un gris muy oscuro por la retroiluminación. Esa diferencia es justo la que se aprovecha para comprobar el tipo de panel.",
      },
    ],
  },
  {
    slug: "pantalla-negra-total",
    h1: "Pantalla Negra Total",
    title:
      "Pantalla Negra Total #000000 – Negro RGB 0,0,0 Auténtico",
    description:
      "Consigue negro total real: RGB 0,0,0 (#000000), sin grises disfrazados. Pantalla completa o descarga PNG en cualquier resolución para OLED, iPhone, Android y escritorio.",
    keywords: [
      "pantalla negra total",
      "negro total",
      "negro puro 000000",
      "pantalla 100 por ciento negra",
      "rgb 0 0 0 pantalla",
    ],
    badge: "RGB 0,0,0 · negro 100 % puro",
    intro: [
      "No toda imagen «negra» es negro total. El negro auténtico corresponde al código #000000, es decir, rojo, verde y azul todos a cero (RGB 0,0,0). Cualquier valor por encima —por pequeño que sea— produce un gris oscuro que sigue iluminando los píxeles.",
      "Aquí obtienes dos formatos de negro total: una pantalla completa instantánea para usar en el navegador y un PNG estricto de #000000 generado bajo demanda en la resolución que necesites.",
    ],
    sections: [
      {
        h2: "Cómo verificar que el negro es realmente #000000",
        paragraphs: [
          "Si descargas el PNG, puedes comprobarlo con cualquier editor: la herramienta de cuentagotas reportará #000000 y RGB 0,0,0 en cualquier punto de la imagen. A diferencia de los fondos comprimidos o degradados, aquí no hay variaciones de tono ni artefactos: toda la superficie es un único valor plano.",
        ],
      },
      {
        h2: "Negro total frente a otros tonos oscuros",
        paragraphs: [
          "Tonos como #121212 (el gris del Material Design oscuro), #1B1B1B o #242424 se eligen por legibilidad de interfaces, pero no son negros totales. En OLED se nota de inmediato: el #000000 se funde con el marco apagado del celular, mientras que los grises forman un rectángulo visible.",
        ],
      },
      {
        h2: "Descarga en la resolución exacta",
        paragraphs: [
          "Los botones inferiores generan el PNG al momento en tamaños de escritorio (1920 × 1080 y 3840 × 2160) y de celular (1080 × 2340 y 1170 × 2532). Para iPhone y Android modernos existen además resoluciones nativas como 1320 × 2868 o 1440 × 3120 en la página de wallpapers, siempre con el mismo RGB 0,0,0.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es el negro total?",
        answer:
          "Es el color en el que los tres canales de luz están al mínimo: RGB 0,0,0, código hexadecimal #000000. Es el negro más profundo que puede representar una pantalla y, en paneles OLED, equivale a píxeles completamente apagados.",
      },
      {
        question: "¿#000000 es negro total?",
        answer:
          "Exacto. #000000 es la notación hexadecimal de RGB 0,0,0: los dos primeros dígitos son el canal rojo, los dos centrales el verde y los dos últimos el azul, y todos están a cero. Es el negro estándar usado en calibración y en los tests de pantalla.",
      },
      {
        question: "¿Por qué mi fondo negro se ve gris?",
        answer:
          "Porque el archivo no es #000000 puro: puede ser un gris como #121212, llevar un degradado o haber perdido calidad al comprimirse. También influye la tecnología: una pantalla LCD nunca apaga su retroiluminación, por lo que incluso el negro total se percibe como gris muy oscuro.",
      },
      {
        question: "¿El PNG que descargo es realmente RGB 0,0,0?",
        answer:
          "Sí. El archivo se rellena píxel a píxel con el valor #000000 en el momento de la descarga, sin compresión con pérdida ni degradados. Puedes verificarlo con la herramienta de cuentagotas de cualquier editor de imágenes.",
      },
      {
        question: "¿Diferencia entre pantalla negra total y pantalla negra entera?",
        answer:
          "«Total» se refiere al color: negro #000000 puro, sin grises. «Entera» se refiere al tamaño: que ocupa toda la pantalla sin barras ni bordes. Son dos cualidades complementarias, y esta herramienta cumple ambas: negro RGB 0,0,0 a pantalla completa.",
      },
    ],
  },
];

export function findEsPage(slug: string): EsPage | undefined {
  return ES_PAGES.find((page) => page.slug === slug);
}
