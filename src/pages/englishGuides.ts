import type { SeoArticle } from "./SeoArticlePage";
import {
  v60Article,
  frenchPressArticle,
  ratiosGuideArticle,
  aeropressRecipeArticle,
} from "./articles";

function guide(
  source: SeoArticle,
  path: string,
  title: string,
  intro: string,
  details: string[][],
  sections: string[][],
): SeoArticle {
  return {
    path,
    title,
    intro,
    description: intro,
    kicker: path.startsWith("/recipes") ? "Recipe" : "Guide",
    datePublished: source.datePublished,
    dateModified: source.dateModified,
    authorId: source.authorId,
    bylinePrefix: "By",
    details: details.map(([label, value]) => ({ label, value })),
    sections: sections.map(([heading, ...body]) => ({ title: heading, body })),
    relatedCalculator: {
      href: "/coffee-to-water-ratio-calculator",
      body: "Brewing a different amount? Enter the weight of your coffee or water to scale the recipe.",
      label: "Open the calculator",
    },
    ctaTitle: "Get a cue for each step",
    ctaBody:
      "Ritual Café guides you through the recipe with a timer, sound and vibration.",
    ctaLabel: "Download Ritual Café",
  };
}
export const englishGuides = [
  guide(
    v60Article,
    "/recipes/v60",
    "A clear, balanced V60 at home",
    "Start with 20 g of coffee and 320 g of water for a clean, sweet cup. Keep your pours consistent so you can adjust the grind by taste.",
    [
      ["Method", "V60"],
      ["Ratio", "1:16"],
      ["Time", "2:45–3:15"],
      ["Grind", "Medium-fine"],
    ],
    [
      [
        "Prepare the filter",
        "Set a paper filter in the dripper over a heatproof mug or server. Rinse with hot water and discard the rinse water. Heat fresh water to 92–96 °C, using the higher end for lighter roasts.",
      ],
      [
        "Wet the grounds",
        "Grind 20 g of coffee a little coarser than table salt. Level the bed and zero the scale. Start a timer and pour 50 g in 10–15 seconds. Wait until 0:40. This pause lets gas escape from the coffee and is called the bloom.",
      ],
      [
        "Pour in stages",
        "From 0:40 to 1:10, pour in small circles until the scale reads 160 g. Keep the stream away from the paper. From 1:20 to 1:50, bring the total to 240 g.",
        "From 2:00 to 2:25, finish at 320 g. Swirl gently to level the grounds and let the water drain. Aim to finish between 2:45 and 3:15.",
      ],
      [
        "Adjust the next cup",
        "If the water ran through quickly and the cup tastes sour, grind finer. If it took over 3:40 and tastes bitter or dry, grind coarser. For more strength try 1:15, or 1:17 for a lighter cup.",
      ],
    ],
  ),
  guide(
    frenchPressArticle,
    "/recipes/french-press",
    "French press with less sediment",
    "Steep coarse grounds in hot water, then let the fines settle. A slow pour keeps the body of the coffee without stirring up the sediment.",
    [
      ["Method", "French press"],
      ["Ratio", "1:15"],
      ["Time", "4 min + rest"],
      ["Grind", "Coarse"],
    ],
    [
      [
        "Get ready",
        "Clean the mesh and glass to remove old oils. Weigh 30 g of coffee and grind it to the texture of sea salt. Heat 450 g of water to 92–95 °C. Use the cooler end for dark roasts.",
      ],
      [
        "Steep for four minutes",
        "Start your timer. Pour in all 450 g, wetting every patch of coffee. Put the lid on with the plunger up and leave the grounds to steep.",
      ],
      [
        "Let the coffee settle",
        "At 4:00, lift the lid and gently break the crust with a spoon. Skim off floating grounds and foam. Wait another 4–6 minutes for fine particles to sink.",
      ],
      [
        "Serve slowly",
        "Lower the mesh just to the surface. Pour all the coffee slowly into a separate vessel. Stop before the sediment reaches the spout.",
        "If the cup is gritty or bitter, try a coarser grind. If it tastes thin and sour, grind a little finer. Keep the water weight and timing steady.",
      ],
    ],
  ),
  guide(
    ratiosGuideArticle,
    "/guides/ratios",
    "Coffee ratios and grind size",
    "Learn how much water to use and how to adjust your grinder when coffee tastes sour, bitter or weak.",
    [
      ["Starting ratio", "1:16"],
      ["Coffee", "20 g"],
      ["Water", "320 g"],
      ["Adjust", "Grind"],
    ],
    [
      [
        "Read a ratio",
        "A ratio of 1:16 means 16 grams of water for every gram of coffee. Multiply 20 g by 16 to get 320 g of water. To work backwards, divide the water weight by 16.",
      ],
      [
        "Choose a starting point",
        "Start with 1:15 for French press, 15 g of coffee and 230 g of water for AeroPress, or 1:16 for V60. For a lighter drink try 1:17. Keep a record of the weights so you can repeat the cup.",
      ],
      [
        "Match the grind to your brewer",
        "A finer grind exposes more coffee to water and slows drainage through a paper filter. Start medium-fine for a V60 and coarse for a French press.",
      ],
      [
        "Use taste as a guide",
        "A sharp, thin cup may be under-extracted. Try grinding finer or increasing contact time. A dry, bitter finish may mean too much has dissolved. Try grinding coarser or shortening the brew.",
        "Change one thing at a time. When scaling up, keep the ratio and check the drawdown time because a deeper bed may drain more slowly.",
      ],
    ],
  ),
  aeropressRecipeArticle,
];
