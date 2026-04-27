import styles from "./page.module.css";
import Image from "next/image";

export default function Home() {
  return (
    <div className={styles.container}>
      <div>
        <h1 className={styles.text}>Hello, I am Kyle 👋</h1>
        <p>I am a web developer who builds modern apps.</p>
      </div>

      <Image
        src="/profile.jpg"
        alt="Profile picture"
        width={200}
        height={200}
        className={styles.image}
      />
    </div>
  );
}