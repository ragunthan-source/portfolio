import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";
import { EASE, fadeUp, scaleIn, stagger, viewportOnce } from "@/lib/motion";
import PageTransition from "./PageTransition";
import MagneticButton from "./MagneticButton";
import SocialLinks from "./SocialLinks";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", subject: "", message: "" };

/**
 * Replace this with a real email service / API call later.
 * Keep the same signature and the UI states will keep working.
 */
async function sendMessage(values: Fields): Promise<void> {
  console.info("Contact form submission (not yet wired to a service):", values);
  await new Promise((r) => setTimeout(r, 900));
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
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const set =
    (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("loading");
    await sendMessage(values);
    setStatus("success");
    setValues(empty);
  };

  return (
    <PageTransition id="contact" label="Contact" variants={scaleIn}>
      <div className="section-shell">
        <p className="eyebrow">07 — Contact</p>

        <div className="mt-6 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-semibold">Let&apos;s Connect</h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
              I&apos;m always open to discussing new projects, ideas, collaborations and
              opportunities.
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
            <>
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
                  <p className="mt-2 text-sm text-muted-foreground">
                    Thanks for reaching out — I&apos;ll get back to you soon.
                  </p>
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
                      placeholder="Tell me about your project or idea."
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-2 text-xs text-destructive">
                        {errors.message}
                      </p>
                    )}
                  </motion.div>

                  <motion.div variants={fadeUp} className="pt-2">
                    <MagneticButton type="submit" variant="solid" disabled={status === "loading"}>
                      {status === "loading" ? (
                        <>
                          <Loader2 className="size-4 animate-spin" aria-hidden /> Sending
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </MagneticButton>
                  </motion.div>
                </motion.form>
              )}
            </>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
