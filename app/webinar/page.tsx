import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, AudioLines, CalendarDays, Plus } from "lucide-react";
import { getServerLocale } from "../../lib/locale-server";
import { WEBINAR } from "../../lib/webinar";
import { webinarCopy } from "./copy";
import { Countdown } from "./countdown";
import { LanguageToggle } from "./language-toggle";
import { RegisterForm } from "./register-form";
import { ShopChoice } from "./shop-choice";
import styles from "./webinar.module.css";

const openSans = localFont({ src: "./open-sans.woff2", weight: "400 800", display: "swap" });
const SHARE_IMAGE = "https://www.luxasolution.com/webinar/share.jpg";

export async function generateMetadata(): Promise<Metadata> {
  const { metaTitle, title, description } = webinarCopy[await getServerLocale()];
  return {
    title: { absolute: metaTitle },
    description,
    alternates: { canonical: WEBINAR.url },
    openGraph: { title, description, url: WEBINAR.url, type: "website", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: WEBINAR.title,
  description: webinarCopy.en.description,
  startDate: new Date(WEBINAR.startsAt).toISOString(),
  endDate: new Date(WEBINAR.endsAt).toISOString(),
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "VirtualLocation", url: WEBINAR.telegram },
  image: SHARE_IMAGE,
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD", url: WEBINAR.url, availability: "https://schema.org/InStock" },
  performer: { "@type": "Person", name: "Ibrahim Abdulmalik" },
  organizer: { "@type": "Organization", name: "Luxa Digital Solutions", url: "https://www.luxasolution.com" },
};

export default async function WebinarPage() {
  const locale = await getServerLocale();
  const copy = webinarCopy[locale];
  return (
    <div className={locale === "en" ? `${openSans.className} ${styles.page}` : styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      <header className={`${styles.wrap} ${styles.header}`}>
        <Link href="/" aria-label={copy.homeLabel}>
          <Image src="/webinar/logo.webp" alt="Luxa Digital Solutions" width={124} height={57} priority />
        </Link>
        <div className={styles.headerActions}>
          <LanguageToggle />
          <a href="#register" className={styles.headerLink}>{copy.register}<ArrowDown size={16} aria-hidden /></a>
        </div>
      </header>

      <main>
        <section className={`${styles.wrap} ${styles.hero}`}>
          <div className={styles.intro}>
            <p className={styles.when}>
              <span><AudioLines size={18} aria-hidden />{copy.badge}</span>
              <time dateTime={eventSchema.startDate}><CalendarDays size={16} aria-hidden />{copy.when}</time>
            </p>
            <h1 className="vh-page-title">{copy.heading.before}<em>{copy.heading.accent}</em>{copy.heading.after}</h1>
            <p className={`vh-supporting ${styles.lead}`}>{copy.lead}</p>
            <div id="register" className={styles.registration} tabIndex={-1}>
              <RegisterForm />
            </div>
          </div>
          <div className={styles.panel}>
            <Image src="/webinar/mic.webp" alt={copy.imageAlt} width={480} height={690} priority unoptimized />
            <div className={styles.countdown}><Countdown /></div>
          </div>
        </section>

        <section className={styles.light}>
          <div className={styles.wrap}>
            <h2 className="vh-section-title" data-reveal>{copy.shops.heading}</h2>
            <p className={styles.choose}>{copy.shops.choose}</p>
            <ShopChoice />
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.split}`}>
          <h2 className="vh-section-title" data-reveal>{copy.lessonsHeading}</h2>
          <ol>
            {copy.lessons.map(({ title, text }, index) => (
              <li key={title} data-reveal>
                <span aria-hidden className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <div><h3 className="vh-card-title">{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.speaker}>
          <div className={styles.wrap}>
            <div data-reveal><p>{copy.speakerLabel}</p><h2>{copy.speakerName}</h2></div>
            <p data-reveal>{copy.speakerBio}</p>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.split}`}>
          <h2 className="vh-section-title" data-reveal>{copy.questionsHeading}</h2>
          <div>
            {copy.questions.map(({ question, answer }, index) => (
              <details key={question} data-reveal name="webinar-questions" open={index === 0}>
                <summary>{question}<Plus size={20} aria-hidden /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.closing}>
          <div className={styles.wrap}>
            <div data-reveal><h2>{copy.closing.day}<br />{copy.closing.time}</h2><p>{copy.closing.note}</p></div>
            <a href="#register" className={styles.primary}>{copy.registerFree}<ArrowRight className={styles.arrow} size={20} aria-hidden /></a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <span>{copy.footer.place}</span>
          <nav aria-label={copy.footer.links}>
            <Link href="/">luxasolution.com</Link>
            <a href="https://www.linkedin.com/company/luxa-studio-lds/">LinkedIn</a>
            <a href="https://x.com/luxadigitals">X</a>
            <a href="mailto:hello@luxasolution.com">hello@luxasolution.com</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
