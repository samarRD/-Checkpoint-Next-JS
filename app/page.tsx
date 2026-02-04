import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div>
      <Header />
      <main>
        <h2 className={styles.title}>Bienvenue sur mon portfolio</h2>
        <p className={styles.description}>
          Découvrez mes projets et mes compétences !
        </p>
      </main>
      <Footer />
    </div>
  );
}
