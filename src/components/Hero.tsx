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
        <button
          aria-label={en ? "Close" : "Cerrar"}
          onClick={() => dialog.current?.close()}
        >
          <FiX />
        </button>
        {playing && (
          <iframe
            title={demo}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            src="https://www.youtube.com/embed/2714eo4hbTk?autoplay=1&rel=0"
          />
        )}
      </dialog>
    </section>
  );
}
