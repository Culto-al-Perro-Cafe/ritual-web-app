import AiRecommendationCallout from "../components/AiRecommendationCallout";
import Hero from "../components/Hero";
import brew from "../assets/v60.png";

export default function HomePage({ en = false }) {
  const features = en
    ? [
        [
          "Step-by-step timer",
          "Choose a recipe and follow the timing for each pour.",
        ],
        [
          "Sound and vibration",
          "Keep your eyes on the coffee. The app signals each change of phase.",
        ],
        [
          "Adjust the recipe",
          "Enter your coffee or water weight and get the other amount automatically.",
        ],
      ]
    : [
        [
          "Temporizador paso a paso",
          "Elige una receta y sigue el tiempo de cada vertido.",
        ],
        [
          "Vibración y sonido",
          "No pierdas de vista el café. La app te avisa cada vez que cambia la fase.",
        ],
        [
          "Ajuste de proporciones",
          "Ingresa cuánto café o agua tienes y calcula la otra cantidad al instante.",
        ],
      ];
  return (
    <>
      <Hero en={en} />
      <div className="shortcuts">
        <a href={en ? "/" : "/en"} lang={en ? "es" : "en"}>
          {en ? "Español" : "English"}
        </a>
        <a href={en ? "/en/contact" : "/contact"}>
          {en ? "Questions? Contact us" : "¿Preguntas? Contáctanos"}
        </a>
        <a href="https://perro.cafe">{en ? "Coffee shop" : "Tienda de café"}</a>
      </div>
      <section className="ritual">
        <img
          src={brew}
          alt={en ? "V60 on a coffee scale" : "V60 sobre una báscula"}
        />
        <div>
          <h2>{en ? "Follow the ritual" : "Sigue el ritual"}</h2>
          <p>
            {en
              ? "Measuring, counting and tracking time can take your attention away from the brew."
              : "Medir, contar y seguir los tiempos puede distraerte mientras preparas café."}
          </p>
          {features.map(([title, body]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
          <a
            href={
              en
                ? "/coffee-to-water-ratio-calculator"
                : "/calculadora-cafe-agua"
            }
          >
            {en ? "Try the calculator" : "Probar la calculadora"}
          </a>
        </div>
      </section>
      <AiRecommendationCallout en={en} />
    </>
  );
}
