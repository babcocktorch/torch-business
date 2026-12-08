"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, mailto } from "@/lib/site";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: readonly string[];
  placeholder?: string;
  hint?: string;
};

/**
 * A form with no backend: on submit it opens the visitor's mail client with
 * a message to CONTACT_EMAIL, prefilled from the fields. This keeps the site
 * static and free of API keys. If the board later wants submissions to
 * arrive without a mail client, swap the submit handler for a form service
 * or a route handler; the fields can stay as they are.
 */
const MailForm = ({
  subject,
  fields,
  submitLabel,
}: {
  subject: string;
  fields: readonly Field[];
  submitLabel: string;
}) => {
  const [opened, setOpened] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = fields
      .map((field) => `${field.label}:\n${String(data.get(field.name) ?? "").trim() || "-"}`)
      .join("\n\n");
    const name = String(data.get("name") ?? "").trim();
    window.location.href = mailto(name ? `${subject}: ${name}` : subject, body);
    setOpened(true);
  };

  const inputClass =
    "w-full bg-white border border-rule px-3 py-2.5 text-base text-ink placeholder:text-ink-soft/50 focus:border-gold focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {fields.map((field) => {
        const id = `field-${field.name}`;
        const wide = field.type === "textarea";
        return (
          <div key={field.name} className={`flex flex-col gap-1.5 ${wide ? "sm:col-span-2" : ""}`}>
            <label htmlFor={id} className="text-sm font-medium">
              {field.label}
              {field.required && <span className="text-gold-deep"> *</span>}
            </label>
            {field.type === "textarea" ? (
              <textarea
                id={id}
                name={field.name}
                required={field.required}
                placeholder={field.placeholder}
                rows={5}
                className={inputClass}
              />
            ) : field.type === "select" ? (
              <select
                id={id}
                name={field.name}
                required={field.required}
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Choose one
                </option>
                {field.options?.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={field.name}
                type={field.type ?? "text"}
                required={field.required}
                placeholder={field.placeholder}
                className={inputClass}
              />
            )}
            {field.hint && <p className="text-xs text-ink-soft">{field.hint}</p>}
          </div>
        );
      })}
      <div className="sm:col-span-2 flex flex-col gap-3 items-start">
        <button
          type="submit"
          className="bg-ink text-paper px-6 py-3 text-sm font-semibold tracking-wide hover:bg-gold hover:text-ink transition-colors"
        >
          {submitLabel}
        </button>
        <p className="text-xs text-ink-soft" aria-live="polite">
          {opened
            ? `Your mail app should have opened with the message ready to send. If it didn't, write to ${CONTACT_EMAIL} directly.`
            : `This opens your mail app with a message to ${CONTACT_EMAIL}.`}
        </p>
      </div>
    </form>
  );
};

export default MailForm;
