"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, RotateCcw } from "lucide-react";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { SOCIAL_LINKS } from "@/data/projects";
import type { SocialPlatformId } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import {
  GlassActionButton,
  GlassButton,
  GlassTabs,
} from "@/components/liquid-glass";
import {
  GlassInput,
  GlassInputError,
} from "@/components/liquid-glass/glass-input";

const DIRECT_EMAIL = "hello@canerkaya.studio";
const SEND_SWEEP_BLUE = ["#0b3fb8", "#0a6cff", "#5aa9ff", "#d6e9ff"];

function SocialBrandIcon({ id }: { id: SocialPlatformId }) {
  switch (id) {
    case "behance":
      return (
        <span className="font-[family-name:var(--font-display)] text-xs font-extrabold tracking-tight">
          Bē
        </span>
      );
    case "dribbble":
      return (
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
        </svg>
      );
    case "soundcloud":
      return (
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M4 15v-3M7 16V9M10 16V7M13 16V10M16 16h3a2.5 2.5 0 0 0 .5-4.95A4.5 4.5 0 0 0 13 8" />
        </svg>
      );
    case "spotify":
      return (
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M8 10.2c2.8-.8 6-.6 8.4.7M8.8 13.3c2.2-.6 4.7-.4 6.6.6M9.6 16.2c1.6-.4 3.4-.3 4.8.4" />
        </svg>
      );
    case "linkedin":
      return (
        <span className="font-[family-name:var(--font-display)] text-xs font-extrabold tracking-tight">
          in
        </span>
      );
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
  }
}

export function ContactSection() {
  const { locale, dict, t } = useLanguage();
  const formRef = useRef<HTMLFormElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("ui-ux");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DIRECT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleAction = async () => {
    const form = formRef.current;
    if (form && !form.reportValidity()) {
      throw new Error("validation");
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
      throw new Error("validation");
    }
    await new Promise((resolve) => setTimeout(resolve, 900));
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setSent(false);
    setResetKey((k) => k + 1);
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-rail">
      <div className="relative mx-auto w-[calc(100%-1.5rem)] max-w-[1320px] border-x border-rail px-5 py-20 sm:w-[calc(100%-3rem)] sm:px-10 sm:py-24">
        <i
          aria-hidden="true"
          className="rivet"
          style={{ left: "-0.5px", top: "-0.5px", translate: "-50% -50%" }}
        />
        <i
          aria-hidden="true"
          className="rivet"
          style={{ right: "-0.5px", top: "-0.5px", translate: "50% -50%" }}
        />

        {/* Heading */}
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            {dict.contact.eyebrow}
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
            {dict.contact.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {dict.contact.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Real WebGL2 GlassInput + GlassTabs + GlassActionButton Form */}
          <div className="relative isolate overflow-hidden rounded-[28px] border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
            {/* Subtle DOM backdrop tint behind clear GlassInput so its rim bends real colour */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(50,145,255,0.16) 0%, rgba(50,145,255,0) 70%)",
              }}
            />

            <form
              ref={formRef}
              onSubmit={(e) => e.preventDefault()}
              className="relative z-10 space-y-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-foreground">
                  {dict.contact.formTitle}
                </h3>
                {sent && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  >
                    <RotateCcw className="size-3.5" />
                    <span>{dict.contact.sendAnother}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field name="name" className="flex flex-col gap-1.5">
                  <FieldLabel className="text-xs font-semibold text-muted-foreground">
                    {dict.contact.nameLabel}
                  </FieldLabel>
                  <GlassInput
                    size="md"
                    required
                    value={name}
                    onValueChange={(val) => setName(val)}
                    placeholder={dict.contact.namePlaceholder}
                    clearLabel={locale === "tr" ? "İsmi temizle" : "Clear name"}
                    className="w-full"
                  />
                  <GlassInputError match="valueMissing">
                    {locale === "tr"
                      ? "Lütfen adınızı girin."
                      : "Please enter your name."}
                  </GlassInputError>
                </Field>

                <Field name="email" className="flex flex-col gap-1.5">
                  <FieldLabel className="text-xs font-semibold text-muted-foreground">
                    {dict.contact.emailLabel}
                  </FieldLabel>
                  <GlassInput
                    size="md"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onValueChange={(val) => setEmail(val)}
                    placeholder={dict.contact.emailPlaceholder}
                    clearLabel={
                      locale === "tr" ? "E-postayı temizle" : "Clear email"
                    }
                    className="w-full"
                  />
                  <GlassInputError match="valueMissing">
                    {locale === "tr"
                      ? "E-posta adresi gerekli."
                      : "Email address is required."}
                  </GlassInputError>
                  <GlassInputError match="typeMismatch">
                    {locale === "tr"
                      ? "Geçerli bir e-posta girin."
                      : "Enter a valid email address."}
                  </GlassInputError>
                </Field>
              </div>

              {/* Real WebGL2 GlassTabs for Discipline Interest */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-muted-foreground">
                  {dict.contact.topicLabel}
                </span>
                <div className="overflow-x-auto pb-1">
                  <GlassTabs
                    aria-label={dict.contact.topicLabel}
                    size="sm"
                    value={topic}
                    onValueChange={setTopic}
                    options={dict.contact.topics.map((item) => ({
                      value: item.id,
                      label: item.label,
                    }))}
                  />
                </div>
              </div>

              {/* Project Brief Textarea */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-semibold text-muted-foreground"
                >
                  {dict.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={dict.contact.messagePlaceholder}
                  className="w-full resize-none rounded-2xl border border-border-strong bg-muted/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/25"
                />
              </div>

              {/* Real WebGL2 GlassActionButton — gooey droplet merges on press + optional blue sweep wave */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <GlassActionButton
                  resetKey={resetKey}
                  size="lg"
                  material="tinted"
                  className="bg-[#3291ff] text-white"
                  pendingLabel={dict.contact.submitting}
                  successLabel={dict.contact.successTitle}
                  errorLabel={
                    locale === "tr"
                      ? "Eksik alanları doldurun"
                      : "Please fill all fields"
                  }
                  onAction={handleAction}
                  sweep={{
                    from: "center",
                    colors: SEND_SWEEP_BLUE,
                    change: () => setSent(true),
                  }}
                >
                  {dict.contact.submit}
                </GlassActionButton>

                {sent && (
                  <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
                    {dict.contact.successBody}
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Right: Direct Email & 6 Social Platform Cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-[28px] border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-stage text-brand">
                    <Mail className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {dict.contact.directEmailLabel}
                    </div>
                    <a
                      href={`mailto:${DIRECT_EMAIL}`}
                      className="block truncate text-sm font-semibold text-foreground hover:underline sm:text-base"
                    >
                      {DIRECT_EMAIL}
                    </a>
                  </div>
                </div>

                <GlassButton
                  size="sm"
                  material="tinted"
                  className="bg-muted text-foreground"
                  icon={copied ? <Check /> : <Copy />}
                  iconPosition="start"
                  onClick={handleCopyEmail}
                >
                  {copied ? dict.contact.copied : dict.contact.copyEmail}
                </GlassButton>
              </div>
            </div>

            <div className="flex-1 rounded-[28px] border border-border bg-surface p-5 sm:p-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                {dict.contact.socialsTitle}
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-2.5 rounded-2xl border border-border bg-muted/50 p-3.5 transition-colors duration-150 hover:border-border-strong hover:bg-stage"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-foreground">
                        <SocialBrandIcon id={social.id} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-foreground">
                          {social.name}
                        </div>
                        <div className="truncate text-[11px] text-muted-foreground">
                          {t(social.category)}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
