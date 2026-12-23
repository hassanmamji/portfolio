"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/validation";

const field = "w-full rounded border border-line bg-transparent px-3 py-2 outline-none focus:border-accent";

export default function ContactForm() {
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactInput) {
    setStatus(null);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      if (!res.ok) throw new Error((await res.json()).error ?? "Request failed");
      setStatus({ ok: true, text: "Message sent. I will reply by email." });
      reset();
    } catch (e) {
      setStatus({ ok: false, text: e instanceof Error ? e.message : "Could not send the message" });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {(["name", "email"] as const).map((k) => (
        <div key={k}>
          <label htmlFor={k} className="mb-1 block text-sm capitalize text-muted">{k}</label>
          <input id={k} type={k === "email" ? "email" : "text"} className={field} aria-invalid={!!errors[k]} {...register(k)} />
          {errors[k] && <p role="alert" className="mt-1 text-sm text-accent">{errors[k]?.message}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="mb-1 block text-sm text-muted">Message</label>
        <textarea id="message" rows={5} className={field} aria-invalid={!!errors.message} {...register("message")} />
        {errors.message && <p role="alert" className="mt-1 text-sm text-accent">{errors.message.message}</p>}
      </div>
      <button disabled={isSubmitting} className="rounded bg-accent px-5 py-2.5 font-medium text-bg transition-opacity disabled:opacity-60">
        {isSubmitting ? "Sending" : "Send message"}
      </button>
      {status && <p role="status" className={status.ok ? "text-fg" : "text-accent"}>{status.text}</p>}
    </form>
  );
}
