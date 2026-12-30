import { absoluteUrl } from "./site";
import {
  faqPageSchema,
  softwareApplicationSchema,
  webPageSchema,
} from "./schema";

export type CoffeeBrewingAppLocale = "en" | "es";

type FaqGroup = {
  topic: string;
  questions: { question: string; answer: string }[];
};

export type CoffeeBrewingAppContent = {
  lang: CoffeeBrewingAppLocale;
  path: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  keywords: string[];
  hero: { h1: string; subheadline: string };
  recipe: string;
  pours: [string, string, string][];
  journal: { title: string; note: string; next: string };
  faqTitle: string;
  groups: FaqGroup[];
};

export const coffeeBrewingAppContent: Record<
  CoffeeBrewingAppLocale,
  CoffeeBrewingAppContent
> = {
  en: {
    lang: "en",
    path: "/coffee-brewing-app",
    title: "Coffee Brewing App | Guided Brew Timer & Journal by Ritual Café",
    description:
      "Brew better coffee with Ritual Café. Follow guided V60, AeroPress, French press, and espresso recipes, track your brews, save favorites, and build a calmer coffee routine.",
    ogTitle: "Ritual Café — Guided Coffee Brewing App",
    ogDescription:
      "Choose a recipe, scale your coffee or water amount, follow a guided brew timer, and track every cup.",
    keywords: [
      "Coffee Brewing App",
      "Coffee Brew Journal",
      "Coffee Brewing Log",
      "Coffee Recipe Tracker",
      "Coffee Brew Timer",
      "V60 Timer App",
      "AeroPress Timer App",
      "Coffee Routine App",
      "Coffee Brewing Journal",
    ],
    hero: {
      h1: "Coffee Brewing App for Better Daily Brews",
      subheadline:
        "Choose a recipe, scale your coffee or water amount, and follow a calm guided timer for V60, AeroPress, French press, and espresso.",
    },
    recipe: "V60 Balanced",
    pours: [
      [
        "0:00",
        "41 g",
        "Wet the grounds from the center out and let them bloom.",
      ],
      ["0:45", "108 g", "Pour in small, steady circles."],
      ["1:39", "180 g", "Keep the stream away from the paper."],
      ["2:24", "240 g", "Finish pouring and let the coffee drain until 3:00."],
    ],
    journal: {
      title: "Keep a note for tomorrow",
      note: "A slower second pour made this cup sweeter.",
      next: "If it drains before 2:30, try one click finer.",
    },
    faqTitle: "Frequently asked questions",
    groups: [
      {
        topic: "Recipes and timing",
        questions: [
          {
            question: "How do I get started?",
            answer:
              "Select your brewer and enter either coffee or water weight. Ritual Café scales the recipe. Follow the sound and vibration cues for each step.",
          },
          {
            question: "How does the timer change by method?",
            answer:
              "For V60, the timer guides the bloom, pours and drawdown. AeroPress recipes can include stirring, steeping and pressing. For French press, follow the steep and rest times.",
          },
          {
            question: "Can I track espresso?",
            answer:
              "Yes. Track dose, yield and shot time, then save notes to compare shots.",
          },
        ],
      },
      {
        topic: "Brew journal",
        questions: [
          {
            question: "How do I repeat a good cup?",
            answer:
              "Save the brew with its recipe, amounts, timing and tasting notes. Mark it as a favorite to find it again.",
          },
          {
            question: "Can I keep a bean inventory?",
            answer:
              "The journal keeps your recipes and brew history. It does not track bean inventory.",
          },
        ],
      },
    ],
  },
  es: {
    lang: "es",
    path: "/es/app-para-preparar-cafe",
    title: "App para preparar café | Temporizador y diario de Ritual Café",
    description:
      "Prepara mejor café con Ritual Café. Sigue recetas guiadas para V60, AeroPress, prensa francesa y espresso, registra tus preparaciones y repite tus favoritas.",
    ogTitle: "Ritual Café — App guiada para preparar café",
    ogDescription:
      "Elige una receta, escala café o agua, sigue un temporizador guiado y registra cada taza.",
    keywords: [
      "App para preparar café",
      "Diario de café",
      "Bitácora de café",
      "Registro de preparación de café",
      "Temporizador de café",
      "Temporizador V60",
      "Temporizador AeroPress",
      "App de rutina de café",
      "Recetario de café",
    ],
    hero: {
      h1: "App para preparar mejor café todos los días",
      subheadline:
        "Elige una receta, escala la cantidad de café o agua y sigue un temporizador guiado para V60, AeroPress, prensa francesa y espresso.",
    },
    recipe: "V60 equilibrada",
    pours: [
      [
        "0:00",
        "41 g",
        "Moja el café desde el centro hacia afuera y deja que se expanda.",
      ],
      ["0:45", "108 g", "Vierte en círculos pequeños y constantes."],
      ["1:39", "180 g", "Mantén el chorro alejado del papel."],
      [
        "2:24",
        "240 g",
        "Termina de verter y deja filtrar hasta el minuto 3:00.",
      ],
    ],
    journal: {
      title: "Deja una nota para mañana",
      note: "El segundo vertido más lento le dio más dulzor a la taza.",
      next: "Si termina de filtrar antes de 2:30, prueba un punto más fino.",
    },
    faqTitle: "Preguntas frecuentes",
    groups: [
      {
        topic: "Recetas y tiempos",
        questions: [
          {
            question: "¿Cómo empiezo?",
            answer:
              "Elige tu método e ingresa el peso del café o del agua. Ritual Café ajusta las cantidades. Sigue los avisos de sonido y vibración en cada paso.",
          },
          {
            question: "¿Cómo cambia el temporizador según el método?",
            answer:
              "En V60 te guía por la preinfusión, los vertidos y el filtrado. En AeroPress puede indicar cuándo revolver, esperar y presionar. En prensa francesa te guía por la infusión y el reposo.",
          },
          {
            question: "¿Puedo registrar espresso?",
            answer:
              "Sí. Registra la dosis, el rendimiento y el tiempo de extracción. Guarda notas para comparar tus resultados.",
          },
        ],
      },
      {
        topic: "Diario de café",
        questions: [
          {
            question: "¿Cómo repito una taza que me gustó?",
            answer:
              "Guarda la preparación con su receta, cantidades, tiempos y notas de sabor. Márcala como favorita para encontrarla después.",
          },
          {
            question: "¿Puedo llevar un inventario de granos?",
            answer:
              "El diario guarda recetas y el historial de tus preparaciones. No lleva un inventario de granos.",
          },
        ],
      },
    ],
  },
};

export function coffeeBrewingAppJsonLd(locale: CoffeeBrewingAppLocale) {
  const content = coffeeBrewingAppContent[locale];
  const url = absoluteUrl(content.path);

  return [
    softwareApplicationSchema({
      name: "Ritual Cafe",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "iOS",
      inLanguage: content.lang,
      url,
      description: content.description,
      featureList: content.keywords,
      price: "0",
      priceCurrency: "USD",
    }),
    webPageSchema({
      name: content.title,
      url,
      inLanguage: content.lang,
      description: content.description,
      keywords: content.keywords,
    }),
    faqPageSchema(
      content.groups.flatMap((group) => group.questions),
      content.lang,
    ),
  ];
}
