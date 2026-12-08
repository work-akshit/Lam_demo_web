"use client";

import { useId, useState, type FormEvent } from "react";
import { AlertIcon, CheckCircleIcon, MailIcon } from "@/components/icons";
import type { Dictionary } from "@/i18n/get-dictionary";

export type LeadField = {
  name: string;
  label: string;
  type: "text" | "email" | "select" | "textarea";
  required?: boolean;
  autoComplete?: string;
  options?: string[];
  placeholder?: string;
  /** Full row on wide screens (textareas always are) */
  wide?: boolean;
};

type Props = {
  fields: LeadField[];
  submit: string;
  t: Dictionary["forms"];
  privacyHref: string;
  /** Form service URL that accepts JSON. Empty: open the visitor's email app instead. */
  endpoint: string;
  /** Address used when there is no endpoint, and in the error message. */
  email: string;
  subject: string;
};

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Form per the spec: labels above fields, 48px inputs, inline errors, privacy line under submit.
 * Spam: a hidden "website" field (bots fill it in, people never see it), no visible CAPTCHA.
 */
export default function LeadForm({ fields, submit, t, privacyHref, endpoint, email, subject }: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const empty = Object.fromEntries(fields.map((f) => [f.name, ""]));
  const [values, setValues] = useState<Record<string, string>>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const check = (v: Record<string, string>) => {
    const next: Record<string, string> = {};
    for (const f of fields) {
      const value = v[f.name].trim();
      if (f.required && !value) next[f.name] = t.required;
      else if (f.type === "email" && value && !EMAIL.test(value)) next[f.name] = t.invalidEmail;
    }
    return next;
  };

  const update = (name: string, value: string) => {
    const v = { ...values, [name]: value };
    setValues(v);
    if (tried) setErrors(check(v)); // after a first attempt, errors clear as the person types
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if ((form.elements.namedItem("website") as HTMLInputElement | null)?.value) {
      setStatus("sent"); // a bot filled the hidden field: pretend it worked
      return;
    }
    setTried(true);
    const found = check(values);
    setErrors(found);
    const first = fields.find((f) => found[f.name]);
    if (first) {
      document.getElementById(id(first.name))?.focus();
      return;
    }

    const lines = fields.map((f) => `${f.label}: ${values[f.name].trim()}`);
    if (!endpoint) {
      const body = encodeURIComponent(lines.join("\n"));
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`;
      setStatus("mailto");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: subject, ...values }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setTried(false);
    setStatus("idle");
  };

  if (status === "sent" || status === "mailto") {
    const sent = status === "sent";
    return (
      <div className="lead-form__done" role="status">
        <span className="lead-form__done-icon" aria-hidden="true">
          {sent ? <CheckCircleIcon /> : <MailIcon />}
        </span>
        <p className="h3">{sent ? t.successTitle : t.mailtoTitle}</p>
        <p>{sent ? t.successBody : t.mailtoBody}</p>
        <button type="button" className="tlink lead-form__again" onClick={reset}>
          {t.again}
        </button>
      </div>
    );
  }

  return (
    <form className="lead-form" noValidate onSubmit={onSubmit}>
      {fields.map((f) => {
        const err = errors[f.name];
        const common = {
          id: id(f.name),
          name: f.name,
          value: values[f.name],
          required: f.required,
          autoComplete: f.autoComplete,
          "aria-invalid": err ? true : undefined,
          "aria-describedby": err ? id(`${f.name}-err`) : undefined,
        };
        return (
          <div
            key={f.name}
            className={f.wide || f.type === "textarea" ? "lead-form__field lead-form__field--wide" : "lead-form__field"}
          >
            <label htmlFor={id(f.name)}>{f.label}</label>
            {f.type === "select" ? (
              <select {...common} onChange={(e) => update(f.name, e.target.value)}>
                <option value="" disabled>
                  {f.placeholder}
                </option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : f.type === "textarea" ? (
              <textarea {...common} rows={5} onChange={(e) => update(f.name, e.target.value)} />
            ) : (
              <input {...common} type={f.type} onChange={(e) => update(f.name, e.target.value)} />
            )}
            {err && (
              <p id={id(`${f.name}-err`)} className="lead-form__error">
                <AlertIcon aria-hidden="true" />
                {err}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot: hidden from people and screen readers */}
      <div className="lead-form__trap" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="lead-form__actions lead-form__field--wide">
        <button type="submit" className="btn" disabled={status === "sending"}>
          {status === "sending" ? t.sending : submit}
        </button>
        {status === "error" && (
          <p className="lead-form__error" role="alert">
            <AlertIcon aria-hidden="true" />
            <span>
              {t.errorBody} <a href={`mailto:${email}`}>{email}</a>.
            </span>
          </p>
        )}
        <p className="small lead-form__privacy">
          {t.privacy}{" "}
          <a className="tlink tlink--plain" href={privacyHref}>
            {t.privacyLink}
          </a>
          .
        </p>
      </div>
    </form>
  );
}
