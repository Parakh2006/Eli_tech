import Link from "next/link";
import styles from "../styles/site.module.css";

export default function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Thanks! Your message is noted. (Form backend coming soon)");
  }

  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <nav className={styles.nav}>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <h1 className={styles.heroTitle}>Contact</h1>
        <p className={styles.subtle}>
        <a href="mailto:parakhsec@gmail.com" style={{ color: "#0b5cff", textDecoration: "none" }}>
parakhsec@gmail.com
</a>

        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>Name</label>
            <input className={styles.input} required type="text" placeholder="Your name" />
          </div>

          <div className={styles.field}>
            <label>Email</label>
            <input className={styles.input} required type="email" placeholder="you@email.com" />
          </div>

          <div className={styles.field}>
            <label>Message</label>
            <textarea className={styles.textarea} required placeholder="Tell us what you need…" />
          </div>

          <button className={styles.btnPrimary} type="submit">
            Send message
          </button>
        </form>

        <footer className={styles.footer}>
          Prefer email? Send directly to <strong>YOUR_REAL_EMAIL_HERE</strong>
        </footer>
      </main>
    </div>
  );
}
