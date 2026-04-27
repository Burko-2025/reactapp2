import Link from "next/link";
import styles from "./NavBar.module.css";

export default function Navbar(){
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.link}>Home</Link>
      <Link href="/projects" className={styles.link}>Projects</Link>
      <Link href="/about" className={styles.link}>About</Link>
      <Link href="/contact" className={styles.link}>Contact</Link>
    </nav>
  );
}