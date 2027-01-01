import type { Metadata } from "next";
import { Alexandria, DM_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, CalendarDays, Clock3, Globe2, Mail, Plus } from "lucide-react";
import { getServerLocale } from "../../lib/locale-server";
import { WEBINAR } from "../../lib/webinar";
import { webinarCopy } from "./copy";
import { Countdown } from "./countdown";
import { LanguageToggle } from "./language-toggle";
import { RegisterForm } from "./register-form";
import { ShopChoice } from "./shop-choice";
import styles from "./webinar.module.css";

const dmSans = DM_Sans({ subsets: ["latin"] });
const alexandria = Alexandria({ subsets: ["arabic"], preload: false });

function Equalizer() {
  return <span className={styles.equalizer} aria-hidden>{[6, 14, 21, 11, 17, 8, 4].map((height, i) =>
    <i key={height} style={{ height, animationDelay: `-${i * 180}ms` }} />
  )}</span>;
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <circle cx="3" cy="3" r="2" />
      <path d="M1.25 7h3.5v12h-3.5zM7 7h3.4v1.65C11.1 7.45 12.45 6.7 14.2 6.7c3.5 0 4.8 2.2 4.8 5.7V19h-3.6v-6.2c0-1.9-.55-3-2.2-3-1.8 0-2.6 1.25-2.6 3.05V19H7z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M2 2h4.6L18 18h-4.6zM18 2l-6.7 7.6M8.7 10.4 2 18" />
    </svg>
  );
}

function Waves() {
  return (
    <svg className={styles.waves} viewBox="0 0 1440 840" preserveAspectRatio="none" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth=".75">
        {Array.from({ length: 36 }, (_, i) => (
          <path key={i} d={`M-60 ${630+i*8} C410 ${1010-i*9} 590 ${330+i*10} 865 ${458+i*8} S1260 ${120+i*12} 1510 ${230+i*6}`} />
        ))}
      </g>
    </svg>
  );
}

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
  location: { "@type": "VirtualLocation", url: WEBINAR.url },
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
    <div className={`${styles.page} ${locale === "en" ? dmSans.className : alexandria.className}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      <header className={`${styles.wrap} ${styles.header}`}>
        <Link href="/" aria-label={copy.homeLabel}>
          <Image src="/webinar/logo.webp" alt="Luxa Digital Solutions" width={124} height={57} priority />
        </Link>
        <div className={styles.headerActions}>
          <LanguageToggle />
          <a href="#register" className={styles.headerLink}>{copy.registerFree}<ArrowDown size={16} aria-hidden /></a>
        </div>
      </header>

      <main>
        <section className={styles.stage}>
          <Waves />
          <div className={`${styles.wrap} ${styles.hero}`}>
            <div className={styles.intro}>
              <p className={styles.topic}><Equalizer />{copy.badge}</p>
              <h1 className="vh-page-title">{copy.heading.before}<em>{copy.heading.accent}</em>{copy.heading.after}</h1>
              <p className={`vh-supporting ${styles.lead}`}>{copy.lead}</p>
              <time className={styles.when} dateTime={eventSchema.startDate}>
                <span><CalendarDays size={18} aria-hidden />{copy.day}</span>
                <span><Clock3 size={18} aria-hidden />{copy.time}</span>
              </time>
              <div className={styles.panel}>
                <div className={styles.disc}>
                  <Image src="/webinar/mic.webp" alt={copy.imageAlt} width={480} height={690} priority unoptimized />
                </div>
                <div className={styles.countdown}><Countdown /></div>
              </div>
            </div>
            <div id="register" className={styles.registration} tabIndex={-1}>
              <RegisterForm font={locale === "en" ? dmSans.className : alexandria.className} />
            </div>
          </div>
        </section>

        <section className={styles.light}>
          <div className={`${styles.wrap} ${styles.split}`}>
            <div data-reveal>
              <p className={styles.topic}><Equalizer />{copy.shops.label}</p>
              <h2 className="vh-section-title">{copy.shops.heading}</h2>
              <p className={styles.choose}>{copy.shops.choose}</p>
            </div>
            <ShopChoice />
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.split}`}>
          <div data-reveal>
            <p className={styles.topic}><Equalizer />{copy.outline}</p>
            <h2 className="vh-section-title">{copy.lessonsHeading}</h2>
            <a href="#register" className={styles.primary}>{copy.registerFree}<ArrowRight className={styles.arrow} size={18} aria-hidden /></a>
          </div>
          <div>
            {copy.lessons.map(({ title, text }, index) => (
              <details key={title} data-reveal name="webinar-lessons" open={index === 0}>
                <summary><span aria-hidden className={styles.number}>{String(index + 1).padStart(2, "0")}</span>{title}<Plus size={20} aria-hidden /></summary>
                <div><p>{text}</p></div>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.speaker}>
          <div className={styles.wrap}>
            <Waves />
            <div data-reveal><p className={styles.topic}><Equalizer />{copy.speakerLabel}</p><h2>{copy.speakerName}</h2></div>
            <p data-reveal>{copy.speakerBio}</p>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.split}`}>
          <div data-reveal><p className={styles.topic}><Equalizer />{copy.faq}</p><h2 className="vh-section-title">{copy.questionsHeading}</h2></div>
          <div>
            {copy.questions.map(({ question, answer, channel }, index) => (
              <details key={question} data-reveal name="webinar-questions" open={index === 0}>
                <summary>{question}<Plus size={20} aria-hidden /></summary>
                <div><p>{answer}{channel && <> <a className={styles.channelLink} href={WEBINAR.whatsapp}>{copy.openChannel}</a></>}</p></div>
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
          <span dir="ltr">© {new Date().getUTCFullYear()} Luxa</span>
          <nav aria-label={copy.footer.links}>
            <Link href="/" aria-label={copy.homeLabel} title="luxasolution.com"><Globe2 size={19} aria-hidden /></Link>
            <a href="https://www.linkedin.com/company/luxa-studio-lds/" aria-label="LinkedIn" title="LinkedIn"><LinkedInIcon /></a>
            <a href="https://x.com/luxadigitals" aria-label="X" title="X"><XIcon /></a>
            <a href="mailto:hello@luxasolution.com" aria-label={copy.footer.email} title="hello@luxasolution.com"><Mail size={19} aria-hidden /></a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
