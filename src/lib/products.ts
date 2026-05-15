export type Nutrient = { name: string; amount: string; dv?: string };

export type Product = {
  slug: string;
  index: number;
  name: string;
  tagline: string;
  shortClaim: string;
  longClaim: string;
  description: string;
  ingredients: string[];
  ingredientsDetail: string[];
  certifications: string[];
  nutrition: Nutrient[];
  benefits: string[];
  flavor: string;
  daily: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  pouch: string;
  background: string;
  gallery: { src: string; label: string }[];
  price: number;
  pillFeatures: { label: string; icon: "wave" | "leaf" | "shield" | "sparkles" | "heart" }[];
};

const COMMON_NUTRITION: Nutrient[] = [
  { name: "Calorías", amount: "12 kcal", dv: "<1%" },
  { name: "Grasas", amount: "0 g", dv: "0%" },
  { name: "Carbohidratos", amount: "3 g", dv: "1%" },
  { name: "Azúcares", amount: "0.8 g", dv: "1%" },
  { name: "Proteínas", amount: "0 g", dv: "0%" },
  { name: "Sodio", amount: "1 mg", dv: "<1%" },
  { name: "Fibra", amount: "0 g", dv: "0%" }
];

export const products: Product[] = [
  {
    slug: "calma",
    index: 1,
    name: "Calma",
    tagline: "Bajá un cambio",
    shortClaim: "Relajación sin sedación",
    longClaim:
      "Las gomitas Calma reducen el estrés del día a día con adaptógenos probados. Ideales para esa media tarde caótica o antes de dormir.",
    description:
      "Calma combina ashwagandha KSM-66 (la cepa más estudiada del mundo, con +20 ensayos clínicos), magnesio bisglicinato (la forma más biodisponible) y L-teanina del té verde. Tres ingredientes que bajan cortisol y activan tu sistema parasimpático sin dormirte. Tomalas a media tarde para cortar la ansiedad del laburo o 30 minutos antes de dormir para entrar en sueño profundo más rápido.",
    ingredients: ["Ashwagandha KSM-66", "Magnesio bisglicinato", "L-teanina"],
    ingredientsDetail: [
      "300 mg de Ashwagandha KSM-66® (estandarizada al 5%)",
      "100 mg de Magnesio bisglicinato (forma quelada)",
      "100 mg de L-teanina (del té verde)",
      "Endulzado con pectina + jugo de uva",
      "Saborizado con extracto natural de frutos del bosque",
      "Color natural de remolacha"
    ],
    certifications: ["ANMAT autorizado", "Vegano", "Sin gluten", "Sin azúcar agregada", "Hecho en Argentina"],
    nutrition: COMMON_NUTRITION,
    benefits: ["Baja cortisol", "Mejora el sueño", "Foco sereno"],
    flavor: "Frutos del bosque",
    daily: "2 gomitas / día",
    bgColor: "#7C6BFF",
    textColor: "#0F0F12",
    accentColor: "#B8A9FF",
    pouch: "/products/01-calma.webp",
    background: "/backgrounds/01-calma.webp",
    gallery: [
      { src: "/products/01-calma.webp", label: "Frente" },
      { src: "/products/01-calma-back.webp", label: "Atrás" },
      { src: "/products/01-calma-gummies.webp", label: "Gomitas" },
      { src: "/products/01-calma-scene.webp", label: "En contexto" }
    ],
    price: 39500,
    pillFeatures: [
      { label: "Sin crash", icon: "wave" },
      { label: "Activos clínicos", icon: "shield" },
      { label: "100% natural", icon: "leaf" },
      { label: "Vegano", icon: "heart" }
    ]
  },
  {
    slug: "energia",
    index: 2,
    name: "Energía",
    tagline: "Activá tu día",
    shortClaim: "Energía limpia sin bajón",
    longClaim:
      "Cafeína natural de mate y guaraná más vitamina B12 para arrancar el día (o entrenar) sin el crash típico del café.",
    description:
      "Energía no es un Red Bull. La cafeína viene del mate argentino (de productores certificados) y del guaraná amazónico — dos fuentes que liberan energía gradualmente, no en un pico que se cae a las dos horas. Sumamos vitamina B12 para metabolismo energético real. Resultado: 4-5 horas de claridad sostenida, sin nervios ni bajón.",
    ingredients: ["Cafeína natural (mate)", "Guaraná", "Vitamina B12"],
    ingredientsDetail: [
      "80 mg de cafeína de mate orgánico",
      "100 mg de extracto de guaraná (22% cafeína)",
      "100% del valor diario de Vitamina B12",
      "Endulzado con pectina + jugo de naranja",
      "Saborizado con extracto natural de naranja y maracuyá",
      "Color natural de zanahoria"
    ],
    certifications: ["ANMAT autorizado", "Vegano", "Sin gluten", "Sin azúcar agregada", "Hecho en Argentina"],
    nutrition: COMMON_NUTRITION,
    benefits: ["Energía sostenida", "Sin crash", "Más resistencia"],
    flavor: "Naranja y maracuyá",
    daily: "2 gomitas / día",
    bgColor: "#FF7A3D",
    textColor: "#1A0A00",
    accentColor: "#FFD27A",
    pouch: "/products/02-energia.webp",
    background: "/backgrounds/02-energia.webp",
    gallery: [
      { src: "/products/02-energia.webp", label: "Frente" },
      { src: "/products/02-energia-back.webp", label: "Atrás" },
      { src: "/products/02-energia-gummies.webp", label: "Gomitas" },
      { src: "/products/02-energia-scene.webp", label: "En contexto" }
    ],
    price: 39500,
    pillFeatures: [
      { label: "Sin crash", icon: "wave" },
      { label: "Cafeína natural", icon: "sparkles" },
      { label: "Antioxidante", icon: "shield" },
      { label: "Vegano", icon: "leaf" }
    ]
  },
  {
    slug: "enfoque",
    index: 3,
    name: "Enfoque",
    tagline: "Entrá en modo foco",
    shortClaim: "Concentración profunda",
    longClaim:
      "L-teanina + cafeína + colina para entrar en flow. Diseñadas para profesionales, estudiantes y creadores que necesitan rendir.",
    description:
      "Enfoque es nuestro stack favorito para trabajo profundo. La combinación L-teanina + cafeína (en ratio 2:1) está documentada para mejorar atención sostenida, tiempo de reacción y memoria de trabajo. Sumamos colina como precursor de acetilcolina, el neurotransmisor de la concentración. Es lo más cerca a un Adderall legal que vas a encontrar en una gomita.",
    ingredients: ["L-teanina", "Cafeína natural", "Colina"],
    ingredientsDetail: [
      "200 mg de L-teanina",
      "100 mg de cafeína natural",
      "100 mg de bitartrato de colina",
      "Endulzado con pectina + jugo de limón",
      "Saborizado con extracto natural de limón y menta",
      "Color natural de espirulina"
    ],
    certifications: ["ANMAT autorizado", "Vegano", "Sin gluten", "Sin azúcar agregada", "Hecho en Argentina"],
    nutrition: COMMON_NUTRITION,
    benefits: ["Foco prolongado", "Claridad mental", "Mejor memoria"],
    flavor: "Limón y menta",
    daily: "2 gomitas / día",
    bgColor: "#2A6DF4",
    textColor: "#F8FAFF",
    accentColor: "#6FE0B0",
    pouch: "/products/03-enfoque.webp",
    background: "/backgrounds/03-enfoque.webp",
    gallery: [
      { src: "/products/03-enfoque.webp", label: "Frente" },
      { src: "/products/03-enfoque-back.webp", label: "Atrás" },
      { src: "/products/03-enfoque-gummies.webp", label: "Gomitas" },
      { src: "/products/03-enfoque-scene.webp", label: "En contexto" }
    ],
    price: 39500,
    pillFeatures: [
      { label: "Foco profundo", icon: "sparkles" },
      { label: "L-teanina + cafeína", icon: "shield" },
      { label: "Sin crash", icon: "wave" },
      { label: "Vegano", icon: "leaf" }
    ]
  },
  {
    slug: "nootropicos",
    index: 4,
    name: "Nootrópicos",
    tagline: "Pensá más claro",
    shortClaim: "Cognición de nivel pro",
    longClaim:
      "Stack premium con Lion's Mane, Bacopa y Ginkgo Biloba. Apoyo de largo plazo para neuroplasticidad y memoria.",
    description:
      "Nootrópicos es el stack más serio que tenemos. Lion's Mane (Hericium erinaceus) estimula NGF, el factor de crecimiento neuronal — literalmente ayuda a tu cerebro a crear nuevas conexiones. Bacopa monnieri tiene 6+ semanas de uso continuo respaldando memoria de largo plazo. Ginkgo biloba mejora microcirculación cerebral. Tomalas todos los días durante al menos 4 semanas para ver el efecto completo.",
    ingredients: ["Lion's Mane", "Bacopa monnieri", "Ginkgo biloba"],
    ingredientsDetail: [
      "500 mg de Lion's Mane (extracto 8:1)",
      "300 mg de Bacopa monnieri (50% bacósidos)",
      "120 mg de Ginkgo biloba (24% flavonoides)",
      "Endulzado con pectina + jugo de uva",
      "Saborizado con extracto natural de uva y cassis",
      "Color natural de antocianinas"
    ],
    certifications: ["ANMAT autorizado", "Vegano", "Sin gluten", "Sin azúcar agregada", "Hecho en Argentina"],
    nutrition: COMMON_NUTRITION,
    benefits: ["Memoria", "Aprendizaje", "Salud neuronal"],
    flavor: "Uva y cassis",
    daily: "2 gomitas / día",
    bgColor: "#7C3AED",
    textColor: "#FCFAFF",
    accentColor: "#FF8EE6",
    pouch: "/products/04-nootropicos.webp",
    background: "/backgrounds/04-nootropicos.webp",
    gallery: [
      { src: "/products/04-nootropicos.webp", label: "Frente" },
      { src: "/products/04-nootropicos-back.webp", label: "Atrás" },
      { src: "/products/04-nootropicos-gummies.webp", label: "Gomitas" },
      { src: "/products/04-nootropicos-scene.webp", label: "En contexto" }
    ],
    price: 39500,
    pillFeatures: [
      { label: "Neuroplasticidad", icon: "sparkles" },
      { label: "Activos clínicos", icon: "shield" },
      { label: "100% natural", icon: "leaf" },
      { label: "Vegano", icon: "heart" }
    ]
  },
  {
    slug: "sueno",
    index: 5,
    name: "Sueño",
    tagline: "Dormí profundo",
    shortClaim: "Descanso reparador",
    longClaim:
      "Melatonina dosis baja + magnesio + pasiflora. Dormís más rápido y te despertás descansado sin la pesadez de las pastillas.",
    description:
      "Sueño usa la dosis CORRECTA de melatonina — 0.5 mg, no los 3-10 mg que vienen en las marcas masivas (que causan rebote y resaca). Sumamos magnesio bisglicinato para relajar músculos y pasiflora, una planta tradicional argentina que actúa sobre receptores GABA. Tomalas 30 minutos antes de dormir y van a hacer su magia: te dormís más rápido, dormís más profundo, te despertás sin pesadez.",
    ingredients: ["Melatonina", "Magnesio", "Pasiflora"],
    ingredientsDetail: [
      "0.5 mg de melatonina (dosis fisiológica)",
      "150 mg de magnesio bisglicinato",
      "200 mg de extracto de pasiflora",
      "Endulzado con pectina + jugo de frutos rojos",
      "Saborizado con extracto natural de mora",
      "Color natural de antocianinas"
    ],
    certifications: ["ANMAT autorizado", "Vegano", "Sin gluten", "Sin azúcar agregada", "Hecho en Argentina"],
    nutrition: COMMON_NUTRITION,
    benefits: ["Concilia el sueño", "Mejora la calidad", "Sin resaca"],
    flavor: "Frutos del bosque",
    daily: "1-2 gomitas antes de dormir",
    bgColor: "#1B1B6F",
    textColor: "#F2EEFF",
    accentColor: "#9D8BFF",
    pouch: "/products/05-sueno.webp",
    background: "/backgrounds/05-sueno.webp",
    gallery: [
      { src: "/products/05-sueno.webp", label: "Frente" },
      { src: "/products/05-sueno-back.webp", label: "Atrás" },
      { src: "/products/05-sueno-gummies.webp", label: "Gomitas" },
      { src: "/products/05-sueno-scene.webp", label: "En contexto" }
    ],
    price: 39500,
    pillFeatures: [
      { label: "Sin resaca", icon: "wave" },
      { label: "Dosis fisiológica", icon: "shield" },
      { label: "100% natural", icon: "leaf" },
      { label: "Vegano", icon: "heart" }
    ]
  },
  {
    slug: "inmune",
    index: 6,
    name: "Inmune",
    tagline: "Subí tus defensas",
    shortClaim: "Escudo diario",
    longClaim:
      "Vitamina C, zinc y extracto de saúco para fortalecer tu sistema inmune todo el año, sobre todo en cambios de estación.",
    description:
      "Inmune es para usar todo el año, no solo cuando ya estás enfermo. Vitamina C en dosis terapéutica (1000% del valor diario), zinc en su forma más biodisponible (picolinato) y extracto de saúco — la baya con más evidencia para acortar resfríos. Tomalas en otoño-invierno y en cambios de estación, o cuando sentís que algo se viene. Tu sistema inmune va a estar siempre un paso adelante.",
    ingredients: ["Vitamina C", "Zinc", "Saúco"],
    ingredientsDetail: [
      "500 mg de Vitamina C (ácido ascórbico)",
      "10 mg de Zinc picolinato",
      "150 mg de extracto de saúco negro",
      "Endulzado con pectina + jugo de naranja",
      "Saborizado con extracto natural de naranja y limón",
      "Color natural de cúrcuma"
    ],
    certifications: ["ANMAT autorizado", "Vegano", "Sin gluten", "Sin azúcar agregada", "Hecho en Argentina"],
    nutrition: COMMON_NUTRITION,
    benefits: ["Defensas fuertes", "Antioxidante", "Anti-resfrío"],
    flavor: "Naranja y limón",
    daily: "2 gomitas / día",
    bgColor: "#FFB23B",
    textColor: "#1B0E00",
    accentColor: "#FF8E5C",
    pouch: "/products/06-inmune.webp",
    background: "/backgrounds/06-inmune.webp",
    gallery: [
      { src: "/products/06-inmune.webp", label: "Frente" },
      { src: "/products/06-inmune-back.webp", label: "Atrás" },
      { src: "/products/06-inmune-gummies.webp", label: "Gomitas" },
      { src: "/products/06-inmune-scene.webp", label: "En contexto" }
    ],
    price: 39500,
    pillFeatures: [
      { label: "Defensas", icon: "shield" },
      { label: "Antioxidante", icon: "sparkles" },
      { label: "100% natural", icon: "leaf" },
      { label: "Vegano", icon: "heart" }
    ]
  },
  {
    slug: "gut-brain",
    index: 7,
    name: "Gut-Brain",
    tagline: "Tu panza piensa",
    shortClaim: "Eje intestino-cerebro",
    longClaim:
      "Probióticos + prebióticos + fibra para nutrir la microbiota que regula tu ánimo, tu energía y tu digestión.",
    description:
      "El 90% de tu serotonina (la hormona de la felicidad) se produce en el intestino. Si tu microbiota está rota, tu ánimo también. Gut-Brain combina 5 cepas probióticas seleccionadas (Lactobacillus + Bifidobacterium), prebióticos FOS para alimentarlas, y fibra soluble para que todo el sistema funcione. Resultado: menos hinchazón, digestión más regular, y un ánimo más estable.",
    ingredients: ["Probióticos", "Prebióticos (FOS)", "Fibra soluble"],
    ingredientsDetail: [
      "5 mil millones UFC de probióticos (5 cepas)",
      "300 mg de FOS (fructooligosacáridos)",
      "200 mg de fibra soluble de acacia",
      "Endulzado con pectina + jugo de frutilla",
      "Saborizado con extracto natural de frutilla y crema",
      "Color natural de remolacha"
    ],
    certifications: ["ANMAT autorizado", "Vegano", "Sin gluten", "Sin azúcar agregada", "Hecho en Argentina"],
    nutrition: COMMON_NUTRITION,
    benefits: ["Digestión", "Ánimo estable", "Menos inflamación"],
    flavor: "Frutilla y crema",
    daily: "2 gomitas / día",
    bgColor: "#FF7AB8",
    textColor: "#1A0010",
    accentColor: "#6FE0E0",
    pouch: "/products/07-gut-brain.webp",
    background: "/backgrounds/07-gut-brain.webp",
    gallery: [
      { src: "/products/07-gut-brain.webp", label: "Frente" },
      { src: "/products/07-gut-brain-back.webp", label: "Atrás" },
      { src: "/products/07-gut-brain-gummies.webp", label: "Gomitas" },
      { src: "/products/07-gut-brain-scene.webp", label: "En contexto" }
    ],
    price: 39500,
    pillFeatures: [
      { label: "Eje intestino-cerebro", icon: "sparkles" },
      { label: "5B UFC", icon: "shield" },
      { label: "100% natural", icon: "leaf" },
      { label: "Vegano", icon: "heart" }
    ]
  },
  {
    slug: "belleza",
    index: 8,
    name: "Belleza",
    tagline: "Brillá desde adentro",
    shortClaim: "Piel, pelo y uñas",
    longClaim:
      "Biotina + colágeno + ácido hialurónico. Glow real desde adentro: más elasticidad en la piel, pelo más fuerte y uñas que crecen.",
    description:
      "Belleza no es una promesa de marketing. Biotina (B7) en dosis terapéutica para queratina, colágeno hidrolizado tipo I y III para elasticidad y firmeza, y ácido hialurónico de bajo peso molecular para hidratación profunda. Tomalas todos los días durante al menos 12 semanas (el ciclo capilar es lento) y vas a notar el glow. Piel más firme, pelo más fuerte, uñas que dejaron de partirse.",
    ingredients: ["Biotina", "Colágeno hidrolizado", "Ácido hialurónico"],
    ingredientsDetail: [
      "5000 mcg de Biotina (B7)",
      "1000 mg de colágeno hidrolizado (tipo I y III)",
      "120 mg de ácido hialurónico de bajo peso molecular",
      "Endulzado con pectina + jugo de sandía",
      "Saborizado con extracto natural de sandía y rosas",
      "Color natural de remolacha"
    ],
    certifications: ["ANMAT autorizado", "Sin gluten", "Sin azúcar agregada", "Hecho en Argentina"],
    nutrition: COMMON_NUTRITION,
    benefits: ["Glow piel", "Pelo fuerte", "Uñas firmes"],
    flavor: "Sandía y rosas",
    daily: "2 gomitas / día",
    bgColor: "#FF4DA1",
    textColor: "#1B0010",
    accentColor: "#FFD7E9",
    pouch: "/products/08-belleza.webp",
    background: "/backgrounds/08-belleza.webp",
    gallery: [
      { src: "/products/08-belleza.webp", label: "Frente" },
      { src: "/products/08-belleza-back.webp", label: "Atrás" },
      { src: "/products/08-belleza-gummies.webp", label: "Gomitas" },
      { src: "/products/08-belleza-scene.webp", label: "En contexto" }
    ],
    price: 39500,
    pillFeatures: [
      { label: "Colágeno + biotina", icon: "sparkles" },
      { label: "Ác. hialurónico", icon: "shield" },
      { label: "Glow real", icon: "heart" },
      { label: "100% natural", icon: "leaf" }
    ]
  },
  {
    slug: "longevidad",
    index: 9,
    name: "Longevidad",
    tagline: "Bienestar a largo plazo",
    shortClaim: "Antiage celular",
    longClaim:
      "Resveratrol, CoQ10 y blend de antioxidantes para protección celular y energía mitocondrial. Tu mejor versión a los 80.",
    description:
      "Longevidad es nuestra apuesta más ambiciosa. Resveratrol (el polifenol del vino tinto, sin el alcohol), CoQ10 — la chispa de tus mitocondrias que se reduce con la edad — y un blend de antioxidantes que combaten estrés oxidativo. No vas a sentir nada los primeros meses, pero a los 60 años vas a estar agradecida de haber empezado a los 30.",
    ingredients: ["Resveratrol", "CoQ10", "Antioxidantes"],
    ingredientsDetail: [
      "200 mg de Trans-resveratrol",
      "100 mg de CoQ10 (ubiquinona)",
      "Blend antioxidante: astaxantina + PQQ + selenio",
      "Endulzado con pectina + jugo de manzana verde",
      "Saborizado con extracto natural de manzana",
      "Color natural de espirulina"
    ],
    certifications: ["ANMAT autorizado", "Vegano", "Sin gluten", "Sin azúcar agregada", "Hecho en Argentina"],
    nutrition: COMMON_NUTRITION,
    benefits: ["Antiage", "Energía celular", "Protección oxidativa"],
    flavor: "Manzana verde",
    daily: "2 gomitas / día",
    bgColor: "#1F8A8A",
    textColor: "#F0FFFC",
    accentColor: "#FFD66F",
    pouch: "/products/09-longevidad.webp",
    background: "/backgrounds/09-longevidad.webp",
    gallery: [
      { src: "/products/09-longevidad.webp", label: "Frente" },
      { src: "/products/09-longevidad-back.webp", label: "Atrás" },
      { src: "/products/09-longevidad-gummies.webp", label: "Gomitas" },
      { src: "/products/09-longevidad-scene.webp", label: "En contexto" }
    ],
    price: 39500,
    pillFeatures: [
      { label: "Antiage celular", icon: "sparkles" },
      { label: "Mitocondrias", icon: "shield" },
      { label: "Antioxidante", icon: "leaf" },
      { label: "Vegano", icon: "heart" }
    ]
  },
  {
    slug: "mood",
    index: 10,
    name: "Mood",
    tagline: "Buen humor todos los días",
    shortClaim: "Soporte emocional",
    longClaim:
      "Affron® (azafrán clínico) + ashwagandha + rhodiola para esos días grises. Mejor humor, motivación y resiliencia emocional.",
    description:
      "Mood usa Affron®, un extracto patentado de azafrán con 7 ensayos clínicos randomizados que muestran efectos comparables a antidepresivos suaves para casos leves a moderados (sin los efectos secundarios). Sumamos ashwagandha para bajar cortisol y rhodiola para resiliencia al estrés. No reemplaza un tratamiento médico — pero sí es un soporte real para esos días en los que algo no termina de arrancar.",
    ingredients: ["Affron® (azafrán)", "Ashwagandha", "Rhodiola"],
    ingredientsDetail: [
      "28 mg de Affron® (extracto de azafrán estandarizado)",
      "250 mg de Ashwagandha KSM-66",
      "200 mg de Rhodiola rosea (3% rosavinas)",
      "Endulzado con pectina + jugo de durazno",
      "Saborizado con extracto natural de durazno",
      "Color natural de cúrcuma"
    ],
    certifications: ["ANMAT autorizado", "Vegano", "Sin gluten", "Sin azúcar agregada", "Hecho en Argentina"],
    nutrition: COMMON_NUTRITION,
    benefits: ["Mejor humor", "Antiansiedad", "Resiliencia"],
    flavor: "Durazno",
    daily: "1-2 gomitas / día",
    bgColor: "#FFB36B",
    textColor: "#1B0E00",
    accentColor: "#FF7AB8",
    pouch: "/products/10-mood.webp",
    background: "/backgrounds/10-mood.webp",
    gallery: [
      { src: "/products/10-mood.webp", label: "Frente" },
      { src: "/products/10-mood-back.webp", label: "Atrás" },
      { src: "/products/10-mood-gummies.webp", label: "Gomitas" },
      { src: "/products/10-mood-scene.webp", label: "En contexto" }
    ],
    price: 39500,
    pillFeatures: [
      { label: "Affron® clínico", icon: "sparkles" },
      { label: "Sin efectos 2°", icon: "shield" },
      { label: "Adaptógenos", icon: "leaf" },
      { label: "Vegano", icon: "heart" }
    ]
  }
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug) ?? products[0];

export const getNeighbors = (slug: string) => {
  const idx = products.findIndex((p) => p.slug === slug);
  const len = products.length;
  return {
    prev: products[(idx - 1 + len) % len],
    next: products[(idx + 1) % len]
  };
};
