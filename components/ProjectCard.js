import Image from "next/image";
import styles from "../styles/Projects.module.css";

export default function ProjectCard({ title, image, description }) {
  return (
    <div className={styles.card}>
      <Image src={image} alt={title} width={300} height={200} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
