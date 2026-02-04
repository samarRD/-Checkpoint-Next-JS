import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProjectCard from "../../components/ProjectCard";
import projet1 from "../../public/projet1.png";
import projet2 from "../../public/projet2.png";

export default function Projects() {
  const projets = [
    {
      title: "Portfolio Personnel",
      image: projet1,
      description: "Présentation de mes compétences.",
    },
    {
      title: "Site E-commerce",
      image: projet2,
      description: "Site de vente en ligne.",
    },
  ];

  return (
    <div>
      <Header />
      <main>
        <h2>Mes Projets</h2>
        <div style={{ display: "flex", gap: "20px" }}>
          {projets.map((p, i) => (
            <ProjectCard key={i} {...p} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
