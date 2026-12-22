export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonLinkSpec {
  asinES?: string;
  asinUS?: string;
  queryES: string;
  queryUS: string;
}

export interface AmazonProductRecommendation extends AmazonLinkSpec {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  cluster: string;
  ctaLabel: string;
}

export function buildAmazonUrl(spec: AmazonLinkSpec, region: AmazonStoreRegion): string {
  if (region === "ES") {
    if (spec.asinES) {
      return `https://www.amazon.es/dp/${spec.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(spec.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (spec.asinUS) {
    return `https://www.amazon.com/dp/${spec.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(spec.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "ES";
  try {
    const saved = window.localStorage.getItem("qtdb_amazon_region");
    if (saved === "ES" || saved === "US") return saved;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export function saveUserAmazonRegion(region: AmazonStoreRegion) {
  try {
    window.localStorage.setItem("qtdb_amazon_region", region);
  } catch {
    // ignore storage limits
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonProductRecommendation[]> = {
  "tallas-geometria-fabricantes": [
    {
      id: "moma-gtt-29",
      badge: "🏆 Superventas MTB 29\" Amazon",
      title: "Moma Bikes GTT 29\" — Bicicleta de Montaña Aluminio con Frenos Hidráulicos",
      subtitle: "Cuadro de aluminio ligero 6061 disponible en varias tallas con transmisión Shimano 24v y horquilla bloqueable.",
      features: [
        "Ruedas de 29 pulgadas con frenos de disco hidráulicos Shimano MT200",
        "Disponible en tallas M/L y L/XL para estaturas de 1,65 m a 1,92 m",
        "Ideal para pistas forestales, caminos de grava y ciclistas de iniciación",
      ],
      cluster: "tallas-geometria-fabricantes",
      queryES: "Moma Bikes GTT 29 bicicleta montana aluminio Shimano",
      queryUS: "Schwinn Bonafide 29 inch mountain bike aluminum",
      ctaLabel: "Ver bicicleta en Amazon",
    },
    {
      id: "royalbaby-freestyle",
      badge: "🧒 Referente Infantil 12\" a 20\"",
      title: "RoyalBaby Freestyle — Bicicleta Infantil con Ruedines y Freno Doble",
      subtitle: "Geometría baja de fácil acceso disponible en 12, 14, 16, 18 y 20 pulgadas según estatura infantil.",
      features: [
        "Manetas de freno de recorrido corto diseñadas para manos pequeñas",
        "Sillín y manillar regulables en altura para acompañar el crecimiento",
        "Llega premontada al 95 % con herramientas básicas incluidas",
      ],
      cluster: "tallas-geometria-fabricantes",
      queryES: "RoyalBaby Freestyle bicicleta infantil 14 16 18 pulgadas",
      queryUS: "RoyalBaby Freestyle kids bike 14 16 18 inch",
      ctaLabel: "Ver tallas infantiles",
    },
  ],
  "ebikes-plegables-movilidad": [
    {
      id: "hitway-bk5",
      badge: "⚡ #1 E-Bike Plegable Urbana",
      title: "Hitway BK5 / BK6 — Bicicleta Eléctrica Plegable 250W (25 km/h)",
      subtitle: "Compacta, batería extraíble de litio y plegado rápido para combinar metro, tren o guardar en pisos pequeños.",
      features: [
        "Motor 250W con asistencia al pedaleo hasta 25 km/h (normativa EPAC)",
        "Tija telescópica y manillar regulable aptos para 1,55 m a 1,90 m",
        "Frenos de disco dobles y pantalla LCD con niveles de asistencia",
      ],
      cluster: "ebikes-plegables-movilidad",
      queryES: "Hitway BK5 bicicleta electrica plegable 250W",
      queryUS: "Hitway BK5 folding electric bike",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "dahon-mariner-d8",
      badge: "🚲 Plegable Ligera de Referencia",
      title: "Dahon Mariner D8 — Bicicleta Plegable 20\" de Aluminio 8 Velocidades",
      subtitle: "Bisagra patentada ultrarrígida, peso contenido (~12 kg) y tratamiento anticorrosión para uso diario.",
      features: [
        "Cuadro de aluminio Dalloy con plegado en menos de 15 segundos",
        "Ajuste universal para ciclistas de 1,42 m a 1,93 m (hasta 105 kg)",
        "Equipada con portabultos trasero y guardabarros de serie",
      ],
      cluster: "ebikes-plegables-movilidad",
      queryES: "Dahon Mariner D8 bicicleta plegable 20 pulgadas",
      queryUS: "Dahon Mariner D8 folding bike 20 inch",
      ctaLabel: "Ver precio en Amazon",
    },
  ],
  "sillines-potencias-biomecanica": [
    {
      id: "selle-italia-slr-boost",
      badge: "🧭 Sillín Biomecánico Antiprostático",
      title: "Selle Italia SLR Boost TM Superflow — Sillín Corto con Canal Central",
      subtitle: "Disponible en tallas idmatch S3 (130 mm) y L3 (145 mm) para aliviar la presión perineal en salidas largas.",
      features: [
        "Corte central Superflow amplio que evita adormecimientos en ruta",
        "Dos anchos reales (130 mm y 145 mm) según distancia entre isquiones",
        "Raíles de manganeso de alta resistencia y punta corta ergonómica",
      ],
      cluster: "sillines-potencias-biomecanica",
      queryES: "Selle Italia SLR Boost TM Superflow sillin bicicleta",
      queryUS: "Selle Italia SLR Boost Superflow bike saddle",
      ctaLabel: "Ver tallas S3/L3 en Amazon",
    },
    {
      id: "suntour-sp12-ncx",
      badge: "🛠️ Confort Lumbar Inmediato",
      title: "SR Suntour SP12 NCX — Tija con Suspensión de Paralelogramo",
      subtitle: "Absorbe impactos secos sin perder la altura de sillín en bicis urbanas, gravel, e-bikes y MTB rígidas.",
      features: [
        "Recorrido real de 50 mm con precarga regulable según peso del ciclista",
        "Disponible en diámetros 27,2 mm y 31,6 mm (350 mm / 400 mm largo)",
        "Reduce la fatiga lumbar y protege los isquiones en adoquines",
      ],
      cluster: "sillines-potencias-biomecanica",
      queryES: "SR Suntour SP12 NCX tija suspension 27.2 31.6",
      queryUS: "SR Suntour SP12 NCX suspension seatpost",
      ctaLabel: "Ver diámetros en Amazon",
    },
    {
      id: "satori-up2-potencia",
      badge: "📏 Corrección Rápida de Talla",
      title: "Satori UP2+ / Ritchey 4-Axis — Potencia para Ajustar Alcance y Altura",
      subtitle: "Acorta o alarga el Reach de tu cuadro entre 10 y 30 mm para eliminar dolor cervical y lumbar.",
      features: [
        "Compatible con manillares estándar de 31,8 mm y tubos de 1-1/8\"",
        "Ángulo regulable para elevar el manillar sin cambiar de bicicleta",
        "Aluminio forjado 3D de alta rigidez torsional",
      ],
      cluster: "sillines-potencias-biomecanica",
      queryES: "potencia bicicleta regulable 31.8 mm aluminio Ritchey Satori",
      queryUS: "adjustable bike stem 31.8mm Ritchey Satori",
      ctaLabel: "Ver potencias en Amazon",
    },
  ],
  "ciclocomputadores-gps-sensores": [
    {
      id: "garmin-edge-540",
      badge: "🛰️ Referencia GPS de Entrenamiento",
      title: "Garmin Edge 540 — Ciclocomputador GPS Multibanda con ClimbPro",
      subtitle: "Botones físicos fiables bajo lluvia, navegación giro a giro y hasta 26 horas de batería en uso exigente.",
      features: [
        "GNSS multibanda de máxima precisión en bosque cerrado y ciudad",
        "ClimbPro libre sin ruta previa y métricas avanzadas de potencia/VO2",
        "Integración nativa con radar trasero Garmin Varia y rodillos Smart",
      ],
      cluster: "ciclocomputadores-gps-sensores",
      queryES: "Garmin Edge 540 ciclocomputador GPS",
      queryUS: "Garmin Edge 540 GPS bike computer",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "garmin-varia-rtl515",
      badge: "🚨 Seguridad Activa #1 en Carretera",
      title: "Garmin Varia RTL515 — Radar Trasero + Luz Visible a 1,6 km",
      subtitle: "Detecta vehículos aproximándose hasta a 140 metros y avisa en tu GPS o móvil con alertas visuales y sonoras.",
      features: [
        "Detección simultánea de múltiples coches con alerta de velocidad",
        "Luz diurna de 65 lúmenes visible a 1,6 km + modo pelotón",
        "Compatible con Garmin, Wahoo, Hammerhead, Bryton, iGPSPORT y app móvil",
      ],
      cluster: "ciclocomputadores-gps-sensores",
      queryES: "Garmin Varia RTL515 radar trasero luz bicicleta",
      queryUS: "Garmin Varia RTL515 cycling rearview radar tail light",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "igpsport-bsc200",
      badge: "💰 Mejor GPS Calidad-Precio",
      title: "iGPSPORT BSC200 — Ciclocomputador GPS Económico con Seguimiento de Ruta",
      subtitle: "Pantalla antirreflejos de 2,5 pulgadas, 30 horas de autonomía y soporte completo ANT+/Bluetooth.",
      features: [
        "Carga rutas GPX desde Strava, Komoot o Ride with GPS vía Bluetooth",
        "Compatible con sensores de cadencia, pulso, potenciómetros y radar",
        "Carga USB-C rápida y resistencia al agua IPX7",
      ],
      cluster: "ciclocomputadores-gps-sensores",
      queryES: "iGPSPORT BSC200 ciclocomputador GPS bicicleta",
      queryUS: "iGPSPORT BSC200 GPS bike computer",
      ctaLabel: "Ver en Amazon",
    },
  ],
  "cascos-gafas-proteccion": [
    {
      id: "giro-agilis-mips",
      badge: "🛡️ Casco MIPS Calidad-Precio #1",
      title: "Giro Agilis MIPS — Casco Carretera y Gravel con Protección Rotacional",
      subtitle: "32 canales de ventilación Wind Tunnel, ajuste Roc Loc 5.5 MIPS y tallas precisas S (51-55 cm), M (55-59 cm) y L (59-63 cm).",
      features: [
        "Sistema integrado MIPS contra fuerzas rotacionales en caídas oblicuas",
        "Carcasa In-Mold de 4 piezas con cobertura trasera extendida",
        "Peso ligero (~280 g en talla M) y almohadillas antimicrobianas Coolfit",
      ],
      cluster: "cascos-gafas-proteccion",
      queryES: "Giro Agilis MIPS casco ciclismo",
      queryUS: "Giro Agilis MIPS road cycling helmet",
      ctaLabel: "Ver tallas S/M/L en Amazon",
    },
    {
      id: "abus-hud-y-ace",
      badge: "🏙️ Urbano Premium con LED Magnético",
      title: "Abus HUD-Y Ace — Casco Urbano con Visera y Luz LED Trasera Recargable",
      subtitle: "Estética deportiva urbana con luz trasera magnética USB de 4 modos y cierre magnético Fidlock.",
      features: [
        "Luz LED recargable USB-C de alta visibilidad integrada en la nuca",
        "Sistema Zoom Ace Urban con espacio para coleta y ajuste fino en cm",
        "Visera abatible en versión Ace contra viento, lluvia e insectos",
      ],
      cluster: "cascos-gafas-proteccion",
      queryES: "Abus HUD-Y casco urbano bicicleta luz LED",
      queryUS: "ABUS HUD-Y urban bike helmet LED",
      ctaLabel: "Ver precio en Amazon",
    },
  ],
  "pedales-calas-zapatillas": [
    {
      id: "shimano-pd-eh500",
      badge: "👟 Mixtos SPD + Plataforma #1",
      title: "Shimano PD-EH500 — Pedales Mixtos Automáticos SPD y Plataforma con Pins",
      subtitle: "Anclaje SPD suave por una cara para rutas largas y plataforma con pines antideslizantes por la otra para ciudad.",
      features: [
        "Incluye calas multidireccionales Shimano SM-SH56 (fácil desenganche)",
        "Tensión de muelle regulable ideal para iniciarse en pedales automáticos",
        "Eje de cromoly sellado de mínimo mantenimiento y alta durabilidad",
      ],
      cluster: "pedales-calas-zapatillas",
      queryES: "Shimano PD-EH500 pedales mixtos SPD",
      queryUS: "Shimano PD-EH500 SPD dual sided pedals",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "shimano-pd-m520",
      badge: "🏆 Clásico Indestructible MTB/Gravel",
      title: "Shimano PD-M520 — Pedales Automáticos SPD de Doble Cara",
      subtitle: "El pedal automático más vendido del mundo por su fiabilidad en barro, precio contenido y facilidad de ajuste.",
      features: [
        "Enganche rápido por ambas caras con diseño abierto evacuador de barro",
        "Calas Shimano SM-SH51 incluidas de serie en la caja",
        "Compatible con todas las zapatillas MTB/Gravel de 2 tornillos",
      ],
      cluster: "pedales-calas-zapatillas",
      queryES: "Shimano PD-M520 pedales automaticos MTB SPD",
      queryUS: "Shimano PD-M520 SPD mountain bike pedals",
      ctaLabel: "Ver precio en Amazon",
    },
  ],
  "rodillos-entrenamiento-indoor": [
    {
      id: "wahoo-kickr-core",
      badge: "🏠 #1 Rodillo Transmisión Directa",
      title: "Wahoo KICKR Core — Rodillo Inteligente Direct Drive para Zwift",
      subtitle: "Silencioso, preciso al ±2 % de potencia y capaz de simular pendientes de hasta el 16 % hasta 1.800 W.",
      features: [
        "Compatible con cierres QR 130/135 mm y ejes pasantes 12x142 / 12x148",
        "Conectividad simultánea ANT+, FE-C y Bluetooth para Zwift y MyWhoosh",
        "Volante de inercia de 5,4 kg con sensación de pedaleo realista",
      ],
      cluster: "rodillos-entrenamiento-indoor",
      queryES: "Wahoo KICKR Core rodillo bicicleta inteligente",
      queryUS: "Wahoo KICKR CORE smart bike trainer",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "elite-suito-t",
      badge: "📦 Plegable Ultracompacto",
      title: "Elite Suito-T — Rodillo Direct Drive Plegable con Medidor de Potencia",
      subtitle: "Estructura de acero de perfil fino con asa integrada y soporte para rueda delantera incluido.",
      features: [
        "Potencia máxima de 1.900 W y simulación de rampas hasta el 15 %",
        "Se guarda en vertical ocupando mínimo espacio en casa",
        "Compatible con núcleos Shimano/SRAM 9-12v y adaptadores incluidos",
      ],
      cluster: "rodillos-entrenamiento-indoor",
      queryES: "Elite Suito-T rodillo transmision directa bicicleta",
      queryUS: "Elite Suito-T direct drive smart bike trainer",
      ctaLabel: "Ver en Amazon",
    },
  ],
  "luces-visibilidad-seguridad": [
    {
      id: "magicshine-evo-1700",
      badge: "🔦 Haz Antideslumbrante + Mando",
      title: "Magicshine EVO 1700 — Luz Delantera Bajo Manillar con Cortas y Largas",
      subtitle: "Línea de corte óptica real para no deslumbrar a vehículos ni peatones, con mando inalámbrico en el manillar.",
      features: [
        "1.700 lúmenes reales con conmutación instantánea cortas/largas",
        "Anclaje bajo soporte tipo GoPro/Garmin que deja el manillar limpio",
        "Batería de 4.000 mAh recargable por USB-C y certificación IPX6",
      ],
      cluster: "luces-visibilidad-seguridad",
      queryES: "Magicshine EVO 1700 luz delantera bicicleta",
      queryUS: "Magicshine EVO 1700 underneath mounted bike light",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "ravemen-fr160",
      badge: "☀️ Luz Diurna Integrada Garmin",
      title: "Ravemen FR160 — Luz Diurna Ultraligera para Soporte de Ciclocomputador",
      subtitle: "Se monta entre el soporte y tu Garmin o Wahoo aportando visibilidad diurna de gran angular sin ocupar manillar.",
      features: [
        "Solo 55 gramos de peso y perfil plano integrado bajo el GPS",
        "160 lúmenes en modo destello diurno visible a cientos de metros",
        "Carga USB-C y sellado resistente a lluvia IPX6",
      ],
      cluster: "luces-visibilidad-seguridad",
      queryES: "Ravemen FR160 luz delantera bicicleta soporte Garmin",
      queryUS: "Ravemen FR160 daytime bike light Garmin mount",
      ctaLabel: "Ver precio en Amazon",
    },
  ],
  "herramientas-mecanica-limpieza": [
    {
      id: "pro-bike-tool-torque",
      badge: "🔧 Imprescindible para Carbono",
      title: "Pro Bike Tool Llave Dinamométrica 1/4\" (2 a 20 Nm) con Puntas Hex/Torx",
      subtitle: "Ajusta potencia, manillar, abrazadera de tija y sillín al par exacto en Nm sin fisurar cuadros de carbono.",
      features: [
        "Escala calibrada de 2 a 20 Nm en saltos de 0,1 Nm con clic audible",
        "Incluye vasos Allen 2-10 mm, Torx T10/T25/T30 y barra extensora",
        "Estuche rígido con certificado individual de calibración ISO 6789",
      ],
      cluster: "herramientas-mecanica-limpieza",
      queryES: "Pro Bike Tool llave dinamometrica bicicleta 2-20 Nm",
      queryUS: "PRO BIKE TOOL 1/4 inch drive click torque wrench set",
      ctaLabel: "Ver llave en Amazon",
    },
    {
      id: "crankbrothers-m19",
      badge: "🎒 Multiherramienta #1 en Ruta",
      title: "Crankbrothers M19 — Multiherramienta de 19 Funciones con Tronchacadenas",
      subtitle: "Acero de alta resistencia 6150 en formato compacto con funda metálica y llaves Allen, Torx T25 y radios.",
      features: [
        "Tronchacadenas compatible con transmisiones de 8 a 12 velocidades",
        "Incluye Torx T10/T25 para discos de freno y Allen de 2 a 8 mm",
        "Peso de 175 g con laterales antideslizantes para usar con guantes",
      ],
      cluster: "herramientas-mecanica-limpieza",
      queryES: "Crankbrothers M19 multiherramienta bicicleta",
      queryUS: "Crankbrothers M19 multi tool bike",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "squirt-chain-lube",
      badge: "✨ Transmisión Limpia Sin Grasa Negra",
      title: "Squirt Long Lasting — Lubricante de Cera Seca Biodegradable 120 ml",
      subtitle: "Mantiene cadena, cassette y roldanas limpios al tacto y multiplica la vida útil de la transmisión.",
      features: [
        "Emulsión de ceras 100 % biodegradable libre de disolventes agresivos",
        "No atrae polvo ni forma pasta abrasiva en MTB, gravel o carretera",
        "Reduce fricción y desgaste medido en galga de cadena",
      ],
      cluster: "herramientas-mecanica-limpieza",
      queryES: "Squirt Lube lubricante cera cadena bicicleta 120 ml",
      queryUS: "Squirt Long Lasting Dry Chain Lube 120ml",
      ctaLabel: "Ver en Amazon",
    },
  ],
  "bombas-cubiertas-antirrobos": [
    {
      id: "xiaomi-air-compressor-2",
      badge: "💨 Inflador Eléctrico #1 en Amazon",
      title: "Xiaomi Portable Electric Air Compressor 2 — Compresor Digital hasta 150 PSI",
      subtitle: "Infla ruedas de carretera, MTB y patinete con presión exacta en PSI/Bar y parada automática.",
      features: [
        "Alcanza hasta 150 PSI / 10,3 Bar con adaptador rápido Presta y Schrader",
        "Modo preajustado para bicicleta con apagado automático preciso",
        "Batería interna recargable por USB-C y luz LED integrada",
      ],
      cluster: "bombas-cubiertas-antirrobos",
      queryES: "Xiaomi Portable Electric Air Compressor 2 inflador bicicleta",
      queryUS: "Xiaomi Portable Electric Air Compressor 2 bike pump",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "kryptonite-evolution-mini-7",
      badge: "🔒 Seguridad Urbana Certificada",
      title: "Kryptonite Evolution Mini-7 + Cable Flex — Candado U-Lock 13 mm",
      subtitle: "Acero endurecido de 13 mm con doble cerrojo antitorsión y cable trenzado para asegurar rueda delantera y sillín.",
      features: [
        "Nivel de seguridad 7/10 con certificación Sold Secure Gold",
        "Soporte FlexFrame-U incluido para transportarlo en el cuadro",
        "Incluye 3 llaves de acero inoxidable (una con luz LED)",
      ],
      cluster: "bombas-cubiertas-antirrobos",
      queryES: "Kryptonite Evolution Mini 7 candado bicicleta U-Lock",
      queryUS: "Kryptonite Evolution Mini-7 bike U-lock with cable",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "continental-gp5000",
      badge: "🏁 Cubierta Carretera Referente",
      title: "Continental Grand Prix 5000 — Cubierta 700x28c / 700x30c BlackChili",
      subtitle: "El equilibrio de referencia en baja resistencia a la rodadura, agarre en mojado y protección Vectran Breaker.",
      features: [
        "Compuesto BlackChili con microperfil Lazer Grip en hombros",
        "Disponible en 25c, 28c, 30c y 32c (cámara o versión S TR Tubeless)",
        "Carcasa de 330 TPI con refuerzo antipinchazos Vectran",
      ],
      cluster: "bombas-cubiertas-antirrobos",
      queryES: "Continental Grand Prix 5000 700x28c cubierta carretera",
      queryUS: "Continental Grand Prix 5000 700x28c road bike tire",
      ctaLabel: "Ver medidas en Amazon",
    },
  ],
};
