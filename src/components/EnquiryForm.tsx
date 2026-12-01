"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Copy, Mail, MessageCircle, Send } from "lucide-react";
import { categories } from "@/data/categories";
import { getProduct } from "@/data/products";
import { hasWhatsApp } from "@/data/site";
import {
  buildEnquiryText,
  mailtoUrl,
  projectTypes,
  validate,
  whatsappUrl,
  type EnquiryFields,
  type Errors,
} from "@/lib/enquiry";
import { useEnquiry } from "./EnquiryProvider";

const empty: EnquiryFields = {
  name: "",
  phone: "",
  email: "",
  organization: "",
  projectType: "",
  location: "",
  categories: [],
  size: "",
  message: "",
};

type Status =
  | { kind: "idle" }
  | { kind: "opened" } // WhatsApp opened in a new tab
  | { kind: "manual"; text: string }; // nothing is configured; the enquiry was NOT sent

export function EnquiryForm({ defaultProjectType = "" }: { defaultProjectType?: string }) {
  const { items, clear } = useEnquiry();
  const [f, setF] = useState<EnquiryFields>({ ...empty, projectType: defaultProjectType });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof EnquiryFields>(k: K, v: EnquiryFields[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const lines = items.flatMap((i) => {
    const p = getProduct(i.slug);
    return p ? [{ name: p.name, qty: i.qty }] : [];
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    const text = buildEnquiryText(f, lines);
    const wa = whatsappUrl(text);
    if (wa) {
      window.open(wa, "_blank", "noopener,noreferrer");
      setStatus({ kind: "opened" });
    } else {
      setStatus({ kind: "manual", text });
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the text is still visible to select manually */
    }
  };

  if (status.kind === "opened") {
    return (
      <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-ink/5" role="status">
        <CheckCircle2 className="mx-auto text-leaf" size={52} />
        <h2 className="mt-4 font-display text-4xl font-extrabold uppercase italic">One last step</h2>
        <p className="mx-auto mt-3 max-w-md text-ink/75">
          We opened WhatsApp with your enquiry filled in. <strong>Press send in WhatsApp</strong> to deliver it to us. It has not been sent until you do.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          {items.length > 0 && (
            <button type="button" className="btn btn-dark" onClick={clear}>
              Clear Enquiry List
            </button>
          )}
          <button type="button" className="btn btn-ghost text-ink" onClick={() => setStatus({ kind: "idle" })}>
            Edit Enquiry
          </button>
        </div>
      </div>
    );
  }

  if (status.kind === "manual") {
    const mail = mailtoUrl(status.text);
    return (
      <div className="rounded-3xl bg-white p-8 ring-1 ring-ink/5" role="alert">
        <AlertCircle className="text-coral" size={44} />
        <h2 className="mt-3 font-display text-4xl font-extrabold uppercase italic">Not sent yet</h2>
        <p className="mt-3 text-ink/75">
          Online submission is not connected yet, so your enquiry has <strong>not</strong> been delivered. Copy the text below and send it to us{mail ? " by email" : ""}.
        </p>
        <pre className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap rounded-xl bg-paper p-4 text-sm">{status.text}</pre>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button type="button" className="btn btn-red" onClick={() => copy(status.text)}>
            <Copy size={18} /> {copied ? "Copied" : "Copy Enquiry"}
          </button>
          {mail && (
            <a href={mail} className="btn btn-dark">
              <Mail size={18} /> Open Email
            </a>
          )}
          <button type="button" className="btn btn-ghost text-ink" onClick={() => setStatus({ kind: "idle" })}>
            Back to Form
          </button>
        </div>
      </div>
    );
  }

  const err = (k: keyof EnquiryFields) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-1 text-sm font-medium text-brand">{errors[k]}</p>
    ) : null;
  const aria = (k: keyof EnquiryFields) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-3xl bg-white p-6 ring-1 ring-ink/5 sm:grid-cols-2 sm:p-8">
      <div>
        <label htmlFor="f-name" className="mb-1 block font-semibold">Name *</label>
        <input id="f-name" className="field" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="f-phone" className="mb-1 block font-semibold">Phone *</label>
        <input id="f-phone" type="tel" inputMode="tel" className="field" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} {...aria("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="f-email" className="mb-1 block font-semibold">Email</label>
        <input id="f-email" type="email" className="field" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} {...aria("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="f-organization" className="mb-1 block font-semibold">Organization (optional)</label>
        <input id="f-organization" className="field" autoComplete="organization" value={f.organization} onChange={(e) => set("organization", e.target.value)} />
      </div>
      <div>
        <label htmlFor="f-projectType" className="mb-1 block font-semibold">Project type *</label>
        <select id="f-projectType" className="field" value={f.projectType} onChange={(e) => set("projectType", e.target.value)} {...aria("projectType")}>
          <option value="">Select…</option>
          {projectTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {err("projectType")}
      </div>
      <div>
        <label htmlFor="f-location" className="mb-1 block font-semibold">Project location *</label>
        <input id="f-location" className="field" placeholder="City / area" value={f.location} onChange={(e) => set("location", e.target.value)} {...aria("location")} />
        {err("location")}
      </div>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 font-semibold">Interested categories</legend>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const on = f.categories.includes(c.name);
            return (
              <label
                key={c.slug}
                className={`flex min-h-[44px] cursor-pointer items-center rounded-full border-2 px-4 text-sm font-semibold transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sky ${
                  on ? "border-brand bg-brand text-white" : "border-ink/15 hover:border-ink"
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={on}
                  onChange={() => set("categories", on ? f.categories.filter((x) => x !== c.name) : [...f.categories, c.name])}
                />
                {c.name}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="f-size" className="mb-1 block font-semibold">Approximate space / quantity (optional)</label>
        <input id="f-size" className="field" placeholder="e.g. area available, number of units" value={f.size} onChange={(e) => set("size", e.target.value)} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className="mb-1 block font-semibold">Message</label>
        <textarea id="f-message" rows={4} className="field" value={f.message} onChange={(e) => set("message", e.target.value)} />
      </div>

      {lines.length > 0 && (
        <p className="rounded-xl bg-paper p-4 text-sm sm:col-span-2">
          Your enquiry includes <strong>{lines.length}</strong> shortlisted {lines.length === 1 ? "product" : "products"}.
        </p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-red w-full sm:w-auto">
          {hasWhatsApp ? <MessageCircle size={20} /> : <Send size={20} />}
          {hasWhatsApp ? "Send via WhatsApp" : "Prepare Enquiry"}
        </button>
        <p className="mt-3 text-sm text-ink/60">
          {hasWhatsApp
            ? "This opens WhatsApp with your enquiry ready to send."
            : "Online submission isn’t connected yet. We’ll prepare your enquiry so you can copy and send it."}
        </p>
      </div>
    </form>
  );
}
