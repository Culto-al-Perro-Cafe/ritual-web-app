import { posthog } from "../lib/posthog";
export default function Stores({
  en,
  primary = false,
  qr = false,
}: {
  en: boolean;
  primary?: boolean;
  qr?: boolean;
}) {
  return (
    <div className="store-options" id={primary ? "download" : undefined}>
      <div className="stores">
        <a
          href="https://apps.apple.com/us/app/ritual-caf%C3%A9/id6764177904"
          onClick={() =>
            posthog.capture("app store download clicked", { platform: "ios" })
          }
        >
          <img
            alt={en ? "Download on the App Store" : "Descargar en App Store"}
            src={en ? "/stores/apple-en-us.svg" : "/stores/apple-es-mx.svg"}
          />
        </a>
        <a
          href="https://play.google.com/store/apps/details?id=cafe.perro.ritualcafe"
          onClick={() =>
            posthog.capture("google play download clicked", {
              platform: "android",
            })
          }
        >
          <img
            alt={en ? "Get it on Google Play" : "Descargar en Google Play"}
            src={en ? "/stores/play-en.png" : "/stores/play-es-419.png"}
          />
        </a>
      </div>
      {qr && (
        <figure className="phone-transfer">
          <img
            width="111"
            height="111"
            loading="lazy"
            alt={
              en
                ? "Ritual Café download QR code"
                : "Código QR para descargar Ritual Café"
            }
            src={en ? "/stores/download-en.svg" : "/stores/download-es.svg"}
          />
          <figcaption>
            {en
              ? "Scan with your phone to choose your store."
              : "Escanea con tu celular para elegir tu tienda."}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
