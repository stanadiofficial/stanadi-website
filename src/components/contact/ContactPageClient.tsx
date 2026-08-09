"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/hello.stanadi@gmail.com";

const copy = {
  ro: {
    eyebrow: "Solicită o producție",
    title: "Spune-mi despre proprietate.",
    intro:
      "Trimite câteva detalii despre proiect. Verific mesajele zilnic și vei primi un răspuns în maximum 24 de ore.",
    direct: "Preferi emailul?",
    emailText: "Poți scrie direct la",
    name: "Nume",
    email: "Email",
    company: "Companie / agenție",
    optional: "opțional",
    location: "Locația proprietății",
    propertyType: "Tipul proprietății",
    choose: "Alege",
    apartment: "Apartament",
    house: "Casă / vilă",
    development: "Dezvoltare imobiliară",
    commercial: "Spațiu comercial",
    land: "Teren",
    other: "Alt tip",
    details: "Detalii despre proiect",
    detailsPlaceholder:
      "Ce proprietate vrei să prezinți, care este obiectivul și orice informație care mă ajută să înțeleg proiectul.",
    submit: "Trimite solicitarea",
    sending: "Se trimite...",
    successTitle: "Solicitarea a fost trimisă.",
    successText:
      "Mulțumesc. Mesajul a ajuns la STANADI. Vei primi un răspuns în maximum 24 de ore.",
    sendAnother: "Trimite altă solicitare",
    error:
      "Mesajul nu a putut fi trimis. Încearcă din nou sau scrie direct la hello.stanadi@gmail.com.",
    note:
      "Nu este nevoie să trimiți toate detaliile din prima. O scurtă descriere este suficientă pentru a începe.",
  },
  en: {
    eyebrow: "Request a production",
    title: "Tell me about the property.",
    intro:
      "Send a few details about the project. I check messages daily and you will receive a reply within 24 hours.",
    direct: "Prefer email?",
    emailText: "You can write directly to",
    name: "Name",
    email: "Email",
    company: "Company / agency",
    optional: "optional",
    location: "Property location",
    propertyType: "Property type",
    choose: "Choose",
    apartment: "Apartment",
    house: "House / villa",
    development: "Property development",
    commercial: "Commercial space",
    land: "Land",
    other: "Other",
    details: "Project details",
    detailsPlaceholder:
      "What you want to present, your objective, and anything that helps me understand the project.",
    submit: "Send request",
    sending: "Sending...",
    successTitle: "Your request has been sent.",
    successText:
      "Thank you. Your message has reached STANADI. You will receive a reply within 24 hours.",
    sendAnother: "Send another request",
    error:
      "The message could not be sent. Please try again or email hello.stanadi@gmail.com directly.",
    note:
      "You do not need to provide every detail at this stage. A short description is enough to start.",
  },
  fr: {
    eyebrow: "Demander une production",
    title: "Parlez-moi du bien.",
    intro:
      "Envoyez quelques détails sur le projet. Je consulte les messages chaque jour et vous recevrez une réponse sous 24 heures maximum.",
    direct: "Vous préférez l'email ?",
    emailText: "Vous pouvez écrire directement à",
    name: "Nom",
    email: "Email",
    company: "Entreprise / agence",
    optional: "facultatif",
    location: "Localisation du bien",
    propertyType: "Type de bien",
    choose: "Choisir",
    apartment: "Appartement",
    house: "Maison / villa",
    development: "Programme immobilier",
    commercial: "Espace commercial",
    land: "Terrain",
    other: "Autre",
    details: "Détails du projet",
    detailsPlaceholder:
      "Le bien à présenter, votre objectif et toute information utile pour comprendre le projet.",
    submit: "Envoyer la demande",
    sending: "Envoi...",
    successTitle: "Votre demande a été envoyée.",
    successText:
      "Merci. Votre message est arrivé chez STANADI. Vous recevrez une réponse sous 24 heures maximum.",
    sendAnother: "Envoyer une autre demande",
    error:
      "Le message n'a pas pu être envoyé. Réessayez ou écrivez directement à hello.stanadi@gmail.com.",
    note:
      "Il n'est pas nécessaire de fournir tous les détails dès maintenant. Une courte description suffit pour commencer.",
  },
} as const;

