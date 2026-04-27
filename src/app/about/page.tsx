
import styles from "./about.module.css";

export default function About() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>About Me</h1>

      <div className={styles.card}>
        <p>
          Hello! I am Kyle, a passionate web developer focused on building modern,
          responsive applications using technologies like Next.js and TypeScript.
        </p>

        <p>
          I enjoy solving problems, learning new tools, and continuously improving
          my skills. My goal is to become a full-stack developer and contribute to
          meaningful projects that make an impact.
        </p>

        <p>
          Outside of coding, I’m interested in ancient history, technology trends, and
          spending time with my dog Molly.
        </p>
      </div>
    </div>
  );
}