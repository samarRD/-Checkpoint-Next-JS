import Link from "next/link";
import styles from "../styles/Header.module.css";

export default function Header() {
  return (
    <header>
      <nav>
        <Link href="/">Accueil</Link>
        <Link href="/about">À propos</Link>
        <Link href="/projects">Projets</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <h1 className={styles.title}>Mon Portfolio</h1>
    </header>
  );
}
