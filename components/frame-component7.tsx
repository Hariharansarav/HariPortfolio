import type { NextPage } from "next";
import Image from "next/image";
import styles from "./frame-component7.module.css";

export type FrameComponent7Type = {
  className?: string;
};

const FrameComponent7: NextPage<FrameComponent7Type> = ({ className = "" }) => {
  return (
    <section className={`${styles.projectsHeaderSection} ${className}`} id="projects">
      <div className={styles.headerInfoGroup}>
        <div className={styles.titleWrapper}>
          <h1 className={styles.sectionTitle}>
            From pixels to<br />
            powerful <span className={styles.highlightText}>products.</span>
          </h1>
          <Image
            className={styles.titleScribble}
            width={279}
            height={28}
            alt=""
            src="/image.svg"
          />
        </div>
        <p className={styles.sectionDescription}>
          A collection of digital artifacts, experimental doodles, and full-stack
          solutions crafted with a focus on human connection and tactile design.
        </p>
      </div>

      <div className={styles.selectedWorksTagGroup}>
        <div className={`${styles.checklistCardWrapper} hover-lift`}>
          <Image
            className={styles.checklistCard}
            width={976}
            height={547}
            alt="Selected Works Checklist"
            src="/works_checklist.png"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default FrameComponent7;
