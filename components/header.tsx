import type { NextPage } from "next";
import Image from "next/image";
import styles from "./header.module.css";

export type HeaderType = {
  className?: string;
};

const Header: NextPage<HeaderType> = ({ className = "" }) => {
  return (
    <header className={`${styles.header} ${className}`}>
      <div className={styles.headerContainer}>
        <div className={styles.logoGroup}>
          <Image
            className={styles.logoIcon}
            width={36}
            height={44}
            alt="HS Logo"
            src="/hs_logo.png"
            priority
          />
          <h2 className={styles.logoText}>HARIHARAN S</h2>
        </div>
        <nav className={styles.navBar}>
          <a href="#projects" className={styles.navLink}>Projects</a>
          <a href="#internships" className={styles.navLink}>Internships</a>
          <a href="#about" className={styles.navLink}>About</a>
          <a href="#contact" className={styles.navLink}>Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
