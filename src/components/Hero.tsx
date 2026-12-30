import { useRef, useState } from "react";
import { FiPlayCircle, FiX } from "react-icons/fi";
import dial from "../../assets/plates/dial.png";
import Header from "./Header";
import { posthog } from "../lib/posthog";
import "./timer.css";

import Stores from "./Stores";
export default function Hero({ en = false }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const demo = en ? "See how it works" : "Ver cómo funciona";
  return (
    <section className="timer">
      <Header path={en ? "/en" : "/"} locale={en ? "en" : "es"} />
      <div className="promise" lang={en ? "en" : "es"}>
        <h1>
          {en ? (
            <>
              Coffee <br />
              made <br />
              simple.
            </>
          ) : (
            <>
              Prepara <br />
              café <br className="mobile-break" />
              sin <br />
              batallar.
            </>
          )}
        </h1>
        <p>
          {en
            ? "Ritual Café signals when to pour and when to wait with sound and vibration."
            : "Ritual Café te avisa con sonido y vibración cuándo verter el agua y cuándo esperar."}
        </p>
        <Stores en={en} primary />
        <div className="brew-actions">
          <button
            className="demo"
            onClick={() => {
              setPlaying(true);
              dialog.current?.showModal();
              posthog.capture("video modal opened");
            }}
          >
            <FiPlayCircle />
            <span>{demo}</span>
          </button>
          <a
            className="underline"
            href={
              en
                ? "/coffee-to-water-ratio-calculator"
                : "/calculadora-cafe-agua"
            }
          >
            {en ? "Calculator" : "Calculadora"}
          </a>
        </div>
      </div>
      <div className="dial">
        <img src={dial} alt="V60" />
        <b>00:30</b>
        <span>{en ? "Bloom" : "Preinfusión"}</span>
      </div>
      <dialog
        ref={dialog}
        aria-label={demo}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onClose={() => {
          setPlaying(false);
          posthog.capture("video modal closed");
        }}
      >
        <div className="video-actions">
          <a
            className="underline"
            href="https://www.youtube.com/watch?v=2714eo4hbTk"
            target="_blank"
            rel="noopener noreferrer"
          >
            {en ? "Watch on YouTube" : "Ver en YouTube"}
          </a>
          <button
            aria-label={en ? "Close" : "Cerrar"}
            onClick={() => dialog.current?.close()}
          >
            <FiX />
          </button>
        </div>
        {playing && (
          <iframe
            title={demo}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            src="https://www.youtube.com/embed/2714eo4hbTk?autoplay=1&rel=0"
          />
        )}
        <p>
          {en
            ? "Sound and vibration tell you when to pour and when to wait."
            : "El sonido y la vibración te indican cuándo verter y cuándo esperar."}
        </p>
      </dialog>
    </section>
  );
}
