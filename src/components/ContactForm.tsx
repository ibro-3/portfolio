import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "../lib/contact";

type FieldKey = "name" | "email" | "topic" | "message";
type Errors = Partial<Record<FieldKey, string>>;

const FIELD_ORDER: FieldKey[] = ["name", "email", "topic", "message"];

const ERROR_COPY: Record<FieldKey, string> = {
  name: "Write the name to reply to.",
  email: "Write an email address with an @, like name@example.com.",
  topic: "Choose what you are contacting about.",
  message: "Write a few words about the role or the project.",
};

const TOPIC_LABELS: Record<string, string> = {
  role: "A role",
  project: "A project",
  other: "Something else",
};

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values: Record<FieldKey, string> = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      topic: String(data.get("topic") ?? ""),
      message: String(data.get("message") ?? "").trim(),
    };

    const nextErrors: Errors = {};
    if (!values.name) nextErrors.name = ERROR_COPY.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = ERROR_COPY.email;
    if (!TOPIC_LABELS[values.topic]) nextErrors.topic = ERROR_COPY.topic;
    if (!values.message) nextErrors.message = ERROR_COPY.message;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = FIELD_ORDER.find((key) => nextErrors[key]);
      if (first) document.getElementById(`field-${first}`)?.focus();
      return;
    }

    const subject = `Portfolio contact (${TOPIC_LABELS[values.topic]})`;
    const body = [`Name: ${values.name}`, `Email: ${values.email}`, "", values.message].join("\n");
    setStatus("Opening your email app…");
    const link = document.createElement("a");
    link.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  const describedBy = (key: FieldKey) => (errors[key] ? `field-${key}-error` : undefined);

  return (
    <section className="section section--alt section--screen" id="hire" aria-labelledby="hire-h">
      <div className="wrap split split--top">
        <div>
          <h2 id="hire-h">Contact Message</h2>
          <p className="t-lead">
            Tell me about a role or a project. The form opens your email app with the message ready to send.
          </p>
          <div className="hire-links">
            <p>
              Email me directly:{" "}
              <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
                <img src="./icons/mail.svg" width="20" height="20" alt="" aria-hidden="true" loading="lazy" />
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              <a className="link" href="https://github.com/ibro-3" target="_blank" rel="noreferrer">
                <img src="./icons/github.svg" width="20" height="20" alt="" aria-hidden="true" loading="lazy" />
                GitHub Profile
              </a>
            </p>
            <p>
              <a
                className="link"
                href="https://linkedin.com/in/ibro-3"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn Profile
              </a>
            </p>
            <p>
              <a className="link" href="https://x.com/ibro_3" target="_blank" rel="noreferrer">
                X Profile
              </a>
            </p>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="field-name">Name</label>
            <input
              id="field-name"
              name="name"
              type="text"
              autoComplete="name"
              aria-describedby={describedBy("name")}
              aria-invalid={errors.name ? true : undefined}
            />
            {errors.name ? (
              <p className="field__error" id="field-name-error">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="field-email">Email</label>
            <input
              id="field-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              aria-describedby={describedBy("email")}
              aria-invalid={errors.email ? true : undefined}
            />
            {errors.email ? (
              <p className="field__error" id="field-email-error">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="field-topic">Contacting About</label>
            <select
              id="field-topic"
              name="topic"
              defaultValue=""
              autoComplete="off"
              aria-describedby={describedBy("topic")}
              aria-invalid={errors.topic ? true : undefined}
            >
              <option value="" disabled>
                Choose one
              </option>
              <option value="role">A role</option>
              <option value="project">A project</option>
              <option value="other">Something else</option>
            </select>
            {errors.topic ? (
              <p className="field__error" id="field-topic-error">
                {errors.topic}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="field-message">Message</label>
            <textarea
              id="field-message"
              name="message"
              rows={6}
              autoComplete="off"
              aria-describedby={describedBy("message")}
              aria-invalid={errors.message ? true : undefined}
            />
            {errors.message ? (
              <p className="field__error" id="field-message-error">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="btn-row">
            <button className="btn btn--primary" type="submit">
              Contact Me
            </button>
          </div>
          <p className="form__status" role="status" aria-live="polite">
            {status}
          </p>
          <p className="t-small">The message opens in your email app; nothing is sent from this page.</p>
        </form>
        <figure
          className="hire-icons"
          role="img"
          aria-label="Tools I use: React, Django, Docker, GitHub, Vitest, Storybook"
        >
          <img src="./icons/react.svg" width="44" height="44" alt="" aria-hidden="true" loading="lazy" />
          <img src="./icons/django.svg" width="44" height="44" alt="" aria-hidden="true" loading="lazy" />
          <img src="./icons/docker.svg" width="44" height="44" alt="" aria-hidden="true" loading="lazy" />
          <img src="./icons/github.svg" width="44" height="44" alt="" aria-hidden="true" loading="lazy" />
          <img src="./icons/vitest.svg" width="44" height="44" alt="" aria-hidden="true" loading="lazy" />
          <img src="./icons/storybook.svg" width="44" height="44" alt="" aria-hidden="true" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
