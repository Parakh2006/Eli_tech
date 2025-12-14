import Link from "next/link";
import Head from "next/head";
import styles from "../styles/site.module.css";

export default function Layout({ title, children }) {
  const pageTitle = title ? `${title} · Eli Tech` : "Eli Tech";

  return (
    <div className={styles.page}>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content="Eli Tech builds quiet, useful software — Galiyoon private messenger and store automation workflows."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <header className={styles.header}>
        <div className={styles.container}>
          <nav className={styles.nav}>
            <Link href="/" className={styles.brand}>
              <span className={styles.logoDot} />
              <span>Eli Tech</span>
            </Link>

            <div className={styles.navLinks}>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </nav>
        </div>
      </header>

      <main className={styles.container}>{children}</main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <span>© {new Date().getFullYear()} Eli Tech</span>
          <span style={{ margin: "0 10px", opacity: 0.6 }}>•</span>
          <Link href="/contact">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
