import type { NextPage } from "next";
import styles from "./frame-component5.module.css";

export type FrameComponent5Type = {
  className?: string;
};

const FrameComponent5: NextPage<FrameComponent5Type> = ({ className = "" }) => {
  return (
    <section className={`${styles.internshipsHeader} ${className}`} id="internships">
      <div className={styles.introContainer}>
        <div className={styles.badge}>
          <span>Internship Archive 2022-26</span>
        </div>
        <h2 className={styles.sectionTitle}>
          Internships that transformed <span className={styles.highlight}>knowledge into experience.</span>
        </h2>
        <p className={styles.sectionDescription}>
          My internships gave me the opportunity to work on real-world projects,
          collaborate with experienced teams, and apply my skills beyond the classroom.
          Each experience helped me grow as both a designer and developer.
        </p>
      </div>

      <div className={`${styles.statusBoard} hover-lift`}>
        <div className={styles.tapeAccent} />
        <h3 className={styles.boardTitle}>ARCHIVE STATUS</h3>
        <div className={styles.statusGrid}>
          <div className={styles.statusRow}>
            <span className={styles.checkmark}>✔</span>
            <span className={styles.statusText}>4 Logs Completed</span>
          </div>
          <div className={styles.statusRow}>
            <span className={styles.checkmark}>✔</span>
            <span className={styles.statusText}>4 Projects Completed</span>
          </div>
          <div className={styles.statusRow}>
            <span className={styles.workingMarker}>●</span>
            <span className={styles.statusText}>2 Projects in Progress</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FrameComponent5;
