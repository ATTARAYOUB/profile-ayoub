import { useMemo, useState } from "react";
import { Reveal, SectionHeading } from "../components/ui/Reveal";
import { profile } from "../data/profile";
import { Mail, Phone, MapPin, Github, Linkedin, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string; // honeypot
};

type Status = { type: "idle" | "loading" | "success" | "error" | "info"; message: string };

const initial: FormState = { name: "", email: "", subject: "", message: "", company: "" };

export function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(form.subject || `Portfolio contact from ${form.name || "visitor"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }, [form]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email address.";
    if (!form.subject.trim()) next.subject = "Please enter a subject.";
    if (!form.message.trim()) next.message = "Please enter a message.";
    else if (form.message.trim().length < 20) next.message = "Please add a bit more detail (at least 20 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (form.company) {
      // honeypot: silently "succeed"
      setStatus({ type: "success", message: "Thanks! Your message has been received." });
      setForm(initial);
      return;
    }

    if (!endpoint) {
      // Safe fallback: do not claim the message was sent. Offer a prefilled email draft.
      setStatus({
        type: "info",
        message: "No direct form endpoint is configured yet. Use the button below to send this message through your email app.",
      });
      return;
    }

    try {
      setStatus({ type: "loading", message: "Sending your message..." });
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus({ type: "success", message: "Message sent successfully. I'll get back to you soon." });
      setForm(initial);
    } catch {
      setStatus({
        type: "error",
        message: "Something went wrong while sending. Please email me directly at " + profile.email + ".",
      });
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-base">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #3B82F6, transparent 70%)" }} aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s build
                  <span className="text-muted"> something useful.</span>
                </>
              }
              description="Have a project, an opportunity, or a question? I'm open to discussing new ideas and practical solutions."
            />

            <div className="mt-10 space-y-6">
              <Reveal delay={0.05}>
                <a href={`mailto:${profile.email}`} className="group flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 text-accent2 group-hover:border-accent/40 transition-colors">
                    <Mail size={18} />
                  </span>
                  <span>
                    <span className="block text-xs font-mono tracking-[0.16em] uppercase text-muted">Email</span>
                    <span className="mt-1 block text-ink/90 group-hover:text-accent2 transition-colors">{profile.email}</span>
                  </span>
                </a>
              </Reveal>
              <Reveal delay={0.1}>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="group flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 text-accent2 group-hover:border-accent/40 transition-colors">
                    <Phone size={18} />
                  </span>
                  <span>
                    <span className="block text-xs font-mono tracking-[0.16em] uppercase text-muted">Phone</span>
                    <span className="mt-1 block text-ink/90 group-hover:text-accent2 transition-colors">{profile.phone}</span>
                  </span>
                </a>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 text-accent2">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <span className="block text-xs font-mono tracking-[0.16em] uppercase text-muted">Location</span>
                    <span className="mt-1 block text-ink/90">{profile.location}</span>
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="mt-10 pt-8 border-t border-white/10">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted mb-4">Elsewhere</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 text-sm text-muted hover:text-ink hover:border-accent/40 hover:bg-accent/5 transition-all"
                >
                  <Github size={16} />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 text-sm text-muted hover:text-ink hover:border-accent/40 hover:bg-accent/5 transition-all"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={onSubmit}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
                noValidate
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field
                    label="Name"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    error={errors.name}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    error={errors.email}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
                <div className="mt-5">
                  <Field
                    label="Subject"
                    name="subject"
                    value={form.subject}
                    onChange={onChange}
                    error={errors.subject}
                    placeholder="What's this about?"
                  />
                </div>
                <div className="mt-5">
                  <label className="block text-sm font-medium text-ink/90 mb-2" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    rows={6}
                    placeholder="Tell me about your project or idea..."
                    className={`w-full rounded-xl bg-base/70 border px-4 py-3 text-sm text-ink placeholder:text-muted outline-none transition-colors resize-y min-h-[140px] ${
                      errors.message ? "border-red-400/60" : "border-white/10 focus:border-accent/60"
                    }`}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-2 text-xs text-red-300">{errors.message}</p>
                  )}
                </div>

                {/* Honeypot */}
                <div className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="company">Company</label>
                  <input id="company" name="company" type="text" value={form.company} onChange={onChange} tabIndex={-1} autoComplete="off" />
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={status.type === "loading"}
                    className="inline-flex items-center gap-2.5 rounded-full bg-ink text-base px-7 py-3.5 text-[14px] font-semibold hover:bg-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status.type === "loading" ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Send size={16} />
                    )}
                    {status.type === "loading" ? "Sending..." : "Send message"}
                  </button>
                  <p className="text-xs text-muted">
                    Or email directly at{" "}
                    <a className="text-ink/80 hover:text-accent2 underline underline-offset-4" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                  </p>
                </div>

                {status.type !== "idle" && status.type !== "loading" && (
                  <div
                    className={`mt-5 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
                      status.type === "success"
                        ? "border-emerald-400/20 bg-emerald-400/5 text-emerald-200"
                        : status.type === "info"
                          ? "border-accent/20 bg-accent/5 text-blue-200"
                          : "border-red-400/20 bg-red-400/5 text-red-200"
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 size={18} className="mt-0.5 flex-none" />
                    ) : status.type === "info" ? (
                      <Mail size={18} className="mt-0.5 flex-none" />
                    ) : (
                      <AlertCircle size={18} className="mt-0.5 flex-none" />
                    )}
                    <div>
                      <p>{status.message}</p>
                      {status.type === "info" && (
                        <a
                          href={mailtoHref}
                          className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-ink underline underline-offset-4 hover:text-white"
                        >
                          <Mail size={13} />
                          Open prefilled email
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {!endpoint && (
                  <p className="mt-5 text-[11px] text-muted leading-relaxed font-mono">
                    Note: no form endpoint is configured. Submitting will offer a prefilled email draft. To enable direct submissions, set <span className="text-muted">VITE_CONTACT_ENDPOINT</span>.
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
}) {
  const id = name;
  return (
    <div>
      <label className="block text-sm font-medium text-ink/90 mb-2" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`w-full rounded-xl bg-base/70 border px-4 py-3 text-sm text-ink placeholder:text-muted outline-none transition-colors ${
          error ? "border-red-400/60" : "border-white/10 focus:border-accent/60"
        }`}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