export function ContactPageClient() {
  const { language } = useLanguage();
  const t = copy[language];
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      company: data.get("company"),
      location: data.get("location"),
      property_type: data.get("property_type"),
      message: data.get("message"),
      _replyto: data.get("email"),
      _subject: "STANADI — solicitare nouă de producție",
      _template: "table",
      _honey: data.get("website"),
      source: "stanadi.com contact form",
    };

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Form submission failed");

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="min-h-[70vh] bg-[#f7f5f2] px-5 pb-20 pt-28 text-[#161616] sm:px-6 sm:pb-24 sm:pt-36 md:px-10 md:pt-44 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl border-t border-black/10 pt-10">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#6d6d6d]">
              STANADI
            </p>
            <h1 className="mt-5 font-display text-[2.75rem] font-light leading-[0.98] min-[390px]:text-5xl sm:text-6xl md:text-7xl">
              {t.successTitle}
            </h1>
            <p className="mt-7 max-w-xl text-sm leading-7 text-[#5f5f5f] md:text-base">
              {t.successText}
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-10 border-b border-black pb-1 text-xs font-medium uppercase tracking-[0.18em]"
            >
              {t.sendAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2] text-[#161616]">
      <section className="px-5 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-32 md:px-10 md:pb-20 md:pt-40 lg:px-16">
        <div className="mx-auto max-w-7xl border-b border-black/10 pb-12 md:pb-16">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#6d6d6d] md:text-xs">
            {t.eyebrow}
          </p>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="max-w-4xl font-display text-[2.75rem] font-light leading-[0.98] tracking-tight min-[390px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
              {t.title}
            </h1>
            <div className="lg:justify-self-end">
              <p className="max-w-md text-sm leading-7 text-[#5f5f5f] md:text-base">
                {t.intro}
              </p>
              <div className="mt-6 text-sm leading-7">
                <p className="text-[#6d6d6d]">{t.direct}</p>
                <p>
                  {t.emailText}{" "}
                  <a className="border-b border-black/30" href="mailto:hello.stanadi@gmail.com">
                    hello.stanadi@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-6 sm:pb-24 md:px-10 md:pb-32 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
          <div>
            <p className="max-w-sm text-sm leading-7 text-[#6d6d6d]">{t.note}</p>
          </div>

          <form onSubmit={handleSubmit} className="border-t border-black/10" noValidate>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="absolute left-[-9999px] h-px w-px overflow-hidden"
              aria-hidden="true"
            />

            <div className="grid gap-5 border-b border-black/10 py-7 sm:grid-cols-2 sm:gap-6 md:py-9">
              <Field label={t.name}>
                <input name="name" type="text" required autoComplete="name" className="form-control" />
              </Field>
              <Field label={t.email}>
                <input name="email" type="email" required autoComplete="email" className="form-control" />
              </Field>
            </div>

            <div className="grid gap-5 border-b border-black/10 py-7 sm:grid-cols-2 sm:gap-6 md:py-9">
              <Field label={`${t.company} (${t.optional})`}>
                <input name="company" type="text" autoComplete="organization" className="form-control" />
              </Field>
              <Field label={t.location}>
                <input name="location" type="text" required className="form-control" />
              </Field>
            </div>

            <div className="border-b border-black/10 py-7 md:py-9">
              <Field label={t.propertyType}>
                <select name="property_type" required defaultValue="" className="form-control cursor-pointer">
                  <option value="" disabled>{t.choose}</option>
                  <option value={t.apartment}>{t.apartment}</option>
                  <option value={t.house}>{t.house}</option>
                  <option value={t.development}>{t.development}</option>
                  <option value={t.commercial}>{t.commercial}</option>
                  <option value={t.land}>{t.land}</option>
                  <option value={t.other}>{t.other}</option>
                </select>
              </Field>
            </div>

            <div className="border-b border-black/10 py-7 md:py-9">
              <Field label={t.details}>
                <textarea
                  name="message"
                  required
                  rows={6}
                  placeholder={t.detailsPlaceholder}
                  className="form-control resize-y placeholder:text-[#aaa6a0]"
                />
              </Field>
            </div>

            {status === "error" && (
              <p className="mt-6 max-w-xl text-sm leading-6 text-[#9b2c2c]">{t.error}</p>
            )}

            <div className="pt-8">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-12 w-full items-center justify-center border border-black px-6 text-center text-[11px] font-medium uppercase tracking-[0.16em] disabled:cursor-wait disabled:opacity-50 sm:w-auto sm:justify-start sm:border-0 sm:border-b sm:px-0 sm:pb-1 sm:text-xs sm:tracking-[0.18em]"
              >
                {status === "sending" ? t.sending : t.submit}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-3 block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6d6d6d]">
        {label}
      </span>
      {children}
    </label>
  );
}
