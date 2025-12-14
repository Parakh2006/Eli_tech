import Link from "next/link";
import Layout from "../components/Layout";
import styles from "../styles/site.module.css";

export default function Home() {
  const GALIYOON_URL = "https://oldschool-messanger-frontend.vercel.app";

  return (
    <Layout>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroPanel}>
          <div className={styles.kicker}>Eli Tech</div>
          <div className={styles.accentLine} />
          <h1 className={styles.heroTitle}>Building quiet, useful tech.</h1>
          <p className={styles.heroSub}>
            We craft simple software that saves time — from private messaging to
            store automation workflows.
          </p>

          <div className={styles.btnRow} style={{ marginTop: 18 }}>
            <a
              className={styles.btnPrimary}
              href={GALIYOON_URL}
              target="_blank"
              rel="noreferrer"
            >
              Open Galiyoon
            </a>
            <Link className={styles.btnSecondary} href="/services">
              View services
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <div style={{ marginTop: 28 }}>
        <h2 className={styles.sectionTitle}>Services</h2>
        <p className={styles.subtle} style={{ marginTop: 6 }}>
          Two focused offerings — one live now, one launching soon.
        </p>

        <div className={styles.grid} style={{ marginTop: 14 }}>
          {/* GALIYOON CARD */}
          <div className={styles.card}>
            <div className={styles.cardTop}>
              <span className={styles.iconDot} />
              <h3 style={{ margin: 0 }}>Galiyoon</h3>
            </div>

            <p className={styles.cardSub}>
              A private, distraction-free messenger built for meaningful
              conversations.
            </p>

            <div className={styles.badge}>Private • Minimal • Fast</div>

            <div className={styles.btnRow}>
              <a
                className={styles.btnPrimary}
                href={GALIYOON_URL}
                target="_blank"
                rel="noreferrer"
              >
                Open Galiyoon
              </a>
              <Link className={styles.btnSecondary} href="/services">
                Learn more
              </Link>
            </div>
          </div>

          {/* STORE AUTOMATION CARD */}
          <div className={styles.card}>
            <div className={styles.cardTop}>
              <span className={styles.iconDotGray} />
              <h3 style={{ margin: 0 }}>Store Automation</h3>
            </div>

            <p className={styles.cardSub}>
              n8n workflows that automate orders, inventory updates, alerts and
              notifications.
            </p>

            <div className={styles.badge}>Coming soon • Book a demo</div>

            <div className={styles.btnRow}>
              <Link className={styles.btnPrimary} href="/contact">
                Contact us
              </Link>
              <Link className={styles.btnSecondary} href="/services">
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
