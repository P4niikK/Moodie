export type Review = {
  name: string;
  city: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string; // ISO yyyy-mm-dd
  title: string;
  body: string;
  verified: boolean;
};

export const reviewsBySlug: Record<string, Review[]> = {
  calma: [
    {
      name: "Sofía R.",
      city: "Palermo, CABA",
      rating: 5,
      date: "2026-04-22",
      title: "Adiós clonazepam",
      body: "Vengo de 3 años con clonazepam para dormir y la ashwagandha en dosis reales se nota. Tomo 2 a las 8 de la noche y a las 11 ya estoy lista. Cero pesadez a la mañana.",
      verified: true
    },
    {
      name: "Lucía F.",
      city: "Rosario",
      rating: 5,
      date: "2026-04-15",
      title: "Mi presentación de tesis fue otra historia",
      body: "Las recomendó mi nutricionista. Las tomé toda la semana antes de defender la tesis. Pude dormir, pude concentrarme y no tuve el ataque de ansiedad que esperaba.",
      verified: true
    },
    {
      name: "Martina P.",
      city: "Mar del Plata",
      rating: 4,
      date: "2026-03-30",
      title: "Buenas, pero llegan en 2-3 semanas",
      body: "Funcionan, sin dudas. El sabor frutos del bosque es rico. Sacan una estrella porque tardaron en llegar a Mar del Plata más de lo que decía la web.",
      verified: true
    },
    {
      name: "Agustina B.",
      city: "Mendoza",
      rating: 5,
      date: "2026-03-18",
      title: "Por fin algo que funciona",
      body: "Probé ashwagandha en cápsulas antes y siempre me olvidaba de tomarla. En gomita es un ritual rico y ya no me lo salto. A las 3 semanas mi pareja me dijo 'te noto más tranquila'.",
      verified: true
    }
  ],

  energia: [
    {
      name: "Tomás M.",
      city: "Córdoba Capital",
      rating: 5,
      date: "2026-04-28",
      title: "Cambié 4 cafés por 2 Moodie",
      body: "Trabajo en programación 8hs por día. Antes tomaba 4 cafés y a la tarde me caía. Ahora 2 gomitas a la mañana y aguanto todo el día sin el bajón ni la ansiedad del café.",
      verified: true
    },
    {
      name: "Mateo F.",
      city: "Rosario",
      rating: 5,
      date: "2026-04-12",
      title: "Las llevo al gym",
      body: "Sabor naranja maracuyá brutal. Las tomo 30 min antes de entrenar y rindo igual que con pre-workout, sin el picor en la cara ni la tachicardia. Probé varias marcas, estas son top.",
      verified: true
    },
    {
      name: "Camila S.",
      city: "Belgrano, CABA",
      rating: 5,
      date: "2026-03-25",
      title: "Para días imposibles",
      body: "Soy mamá de un bebé de 8 meses, duermo 5 horas máximo. Las gomitas Energía me salvan en los días que tengo reunión a las 9am. Energía limpia, sin temblores.",
      verified: true
    },
    {
      name: "Ignacio L.",
      city: "Bahía Blanca",
      rating: 4,
      date: "2026-03-10",
      title: "Funciona, pero personalmente prefiero el café",
      body: "Como producto está perfecto y el guaraná se siente. Pero después de años con café, el ritual del café es algo que no voy a soltar. Ojo, para días sin café son una opción real.",
      verified: false
    }
  ],

  enfoque: [
    {
      name: "Julián D.",
      city: "Vicente López",
      rating: 5,
      date: "2026-05-02",
      title: "Modo flow desbloqueado",
      body: "Estudio para el examen de la facultad y antes me distraía cada 5 minutos. Con Enfoque a la mañana entro en sesiones de 2hs sin levantarme. La L-teanina + cafeína es real.",
      verified: true
    },
    {
      name: "Florencia M.",
      city: "San Telmo, CABA",
      rating: 5,
      date: "2026-04-20",
      title: "Para diseñadoras: SÍ",
      body: "Trabajo en Figma 6hs por día. Antes mi cerebro se cocinaba a las 4 horas. Con Enfoque puedo hacer una jornada completa sin saturarme. Sabor limón menta súper fresco.",
      verified: true
    },
    {
      name: "Federico A.",
      city: "Tigre",
      rating: 4,
      date: "2026-04-05",
      title: "Excelente para la mañana",
      body: "Tomo 2 a las 9am y duran hasta las 2 de la tarde tranquilas. A la tarde me cuesta más mantener el foco, así que considero combinar con Energía. Igual cumplen.",
      verified: true
    },
    {
      name: "Valentina R.",
      city: "Salta",
      rating: 5,
      date: "2026-03-22",
      title: "Las recomiendo a mis compañeros de oficina",
      body: "Ya llevamos 5 personas en la oficina suscriptas. Las usamos para los días de planning largo. Pedimos Pack x 6 entre todos y nos sale más barato. Top.",
      verified: true
    }
  ],

  nootropicos: [
    {
      name: "Diego P.",
      city: "Núñez, CABA",
      rating: 5,
      date: "2026-04-30",
      title: "Vale la espera",
      body: "Las primeras 3 semanas no sentí nada. Casi devuelvo el producto. Pero a las 6 semanas empecé a notar que me acordaba de nombres, fechas, cosas que antes se me iban. Mi memoria mejoró notablemente.",
      verified: true
    },
    {
      name: "Carolina V.",
      city: "Caballito, CABA",
      rating: 5,
      date: "2026-04-08",
      title: "Lion's Mane real",
      body: "Investigué mucho sobre nootrópicos antes de comprar. Lion's Mane en dosis 500mg + Bacopa estandarizada + Ginkgo es un stack premium. Lo que cobran está alineado al mercado internacional.",
      verified: true
    },
    {
      name: "Andrés K.",
      city: "Adrogué",
      rating: 4,
      date: "2026-03-15",
      title: "Sabor uva está OK, no perfecto",
      body: "El efecto es real, lo recomiendo. El sabor uva cassis a algunos les puede resultar fuerte. A mí me gusta pero entiendo que no es para todos. La gomita en sí tiene buena textura.",
      verified: true
    },
    {
      name: "Mariana E.",
      city: "Resistencia",
      rating: 5,
      date: "2026-02-28",
      title: "Para profesionales que necesitan rendir a largo plazo",
      body: "Soy abogada y leo todo el día. Llevo 4 meses con Nootrópicos. La diferencia se siente cuando tengo que armar un alegato y recuerdo precedentes que estudié hace años.",
      verified: true
    }
  ],

  sueno: [
    {
      name: "Paula G.",
      city: "Recoleta, CABA",
      rating: 5,
      date: "2026-05-06",
      title: "Sin resaca",
      body: "Probé melatonina farmacéutica de 5mg y me dejaba zombie a la mañana. La dosis baja de Moodie (0.5mg) es la correcta. Me duermo en 20 minutos y me levanto fresca.",
      verified: true
    },
    {
      name: "Esteban C.",
      city: "Olivos",
      rating: 5,
      date: "2026-04-18",
      title: "La pasiflora hace la diferencia",
      body: "Los suplementos de sueño que probé antes tenían solo melatonina. La combinación con magnesio bisglicinato y pasiflora es lo que hace que el sueño sea PROFUNDO, no solo rápido.",
      verified: true
    },
    {
      name: "Romina T.",
      city: "Tucumán",
      rating: 4,
      date: "2026-03-29",
      title: "Bueno pero personalizá la dosis",
      body: "Para mí 1 gomita alcanza, 2 me dejaba muy dormida. Probá con 1 primero. Y no las uses todas las noches, ahí pierden efecto. Yo las uso 4-5 veces por semana.",
      verified: true
    },
    {
      name: "Hernán B.",
      city: "Quilmes",
      rating: 5,
      date: "2026-03-11",
      title: "Después de meses sin dormir bien",
      body: "Estaba durmiendo 4-5 horas por noche por estrés del laburo. Las primeras 3 noches con Sueño dormí 8 horas seguidas. Es una herramienta más, no la solución total, pero ayuda mucho.",
      verified: true
    }
  ],

  inmune: [
    {
      name: "Carla M.",
      city: "Villa Crespo, CABA",
      rating: 5,
      date: "2026-05-08",
      title: "Atravesé el invierno sin resfriarme",
      body: "Por primera vez en años pasé un cambio de estación sin caer en gripe. Las tomo desde marzo todos los días. Mis dos hijos se enfermaron tres veces, yo cero.",
      verified: true
    },
    {
      name: "Lautaro F.",
      city: "Berazategui",
      rating: 5,
      date: "2026-04-26",
      title: "El zinc en picolinato se nota",
      body: "Trabajo en el subte (mucha gente, mucho microbio). Antes me agarraba todo. Con Inmune ya llevo 4 meses sin perder días de trabajo. El zinc picolinato es la forma más biodisponible y se siente.",
      verified: true
    },
    {
      name: "Yamila R.",
      city: "Santa Fe Capital",
      rating: 4,
      date: "2026-03-19",
      title: "Buen sabor, buena fórmula",
      body: "Saúco + vitamina C + zinc en dosis terapéutica. La fórmula está bien armada. Le pongo 4 estrellas porque me gustaría que vinieran 45 gomitas en lugar de 30 para hacer rendir más cada bolsa.",
      verified: true
    },
    {
      name: "Marcelo D.",
      city: "Avellaneda",
      rating: 5,
      date: "2026-02-22",
      title: "Para cuando viene un resfrío",
      body: "Cuando siento que algo se está viniendo, tomo 4 gomitas el primer día y al día siguiente ya estoy mejor. Vitamina C 1000% del VD hace el trabajo.",
      verified: true
    }
  ],

  "gut-brain": [
    {
      name: "Antonella Z.",
      city: "Belgrano, CABA",
      rating: 5,
      date: "2026-05-04",
      title: "Mi panza me lo agradece",
      body: "Tengo SII (síndrome de intestino irritable) hace años. Probé un montón de probióticos. Las 5 cepas de Moodie en 5B UFC son posta. A las 2 semanas mi hinchazón bajó 70%.",
      verified: true
    },
    {
      name: "Bruno O.",
      city: "La Plata",
      rating: 5,
      date: "2026-04-14",
      title: "Eje intestino-cerebro real",
      body: "No solo mejoró mi digestión, también mi ánimo. La conexión gut-brain es real. La microbiota produce el 90% de tu serotonina y esto se nota cuando empezás a cuidarla.",
      verified: true
    },
    {
      name: "Pilar G.",
      city: "Recoleta, CABA",
      rating: 4,
      date: "2026-03-28",
      title: "Sabor frutilla está bueno",
      body: "Las gomitas son ricas, fácil de incorporar al ritual de la mañana. El efecto digestivo lo noté a la semana. Hubiera preferido un poco menos dulce pero entiendo que es difícil.",
      verified: true
    },
    {
      name: "Sebastián P.",
      city: "Pilar",
      rating: 5,
      date: "2026-03-06",
      title: "Recomendado por mi nutricionista",
      body: "Mi nutricionista me lo recomendó cuando arrancamos a trabajar el eje gut-brain. La diferencia con los probióticos de farmacia es que las cepas son específicas y las dosis están bien.",
      verified: true
    }
  ],

  belleza: [
    {
      name: "Camila B.",
      city: "Mendoza",
      rating: 5,
      date: "2026-05-10",
      title: "A los 3 meses el cambio se vio",
      body: "Tomé colágeno en polvo durante años, dejé porque era un quilombo. En gomita tomo 2 todos los días sin falta. A los 3 meses noté piel más firme, uñas más fuertes, pelo con brillo.",
      verified: true
    },
    {
      name: "Julieta N.",
      city: "Almagro, CABA",
      rating: 5,
      date: "2026-04-21",
      title: "Glow real",
      body: "Tengo 38 y mi piel empezaba a perder elasticidad. Con biotina + colágeno + ácido hialurónico la diferencia es notable. Mi dermatóloga me preguntó qué estaba haciendo distinto.",
      verified: true
    },
    {
      name: "Renata S.",
      city: "Bariloche",
      rating: 4,
      date: "2026-03-31",
      title: "Buen producto, paciencia",
      body: "Los resultados llegan a los 2-3 meses, no antes. Si esperás cambios en 2 semanas vas a frustrarte. El sabor sandía rosas es muy rico, ese es un plus.",
      verified: true
    },
    {
      name: "María José L.",
      city: "Corrientes",
      rating: 5,
      date: "2026-03-08",
      title: "Mis uñas dejaron de partirse",
      body: "Llevo 4 meses suscripta. La diferencia más grande fue en las uñas: dejaron de partirse y crecen rápido. El pelo lo noté a los 5 meses por el ciclo capilar.",
      verified: true
    }
  ],

  longevidad: [
    {
      name: "Gustavo F.",
      city: "Palermo, CABA",
      rating: 5,
      date: "2026-04-29",
      title: "Inversión a futuro",
      body: "A los 42 empecé a tomar Longevidad. No espero sentir nada inmediato — es una apuesta a mi yo de 60+. Resveratrol + CoQ10 son los activos con más evidencia para mitocondrias.",
      verified: true
    },
    {
      name: "Adriana C.",
      city: "San Isidro",
      rating: 5,
      date: "2026-04-11",
      title: "Más energía sostenida",
      body: "Tengo 51 y empecé a notar cansancio que no entendía. Después de 6 semanas con Longevidad la energía mejoró notablemente. CoQ10 trabajando.",
      verified: true
    },
    {
      name: "Ernesto V.",
      city: "Mar del Plata",
      rating: 4,
      date: "2026-03-20",
      title: "Producto serio, precio acorde",
      body: "Las dosis son las terapéuticas reales. Resveratrol 200mg, CoQ10 100mg. Comprar esto en farmacia por separado sale más caro. La integración en una gomita es práctica.",
      verified: true
    },
    {
      name: "Lila G.",
      city: "Vicente López",
      rating: 5,
      date: "2026-02-14",
      title: "Mi suegra de 68 las toma",
      body: "Le regalé a mi suegra para el día de la madre. Las toma religiosamente. Me dice que se siente con más vitalidad y que duerme mejor. Yo también empecé.",
      verified: true
    }
  ],

  mood: [
    {
      name: "Belén C.",
      city: "Caballito, CABA",
      rating: 5,
      date: "2026-05-12",
      title: "Para los días grises",
      body: "No reemplaza mi terapia ni mi medicación, lo aclaro. Pero en los días normales que estoy media baja, el Affron® me ayuda a no caer en pozos. Los ensayos clínicos están y se nota.",
      verified: true
    },
    {
      name: "Tatiana M.",
      city: "Rosario",
      rating: 5,
      date: "2026-04-23",
      title: "Mejor humor sin notarlo de golpe",
      body: "Lo que más me gusta es que no es un cambio dramático. Es que después de 3 semanas mi pareja me dijo 'estás más liviana'. El azafrán + ashwagandha + rhodiola es un stack hermoso.",
      verified: true
    },
    {
      name: "Iván R.",
      city: "Florida, BsAs",
      rating: 5,
      date: "2026-04-02",
      title: "Para el invierno depresivo",
      body: "Soy de los que se baja anímicamente en otoño-invierno. Mood me ayuda a mantener la motivación para entrenar y socializar cuando me daría más ganas de quedarme en casa.",
      verified: true
    },
    {
      name: "Rocío D.",
      city: "Ushuaia",
      rating: 4,
      date: "2026-03-16",
      title: "Buen complemento",
      body: "Funciona como complemento a otras cosas (hacer ejercicio, dormir bien, terapia). Si esperás que la gomita haga todo el trabajo te vas a decepcionar. Si la sumás a un combo te ayuda.",
      verified: true
    }
  ]
};

export function getReviews(slug: string): Review[] {
  return reviewsBySlug[slug] ?? [];
}

export function getStats(slug: string) {
  const reviews = getReviews(slug);
  const count = reviews.length;
  if (count === 0) {
    return { count: 0, average: 0, distribution: [0, 0, 0, 0, 0] };
  }
  const sum = reviews.reduce((a, r) => a + r.rating, 0);
  const average = sum / count;
  const distribution = [5, 4, 3, 2, 1].map(
    (n) => reviews.filter((r) => r.rating === n).length
  );
  return { count, average, distribution };
}
