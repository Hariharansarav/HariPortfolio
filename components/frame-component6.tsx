import type { NextPage } from "next";
import Image from "next/image";
import styles from "./frame-component6.module.css";

export type FrameComponent6Type = {
  className?: string;
};

const FrameComponent6: NextPage<FrameComponent6Type> = ({ className = "" }) => {
  return (
    <div className={`${styles.projectsGridWrapper} ${className}`}>
      <div className={styles.projectsLayout}>
        {/* Project 1: Audit Management System */}
        <section className={`${styles.projectCardWrapper} hover-lift`}>
          <Image
            className={styles.projectCardImage}
            width={652}
            height={1024}
            alt="Audit Management System Card"
            src="/card_audit.png"
            priority
          />
          {/* Interactive hotspot links */}
          <a
            href="#contact"
            className={styles.cardHotspot}
            style={{ left: "14%", width: "16%", bottom: "10%", height: "6%" }}
            aria-label="Live Demo"
          />
          <a
            href="#contact"
            className={styles.cardHotspot}
            style={{ left: "33%", width: "18%", bottom: "10%", height: "6%" }}
            aria-label="Repository"
          />
        </section>

        {/* Project 2: Smart Tribal Farming */}
        <section className={`${styles.projectCardWrapper} hover-lift`}>
          <Image
            className={styles.projectCardImage}
            width={764}
            height={1011}
            alt="Smart Tribal Farming Card"
            src="/card_tribal.png"
            priority
          />
          <a
            href="#contact"
            className={styles.cardHotspot}
            style={{ left: "14%", width: "45%", bottom: "12%", height: "8%" }}
            aria-label="View Project"
          />
        </section>

        {/* Project 3: Green Wheel Solution */}
        <section className={`${styles.projectCardWrapper} hover-lift`}>
          <Image
            className={styles.projectCardImage}
            width={731}
            height={866}
            alt="Green Wheel Solution Card"
            src="/card_greenwheel.png"
            priority
          />
          <a
            href="#contact"
            className={styles.cardHotspot}
            style={{ left: "15%", width: "42%", bottom: "10%", height: "8%" }}
            aria-label="Check it out"
          />
        </section>

        {/* Project 4: Student Choice Globe (Featured Landscape) */}
        <section className={`${styles.projectCardWrapper} ${styles.wideCard} hover-lift`}>
          <Image
            className={styles.projectCardImage}
            width={1024}
            height={500}
            alt="Student Choice Globe Card"
            src="/card_studentchoice.png"
            priority
          />
          <a
            href="#contact"
            className={styles.cardHotspot}
            style={{ left: "58%", width: "10%", bottom: "14%", height: "8%" }}
            aria-label="Live Demo"
          />
          <a
            href="#contact"
            className={styles.cardHotspot}
            style={{ left: "69%", width: "10%", bottom: "14%", height: "8%" }}
            aria-label="Repository"
          />
        </section>

        {/* Project 5: Portfolio V1.0 */}
        <section className={`${styles.projectCardWrapper} hover-lift`}>
          <Image
            className={styles.projectCardImage}
            width={710}
            height={620}
            alt="Portfolio V1.0 Card"
            src="/card_portfoliov1.png"
            priority
          />
          <a
            href="#about"
            className={styles.cardHotspot}
            style={{ left: "0", top: "0", width: "100%", height: "100%" }}
            aria-label="About Portfolio V1.0"
          />
        </section>
      </div>
    </div>
  );
};

export default FrameComponent6;
