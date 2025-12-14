import Link from "next/link";
import Layout from "../components/Layout";
import styles from "../styles/site.module.css";

export default function Services() {
  const GALIYOON_URL = "https://oldschool-messanger-frontend.vercel.app";
  return (
    <Layout title="Services">
      <div className={styles.kicker}>Services</div>
      <h1 className={styles.heroTitle}>What we’re building</h1>
      <p className={styles.heroSub}>
        Two focused services: a private messenger and automation workflows for stores.
      </p>

      <div className={styles.grid} style={{ marginTop: 22 }}>
        <div className={styles.card}>
          <h3>Galiyoon</h3>
          <p className={styles.cardSub}>
            Private messaging with a clean, distraction-free experience.
          </p>
          <div className={styles.btnRow}>
            <a className={styles.btnPrimary} href={GALIYOON_URL} target="_blank" rel="noreferrer">
              Open Galiyoon
            </a>
            <Link className={styles.btnSecondary} href="/contact">
              Request support
            </Link>
          </div>
        </div>

        <div className={styles.card}>
          <h3>Store Automation</h3>
          <p className={styles.cardSub}>
            Automations for order alerts, inventory sync, customer notifications and internal workflows using n8n.
          </p>
          <div className={styles.btnRow}>
            <Link className={styles.btnPrimary} href="/contact">
              Book a demo
            </Link>
            <Link className={styles.btnSecondary} href="/">
              Back home
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
