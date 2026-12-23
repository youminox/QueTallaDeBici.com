export const SITE_DOMAIN = "QueTallaDeBici.com";
export const SITE_NAME = "QueTallaDeBici";
export const SITE_URL = "https://quetalladebici.com";
export const SITE_TAGLINE =
  "Calculadora de Talla de Bicicleta, Tablas de Fabricantes y Guías de Componentes y Accesorios";
export const LAUNCH_DATE_ISO = "2026-12-22";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Perú",
  email: "info@charlielingan.com",
} as const;

export interface ClusterConfig {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  icon: string;
  description: string;
  metaDescription: string;
  accent: string;
  featuredHardware: string[];
}

export const CLUSTERS: ClusterConfig[] = [
  {
    id: "tallas-geometria-fabricantes",
    name: "Tallas de Bicicleta, Bicis en Amazon y Tablas de Fabricantes",
    shortName: "Tallas & Fabricantes",
    badge: "Pulgadas · cm · Stack/Reach",
    icon: "📐",
    description:
      "Tablas oficiales de tallas de Orbea, Trek, Specialized, Giant/Liv, Canyon, Scott, Decathlon Rockrider, Cannondale y comparativas reales de bicicletas MTB, carretera, urbanas e infantiles disponibles en Amazon.",
    metaDescription:
      "Calcula tu talla exacta de bicicleta por altura y entrepierna, consulta tablas de Orbea, Trek, Canyon o Specialized y compara bicicletas en Amazon.",
    accent: "#f59e0b",
    featuredHardware: ["Tablas Orbea · Trek · Canyon", "MTB 29\" · Carretera · Gravel", "Moma Bikes · Schwinn · Hiland", "Bicis Infantiles 12\" a 24\""],
  },
  {
    id: "ebikes-plegables-movilidad",
    name: "Bicicletas Eléctricas (E-Bikes) y Plegables Urbanas",
    shortName: "E-Bikes & Plegables",
    badge: "250W EPAC · Plegado 20\"",
    icon: "⚡",
    description:
      "Análisis y comparativas de bicicletas eléctricas plegables, urbanas y fat-bike vendidas en Amazon (Hitway, Moma E-Bike, Engwe, Fiido, Dahon, Zizzo), además de guías de normativa 250W y autonomía Wh.",
    metaDescription:
      "Mejores bicicletas eléctricas y plegables en Amazon: Hitway, Moma Bikes, Engwe, Fiido, Dahon y Zizzo con guías de normativa EPAC y baterías.",
    accent: "#10b981",
    featuredHardware: ["Hitway BK5 / BK6 · Moma E-Bike", "Engwe EP-2 Pro · Fiido D11", "Dahon Mariner D8 · Zizzo Campo", "Normativa 250W y Autonomía Wh"],
  },
  {
    id: "sillines-potencias-biomecanica",
    name: "Sillines, Potencias, Tijas y Biomecánica Ciclista",
    shortName: "Sillines & Biomecánica",
    badge: "Isquiones · Fórmula 0.885",
    icon: "🧭",
    description:
      "Guías biomecánicas para ajustar altura de sillín, retroceso, potencia y manillar sin dolores, junto con comparativas de sillines antiprostáticos Selle Italia, Selle Royal, Brooks, Ergon y tijas Suntour SP12 NCX.",
    metaDescription:
      "Elige el ancho de sillín según tus isquiones, corrige la talla con potencia o tija y compara Selle Italia, Brooks B17, Ergon y Suntour NCX.",
    accent: "#0ea5e9",
    featuredHardware: ["Selle Italia SLR / Model X", "Brooks B17 · Selle Royal Respiro", "Tija Suntour SP12 NCX · Redshift", "Potencias Cortas & Ajustables"],
  },
  {
    id: "ciclocomputadores-gps-sensores",
    name: "Ciclocomputadores GPS, Radares Traseros y Sensores",
    shortName: "GPS & Radares",
    badge: "Garmin · Wahoo · iGPSPORT",
    icon: "🛰️",
    description:
      "Comparativas reales de ciclocomputadores GPS con mapas y rutas GPX (Garmin Edge 540/840/1040, Wahoo Bolt/Roam, iGPSPORT BSC200/300, Bryton, Magene), radares Varia RTL515 y potenciómetros Favero Assioma.",
    metaDescription:
      "Comparativa de ciclocomputadores GPS, radares traseros Garmin Varia y sensores ANT+/Bluetooth en Amazon: Garmin, Wahoo, iGPSPORT, Bryton y Magene.",
    accent: "#06b6d4",
    featuredHardware: ["Garmin Edge 540 / 840 / 1040", "Garmin Varia RTL515 · Bryton Gardia", "iGPSPORT BSC200 / BSC300", "Wahoo Bolt V2 · Favero Assioma"],
  },
  {
    id: "cascos-gafas-proteccion",
    name: "Cascos de Ciclismo MIPS, Urbanos LED y Gafas",
    shortName: "Cascos & Gafas",
    badge: "MIPS · Tallaje Craneal cm",
    icon: "🛡️",
    description:
      "Cómo medir tu perímetro craneal en centímetros para acertar la talla de casco y análisis reales de modelos MIPS y urbanos LED en Amazon: Giro Agilis/Register/Fixture, POC, Abus HUD-Y/GameChanger, Bell y gafas fotocromáticas.",
    metaDescription:
      "Mejores cascos de ciclismo MIPS, urbanos con luz LED y gafas fotocromáticas en Amazon: Giro, POC, Abus, Bell, MET, Fox y Lumos.",
    accent: "#ef4444",
    featuredHardware: ["Giro Agilis / Register / Fixture MIPS", "POC Omne Air · Abus HUD-Y Ace", "Bell Falcon XR · Fox Speedframe", "Gafas Oakley & Rockbros Cat 0-3"],
  },
  {
    id: "pedales-calas-zapatillas",
    name: "Pedales Automáticos, Plataforma, Calas y Zapatillas",
    shortName: "Pedales & Calas",
    badge: "SPD · SPD-SL · Look Keo",
    icon: "👟",
    description:
      "Guías de tallaje de zapatillas de ciclismo en cm y horma ancha, ajuste exacto de calas SH51/SH56 y comparativas de pedales Shimano PD-M520, PD-EH500, RS500, Look Keo, Crankbrothers y plataformas Rockbros.",
    metaDescription:
      "Compara pedales automáticos SPD, SPD-SL, mixtos y de plataforma, calas y zapatillas de ciclismo en Amazon: Shimano, Look, Crankbrothers y Giro.",
    accent: "#8b5cf6",
    featuredHardware: ["Shimano PD-M520 & PD-EH500", "Shimano 105 PD-R7000 · Look Keo", "Crankbrothers Stamp & Eggbeater", "Zapatillas Shimano RC3 / XC3"],
  },
  {
    id: "rodillos-entrenamiento-indoor",
    name: "Rodillos de Entrenamiento Inteligentes Indoor",
    shortName: "Rodillos Indoor",
    badge: "Direct Drive · Zwift",
    icon: "🏠",
    description:
      "Comparativas de rodillos de transmisión directa, rueda trasera y rulos compatibles con Zwift y MyWhoosh (Wahoo KICKR Core/V6, Garmin Tacx Flux/Neo 2T, Elite Suito-T/Direto XR-T) más guías de cassettes y ejes pasantes.",
    metaDescription:
      "Mejores rodillos inteligentes de bicicleta para entrenar en casa en Amazon: Wahoo KICKR Core, Garmin Tacx Flux/Neo, Elite Suito y rulos.",
    accent: "#f97316",
    featuredHardware: ["Wahoo KICKR Core / KICKR V6", "Garmin Tacx Flux 2 / Neo 2T", "Elite Suito-T / Direto XR-T", "Ejes Pasantes, Cassette & FTP"],
  },
  {
    id: "luces-visibilidad-seguridad",
    name: "Luces de Bicicleta Delanteras, Traseras y Homologadas",
    shortName: "Luces & Visibilidad",
    badge: "StVZO · Luz Diurna",
    icon: "🔦",
    description:
      "Análisis de focos delanteros antideslumbrantes y luces traseras inteligentes con sensor de frenado en Amazon (Magicshine Evo 1700, Fenix BC26R, Cateye AMPP, Knog, Lezyne, Ravemen FR160, Sigma StVZO y Rockbros).",
    metaDescription:
      "Mejores luces recargables USB para bicicleta de carretera, MTB y ciudad en Amazon: Magicshine, Fenix, Cateye, Knog, Lezyne y Sigma StVZO.",
    accent: "#eab308",
    featuredHardware: ["Magicshine Evo 1700 / Allty 800", "Fenix BC26R · Cateye AMPP 800", "Ravemen FR160 · Sigma StVZO", "Rockbros Q5 & Lezyne Strip Pro"],
  },
  {
    id: "herramientas-mecanica-limpieza",
    name: "Herramientas, Llaves Dinamométricas y Mantenimiento",
    shortName: "Herramientas & Taller",
    badge: "2–20 Nm · Cera Seca",
    icon: "🔧",
    description:
      "Todo para mantener y ajustar tu bici en casa sin dañar el carbono: llaves dinamométricas Pro Bike Tool y Topeak, multiherramientas Crankbrothers M19, caballetes Park Tool y CXWXC, ceras Squirt y limpieza Muc-Off.",
    metaDescription:
      "Comparativas de llaves dinamométricas, multiherramientas, caballetes de reparación y ceras para cadena en Amazon: Park Tool, Topeak, Pro Bike Tool y Squirt.",
    accent: "#14b8a6",
    featuredHardware: ["Pro Bike Tool Dinamométrica", "Topeak Torq Stick & Mini 20 Pro", "Crankbrothers M19 · Park Tool", "Cera Squirt · Muc-Off · CXWXC"],
  },
  {
    id: "bombas-cubiertas-antirrobos",
    name: "Infladores Eléctricos, Cubiertas, Tubeless y Antirrobos",
    shortName: "Bombas, Cubiertas & Candados",
    badge: "PSI/Bar · ETRTO · U-Lock",
    icon: "🔒",
    description:
      "Tablas exactas de presión PSI/Bar y medidas ETRTO junto con análisis de compresores Xiaomi y Cycplus, bombas Topeak JoeBlow, cubiertas Continental GP5000, Maxxis, cámaras TPU, candados Kryptonite/Abus y portabicis Thule.",
    metaDescription:
      "Mejores infladores eléctricos, bombas de pie, cubiertas Continental GP5000, candados Kryptonite/Abus y portabicicletas Thule en Amazon.",
    accent: "#ec4899",
    featuredHardware: ["Xiaomi Air Compressor 2 · Cycplus", "Continental GP5000 · Maxxis", "Kryptonite Evolution · Abus Bordo", "Thule ProRide 598 · Quad Lock"],
  },
];

export function getClusterById(id: string): ClusterConfig | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
