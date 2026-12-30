const sections = [
  {
    title: "1. Información que recopilamos",
    body: "Ritual Café no recopila, almacena ni solicita datos personales. No necesitas crear una cuenta, iniciar sesión ni compartir información como nombre, correo electrónico, ubicación o datos de contacto para usar la app.",
  },
  {
    title: "2. Uso local de la app",
    body: "Las funciones de preparación de café, como tiempos, pasos, proporciones o preferencias de uso, están pensadas para ejecutarse de forma local en tu dispositivo. Ritual Café no transmite esta información a servidores propios.",
  },
  {
    title: "3. Analítica, rastreo y publicidad",
    body: "Ritual Café usa TelemetryDeck para obtener analítica básica y respetuosa de la privacidad. Estos datos nos ayudan a entender el uso general de la app y mejorarla, pero no se usan para identificarte como persona. Ritual Café no usa rastreo publicitario, no crea perfiles para anuncios y no vende ni renta información personal.",
  },
  {
    title: "4. Servicios de terceros",
    body: "TelemetryDeck es el proveedor externo que usamos para analítica. La app no comparte datos personales con fines publicitarios. Si en el futuro se incorpora otra función que requiera servicios de terceros o recopilación de información, esta política se actualizará antes de activar esa función.",
  },
  {
    title: "5. Menores de edad",
    body: "Ritual Café no está diseñada para recopilar información de menores de edad y no solicita datos personales de ninguna persona usuaria.",
  },
  {
    title: "6. Cambios a esta política",
    body: "Podemos actualizar esta política para reflejar cambios en la app o en requisitos legales. La versión vigente siempre estará disponible en esta página.",
  },
];

export default function PrivacyPolicy({ en = false }) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-xl space-y-10">
      <div className="space-y-4 border-b-3 border-ink pb-8">
        <p className="font-label-bold text-label-bold uppercase text-brand-roast">
          {en
            ? "Last updated May 7, 2026"
            : "Última actualización: 7 de mayo de 2026"}
        </p>
        <h1 className="font-h1 text-[48px] md:text-[64px] leading-none uppercase text-ink">
          {en ? "Privacy policy" : "Política de Privacidad"}
        </h1>
        <p className="font-body-lg text-body-lg text-ink">
          {en
            ? "This policy explains how Ritual Café handles information and protects your privacy in the app."
            : "En Ritual Café respetamos tu privacidad. Esta política explica de forma clara qué información manejamos y cómo protegemos tu experiencia dentro de la app."}
        </p>
      </div>

      <div className="space-y-8">
        {(en
          ? [
              {
                title: "1. Information we collect",
                body: "Ritual Café does not collect, store or request personal data. You do not need to sign up, log in or share your name, email, location or contact information to use the app.",
              },
              {
                title: "2. Local use",
                body: "Brewing times, steps, ratios and preferences are designed to run locally on your device. Ritual Café does not send this information to its servers.",
              },
              {
                title: "3. Analytics, tracking and advertising",
                body: "Ritual Café uses TelemetryDeck for basic privacy-friendly analytics to understand app usage and improve it. This data is not used to identify you. Ritual Café does not track you for advertising, create advertising profiles or sell or rent personal information.",
              },
              {
                title: "4. Third parties",
                body: "TelemetryDeck provides analytics. The app does not share personal information for advertising. If we add features that require third-party services or data collection, we will update this policy before enabling them.",
              },
              {
                title: "5. Children",
                body: "Ritual Café is not designed to collect information from children and does not request personal data from any user.",
              },
              {
                title: "6. Policy updates",
                body: "We may update this policy to reflect changes in the app or legal requirements. The current version will always be available here.",
              },
            ]
          : sections
        ).map((section) => (
          <article className="space-y-3" key={section.title}>
            <h2 className="font-h3 text-h3 text-ink">{section.title}</h2>
            <p className="font-body-md text-body-md text-ink">{section.body}</p>
          </article>
        ))}
      </div>

      <div className="bg-brand-sand border-2 border-ink shadow-hard p-6 space-y-3">
        <h2 className="font-h3 text-h3 text-ink">
          {en ? "Contact" : "Contacto"}
        </h2>
        <p className="font-body-md text-body-md text-ink">
          {en
            ? "Questions about this privacy policy? "
            : "¿Tienes dudas sobre esta política de privacidad? "}
          <a
            className="underline font-bold"
            href={en ? "/en/contact" : "/contact"}
          >
            {en ? "Contact Ritual Café" : "Contacta a Ritual Café"}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
