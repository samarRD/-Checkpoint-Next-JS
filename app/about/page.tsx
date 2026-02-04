import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Image from "next/image";
import profilPic from "../../public/profil.png";

export default function About() {
  return (
    <div>
      <Header />
      <main>
        <h2>À propos de moi</h2>
        <Image src={profilPic} alt="Profil" width={200} height={200} />
        <p>
          Je suis un développeur passionné par le web et les applications
          modernes.
        </p>
      </main>
      <Footer />
    </div>
  );
}
