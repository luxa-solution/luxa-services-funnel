import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { WEBINAR } from "../../lib/webinar";
import { Countdown } from "./countdown";
import { RegisterForm } from "./register-form";
import { ShopChoice } from "./shop-choice";
import styles from "./webinar.module.css";

const openSans = localFont({ src: "./open-sans.woff2", weight: "400 800", display: "swap" });
const SHARE_IMAGE = "https://www.luxasolution.com/webinar/share.jpg";
const description =
  "A free live session with Ibrahim Abdulmalik on why customers choose one brand over another. Friday 15 January, 8:30 PM (WAT), on Telegram.";

export const metadata: Metadata = {
  title: { absolute: "Free Live Webinar: The Marketing Secret of Winning Brands | Luxa" },
  description,
  alternates: { canonical: WEBINAR.url },
  openGraph: { title: WEBINAR.title, description, url: WEBINAR.url, type: "website", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: WEBINAR.title, description, images: [SHARE_IMAGE] },
};

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: WEBINAR.title,
  description,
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

const lessons = [
  ["See what people really buy", "Say what your product does for people, in words a customer would use."],
  ["Learn how to know your customer", "Three ways to find out what worries them, using people and chats you already have."],
  ["Check your page for trust", "Open your own page during the session and check five things a stranger looks for."],
  ["Ask your question", "Bring one real problem from your business. The last part is for your questions."],
];
const questions = [
  ["Who is it for?", "Anyone who sells a product or a service, from a home business to a school or a company with staff. You do not need to know marketing."],
  ["Where does it hold?", "On our Telegram channel, t.me/luxasolutions. You need the Telegram app and an account."],
  ["Is it really free?", "Yes, there is nothing to pay. Near the end, Ibrahim will mention our free Platform Audit for people who want help. The teaching comes first, and you can use it without us."],
  ["What should I bring?", "Your phone, your business page and one question."],
];

export default function WebinarPage() {
  return (
    <div className={`${openSans.className} ${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      <header className={`${styles.wrap} ${styles.header}`}>
        <Link href="/" aria-label="Luxa Digital Solutions home">
          <Image src="/webinar/logo.webp" alt="Luxa Digital Solutions" width={124} height={57} priority />
        </Link>
        <a href="#register" className={styles.headerLink}>Register</a>
      </header>

      <main>
        <section id="register" className={`${styles.wrap} ${styles.hero}`}>
          <div className={styles.intro}>
            <p className={styles.when}><span>Free live webinar</span> Friday 15 January, 8:30 PM (WAT)</p>
            <h1>Uncovering the <em>marketing secret</em> of winning brands</h1>
            <p className={styles.lead}>
              You have a good product, and customers still choose someone else. Spend 45 minutes with Ibrahim Abdulmalik
              and learn why, and what to change this week.
            </p>
            <RegisterForm />
          </div>
          <div className={styles.panel}>
            <Image src="/webinar/mic.webp" alt="Studio microphone with a Luxa band" width={480} height={690} priority />
            <div className={styles.countdown}><Countdown /></div>
          </div>
        </section>

        <section className={styles.light}>
          <div className={styles.wrap}>
            <h2>You message two shops about the same bag. Which one gets your money?</h2>
            <p className={styles.choose}>Choose one.</p>
            <ShopChoice />
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.split}`}>
          <h2>What you will do in 45 minutes</h2>
          <ol>
            {lessons.map(([title, text]) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </section>

        <section className={styles.speaker}>
          <div className={styles.wrap}>
            <div><p>Your speaker</p><h2>Ibrahim Abdulmalik</h2></div>
            <p>
              Marketing Strategist at Luxa Digital Solutions. He put this session together after seeing the same struggle
              again and again: owners with good products who find it hard to attract customers and sell consistently.
            </p>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.split}`}>
          <h2>Before you register</h2>
          <div>
            {questions.map(([question, answer], index) => (
              <details key={question} open={index === 0}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <section className={styles.closing}>
          <div className={styles.wrap}>
            <div><h2>Friday 15 January,<br />8:30 PM</h2><p>Free, live on Telegram. West Africa Time.</p></div>
            <a href="#register" className={styles.primary}>Register free</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <span>Luxa Digital Solutions, Ilorin</span>
          <nav aria-label="Luxa links">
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
