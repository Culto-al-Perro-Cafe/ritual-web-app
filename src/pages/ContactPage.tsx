import { useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

type ContactStatus = "idle" | "success" | "error";

type ContactPayloadAttachment = {
  filename: string;
  mimeType: string;
  size: number;
  data: string;
};

type ContactPayload = {
  name: string;
  email: string;
  topic: string;
  message: string;
  attachments: ContactPayloadAttachment[];
};

type ContactResponse = {
  ok: boolean;
  message?: string;
};

const MAX_FILES = 5;
const MAX_FILE_SIZE_BYTES = 500 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/jpg"];

const ALLOWED_TOPICS = [
  "Feedback",
  "Pregunta",
  "Reporte de error",
  "Solicitud de ayuda",
  "Otro",
];

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const value = typeof reader.result === "string" ? reader.result : "";
      const [, base64] = value.split(",");
      resolve(base64 || "");
    };
    reader.onerror = () => reject(new Error("No se pudo leer el archivo"));
    reader.readAsDataURL(file);
  });
}

function isAllowedImage(file: File) {
  return ALLOWED_TYPES.includes(file.type);
}

export default function ContactPage({ en = false }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(ALLOWED_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [retry, setRetry] = useState(false);
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const isSubmitDisabled = useMemo(() => {
    return isSending || !name.trim() || !email.trim() || !message.trim();
  }, [isSending, name, email, message]);

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const errors = {
    name:
      touched.name && !name.trim()
        ? en
          ? "Enter your name."
          : "Escribe tu nombre."
        : null,
    email:
      touched.email && !email.trim()
        ? en
          ? "Enter your email address."
          : "Escribe tu correo electrónico."
        : null,
    message:
      touched.message && !message.trim()
        ? en
          ? "Write a message before sending."
          : "Escribe un mensaje antes de enviarlo."
        : null,
  };
  function resetForm() {
    setTouched({});
    setName("");
    setEmail("");
    setTopic(ALLOWED_TOPICS[0]);
    setMessage("");
    setFiles([]);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    const invalidType = selected.find((file) => !isAllowedImage(file));
    const oversizedFile = selected.find(
      (file) => file.size > MAX_FILE_SIZE_BYTES,
    );

    // A rejected replacement must never leave an earlier image queued.
    if (invalidType || oversizedFile || selected.length > MAX_FILES) {
      event.currentTarget.value = "";
      setFiles([]);
    }

    if (selected.length > MAX_FILES) {
      setStatus("error");
      setStatusMessage(
        en
          ? "Maximum number of images: " + MAX_FILES
          : `Puedes adjuntar un máximo de ${MAX_FILES} imágenes.`,
      );
      return;
    }

    if (invalidType) {
      setStatus("error");
      setStatusMessage(
        en
          ? "Choose JPG or PNG images."
          : "Solo se permiten imágenes JPG, JPEG o PNG.",
      );
      return;
    }

    if (oversizedFile) {
      setStatus("error");
      setStatusMessage(
        en
          ? "Each image must be 500 KB or smaller."
          : "Cada imagen debe pesar 500 KB o menos.",
      );
      return;
    }

    setStatus("idle");
    setStatusMessage("");
    setFiles(selected);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitDisabled) return;
    setIsSending(true);
    setRetry(false);
    setStatus("idle");
    setStatusMessage("");

    const invalidType = files.find((file) => !isAllowedImage(file));
    if (invalidType) {
      setIsSending(false);
      setStatus("error");
      setStatusMessage(
        en
          ? "Choose JPG or PNG images."
          : "Solo se permiten imágenes JPG, JPEG o PNG.",
      );
      return;
    }

    const oversizedFile = files.find((file) => file.size > MAX_FILE_SIZE_BYTES);
    if (oversizedFile) {
      setIsSending(false);
      setStatus("error");
      setStatusMessage(
        en
          ? "Each image must be 500 KB or smaller."
          : "Cada imagen debe pesar 500 KB o menos.",
      );
      return;
    }

    if (files.length > MAX_FILES) {
      setIsSending(false);
      setStatus("error");
      setStatusMessage(
        en
          ? "Maximum number of images: " + MAX_FILES
          : `Puedes adjuntar un máximo de ${MAX_FILES} imágenes.`,
      );
      return;
    }

    const form = event.currentTarget;
    try {
      const attachments = await Promise.all(
        files.map(async (file) => {
          const data = await fileToBase64(file);
          return {
            filename: file.name,
            mimeType: file.type || "image/jpeg",
            size: file.size,
            data,
          };
        }),
      );

      const payload: ContactPayload = {
        name: name.trim(),
        email: email.trim(),
        topic: topic.trim(),
        message: message.trim(),
        attachments,
      };

      const response = await fetch("/.netlify/functions/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const body = (await response.json()) as ContactResponse;
      if (!response.ok || !body.ok) {
        throw new Error(body.message ?? "No se pudo enviar el mensaje.");
      }

      setStatus("success");
      setStatusMessage(
        en
          ? "Thanks! We will get back to you soon."
          : "Gracias, te escribimos en cuanto podamos.",
      );
      resetForm();
      form.reset();
    } catch {
      setRetry(true);
      setStatus("error");
      setStatusMessage(
        en
          ? "Could not send your message. Check your connection and try again. Your draft is still here."
          : "No pudimos enviar tu mensaje. Revisa tu conexión y vuelve a intentarlo. Tu mensaje sigue aquí.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="max-w-4xl mx-auto px-6 py-xl">
      <div className="bg-brand-sand border-3 border-ink shadow-hard p-6 md:p-8">
        <h1 className="font-h1 text-[40px] md:text-[56px] leading-none uppercase text-ink mb-4">
          {en ? "Get in touch" : "Háblanos, te leemos"}
        </h1>
        <p className="font-body-lg text-body-lg text-ink max-w-2xl">
          {en ? (
            "Send us your feedback, questions or suggestions for Ritual Café."
          ) : (
            <>
              Si tienes feedback, preguntas o mejoras para Ritual Café, envíanos
              un mensaje. También puedes compartir hasta {MAX_FILES} fotos
              JPG/PNG de {MAX_FILE_SIZE_BYTES / 1024} KB máximo cada una.
            </>
          )}
        </p>

        <form className="mt-8" onSubmit={handleSubmit} aria-busy={isSending}>
          <fieldset className="space-y-5 min-w-0" disabled={isSending}>
            <div>
              <label
                className="mb-2 block font-label-bold text-label-bold uppercase"
                htmlFor="name"
              >
                {en ? "Name" : "Nombre"}
              </label>
              <input
                onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                id="name"
                type="text"
                required
                maxLength={120}
                className="w-full border-2 border-ink bg-brand-white px-4 py-3 font-body-md"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              {errors.name && (
                <p
                  id="name-error"
                  role="alert"
                  className="text-error font-bold"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                className="mb-2 block font-label-bold text-label-bold uppercase"
                htmlFor="email"
              >
                {en ? "Email" : "Correo"}
              </label>
              <input
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                id="email"
                type="email"
                required
                maxLength={240}
                className="w-full border-2 border-ink bg-brand-white px-4 py-3 font-body-md"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              {errors.email && (
                <p
                  id="email-error"
                  role="alert"
                  className="text-error font-bold"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                className="mb-2 block font-label-bold text-label-bold uppercase"
                htmlFor="topic"
              >
                {en ? "Message type" : "Tipo de mensaje"}
              </label>
              <select
                id="topic"
                className="w-full border-2 border-ink bg-brand-white px-4 py-3 font-body-md"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
              >
                {ALLOWED_TOPICS.map((item) => (
                  <option key={item} value={item}>
                    {en
                      ? [
                          "Feedback",
                          "Question",
                          "Bug report",
                          "Help request",
                          "Other",
                        ][ALLOWED_TOPICS.indexOf(item)]
                      : item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                className="mb-2 block font-label-bold text-label-bold uppercase"
                htmlFor="message"
              >
                {en ? "Message" : "Mensaje"}
              </label>
              <textarea
                onBlur={() =>
                  setTouched((prev) => ({ ...prev, message: true }))
                }
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                id="message"
                required
                rows={6}
                maxLength={5000}
                className="w-full border-2 border-ink bg-brand-white px-4 py-3 font-body-md"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
              {errors.message && (
                <p
                  id="message-error"
                  role="alert"
                  className="text-error font-bold"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div>
              <label
                className="mb-2 block font-label-bold text-label-bold uppercase"
                htmlFor="attachments"
              >
                {en
                  ? "Attach images (optional)"
                  : "Adjuntar imágenes (opcional)"}
              </label>
              <input
                id="attachments"
                aria-describedby="attachment-hint"
                type="file"
                accept="image/jpeg,image/png"
                multiple
                className="w-full border-2 border-ink bg-brand-white px-4 py-3 font-body-md"
                onChange={handleFileChange}
              />
              <p
                id="attachment-hint"
                className="font-body-md text-body-md mt-2"
              >
                {en
                  ? "Up to " + MAX_FILES + " JPGs or PNGs, 500 KB each."
                  : "Máximo " +
                    MAX_FILES +
                    " archivos JPG o PNG de 500 KB cada uno."}
              </p>
              {!!files.length && (
                <ul className="mt-2 text-body-md">
                  {files.map((file, index) => (
                    <li key={index}>
                      {file.name} — {Math.round(file.size / 1024)} KB
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </fieldset>
          <button
            type="submit"
            disabled={isSubmitDisabled}
            className={`mt-5 border-2 border-ink px-6 py-3 font-label-bold text-label-bold uppercase shadow-hard transition-all ${
              isSubmitDisabled
                ? "bg-brand-sand text-black cursor-not-allowed opacity-60"
                : "bg-brand-roast text-white hover:shadow-hard-hover active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            }`}
          >
            {en
              ? isSending
                ? "Sending…"
                : retry
                  ? "Retry sending"
                  : "Send message"
              : isSending
                ? "Enviando..."
                : retry
                  ? "Reintentar envío"
                  : "Enviar mensaje"}
          </button>
        </form>

        {!!statusMessage && (
          <p
            role="status"
            className={`mt-6 font-label-bold text-label-bold uppercase ${
              status === "error" ? "text-error" : "text-brand-origin"
            }`}
          >
            {statusMessage}
          </p>
        )}
      </div>
    </section>
  );
}
