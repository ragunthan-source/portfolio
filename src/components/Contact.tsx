import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, Check, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";
import { EASE, fadeUp, scaleIn, stagger, viewportOnce } from "@/lib/motion";
import PageTransition from "./PageTransition";
import MagneticButton from "./MagneticButton";
import SocialLinks from "./SocialLinks";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", subject: "", message: "" };

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`;

async function sendMessage(values: Fields, honeypot: string): Promise<{ activationNotice?: string }> {
  const res = await fetch(FORMSUBMIT_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: values.name.trim(),
      email: values.email.trim(),
      _replyto: values.email.trim(),
      _subject: `Portfolio Contact: ${values.subject.trim()}`,
      subject: values.subject.trim(),
      message: values.message.trim(),
      _captcha: "false",
      _template: "table",
      _honey: honeypot,
    }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data?.message || "Unable to deliver your message right now.");
  }

  // FormSubmit queues the very first submission and sends a 1-time activation link to ragunthan7@gmail.com
  const isSuccess = data?.success === true || data?.success === "true";
  const msgText = typeof data?.message === "string" ? data.message : "";
  if (!isSuccess) {
    if (/activat/i.test(msgText)) {
      return {
        activationNotice:
          "Your message was queued. If this is the first submission, a one-time verification email was sent to ragunthan7@gmail.com to activate instant delivery.",
      };
    }
    throw new Error(msgText || "Message delivery failed. Please try again.");
  }

  return {};
}

function validate(values: Fields): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
    errors.email = "Please enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Please add a subject.";
  if (values.message.trim().length < 10)
    errors.message = "Message should be at least 10 characters.";
  return errors;
}

const fieldClass =
  "w-full rounded-lg border border-input bg-surface/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent/60 focus:outline-none";

export default function Contact() {
  const [values, setValues] = useState<Fields>(empty);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState<string>("");

  const set =
    (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      if (status === "error") setStatus("idle");
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("loading");
    setSubmitMessage("");
    try {
      const result = await sendMessage(values, honeypot);
      setStatus("success");
      setSubmitMessage(
        result.activationNotice ||
          `Thanks for reaching out — your message has been delivered to ${profile.email}.`,
      );
      setValues(empty);
    } catch (err) {
      setStatus("error");
      setSubmitMessage(
        err instanceof Error
          ? err.message
          : "Could not send message automatically. Please use the direct email link.",
      );
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject || "Portfolio Inquiry")}&body=${encodeURIComponent(
    values.message
      ? `From: ${values.name} (${values.email})\n\n${values.message}`
      : "",
  )}`;

  return (
    <PageTransition id="contact" label="Contact" variants={scaleIn}>
      <div className="section-shell">
        <p className="eyebrow">07 — Contact</p>

        <div className="mt-6 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-semibold">Let&apos;s Connect</h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
              I&apos;m always open to discussing Cloud &amp; DevOps roles, infrastructure projects,
              and engineering collaborations.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="size-4" aria-hidden />
                {profile.email}
              </a>
              {profile.phone && (
                <a
                  href={`tel:${profile.phone}`}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="size-4" aria-hidden />
                  +91 {profile.phone}
                </a>
              )}
              {profile.location && (
                <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4" aria-hidden />
                  {profile.location}
                </div>
              )}
            </div>
            <SocialLinks className="mt-8" />
          </div>

          <div className="panel relative overflow-hidden p-7 sm:p-9">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex min-h-[24rem] flex-col items-center justify-center text-center"
                role="status"
                aria-live="polite"
              >
                <div className="relative grid size-20 place-items-center">
                  <motion.span
                    className="absolute inset-0 rounded-full border border-accent/60"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                  {[...Array(6)].map((_, i) => (
                    <motion.span
                      key={i}
                      className="absolute size-1 rounded-full bg-accent"
                      initial={{ opacity: 0, x: 0, y: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        x: Math.cos((i / 6) * Math.PI * 2) * 46,
                        y: Math.sin((i / 6) * Math.PI * 2) * 46,
                      }}
                      transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
                    />
                  ))}
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 16 }}
                  >
                    <Check className="size-8 text-accent" aria-hidden />
                  </motion.span>
                </div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="mt-6 font-display text-xl font-semibold"
                >
                  Message sent successfully.
                </motion.p>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">{submitMessage}</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-8 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                noValidate
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                variants={stagger(0.07)}
                className="space-y-5"
              >
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <motion.div variants={fadeUp} className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs text-muted-foreground">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={values.name}
                      onChange={set("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={fieldClass}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-2 text-xs text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-xs text-muted-foreground">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={set("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={fieldClass}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-2 text-xs text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label htmlFor="subject" className="mb-2 block text-xs text-muted-foreground">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    value={values.subject}
                    onChange={set("subject")}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    className={fieldClass}
                    placeholder="What's this about?"
                  />
                  {errors.subject && (
                    <p id="subject-error" className="mt-2 text-xs text-destructive">
                      {errors.subject}
                    </p>
                  )}
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label htmlFor="message" className="mb-2 block text-xs text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={values.message}
                    onChange={set("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`${fieldClass} resize-none`}
                    placeholder="Tell me about your project or opportunity."
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-2 text-xs text-destructive">
                      {errors.message}
                    </p>
                  )}
                </motion.div>

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex flex-col gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3.5 text-xs text-destructive-foreground"
                  >
                    <div className="flex items-center gap-2 font-medium text-red-300">
                      <AlertCircle className="size-4 shrink-0" aria-hidden />
                      <span>{submitMessage}</span>
                    </div>
                    <a
                      href={mailtoHref}
                      className="inline-flex w-fit items-center gap-1.5 text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                    >
                      Send directly via email app ({profile.email})
                    </a>
                  </div>
                )}

                <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton type="submit" variant="solid" disabled={status === "loading"}>
                    {status === "loading" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden /> Sending
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </MagneticButton>
                  <a
                    href={mailtoHref}
                    className="text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                  >
                    Or open email client
                  </a>
                </motion.div>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
