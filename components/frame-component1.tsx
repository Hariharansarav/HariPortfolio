import type { NextPage } from "next";
import Image from "next/image";
import styles from "./frame-component1.module.css";

export type FrameComponent1Type = {
  className?: string;
};

const FrameComponent1: NextPage<FrameComponent1Type> = ({ className = "" }) => {
  return (
    <div className={`${styles.heroSectionContainer} ${className}`}>
      {/* Hero Section (Two-Column Layout) */}
      <section className={styles.heroGrid}>
        <div className={styles.heroInfo}>
          <div className={styles.headingGroup}>
            <h1 className={styles.heroTitle}>
              UI/UX <span className={styles.designerWord}>
                Designer
                <Image
                  className={styles.scribbleUnderline}
                  width={182}
                  height={35}
                  alt=""
                  src="/Group 9.svg"
                  priority
                />
              </span> &<br />
              Full Stack Developer
            </h1>
          </div>
          
          <h3 className={styles.heroSubtitle}>
            Turning ideas into interfaces and interfaces into real products.
          </h3>
          
          {/* Scattered Tactile Sticky Notes Banner */}
          <div className={styles.stickyNotesContainer}>
            <Image
              className={styles.stickyNotesImage}
              width={1024}
              height={450}
              alt="Resume, Projects, and Internship Sticky Notes"
              src="/sticky_notes.png"
              priority
            />
            {/* Absolute clickable overlay hot-spots */}
            <a
              href="#contact"
              className={styles.stickyNoteLink}
              style={{ left: "2%", width: "30%", top: "4%", height: "92%" }}
              aria-label="See my resume, skills, and experience"
            />
            <a
              href="#projects"
              className={styles.stickyNoteLink}
              style={{ left: "35%", width: "30%", top: "4%", height: "92%" }}
              aria-label="See my projects (Design. Build. Deliver.)"
            />
            <a
              href="#internships"
              className={styles.stickyNoteLink}
              style={{ left: "68%", width: "30%", top: "4%", height: "92%" }}
              aria-label="See my internship logs (Built. Tested. Delivered.)"
            />
          </div>
        </div>

        {/* Development Flow Blackboard (Second Column) */}
        <div className={styles.blackboardContainer}>
          <Image
            className={styles.blackboardImage}
            src="/dev_flow_blackboard.png"
            alt="My Development Flow Blackboard: UX Research, UI Design, Prototype, Frontend Development, Backend Development, Testing"
            width={1024}
            height={578}
            priority
          />
        </div>
      </section>

      {/* Bottom Section: Follow the Flow Trigger and Paper Airplane Trail */}
      <div className={styles.bottomSection}>
        <a href="#projects" className={styles.followFlowLink} aria-label="Follow the flow to Selected Works">
          <Image
            className={styles.followFlowImage}
            src="/follow_the_flow.png"
            alt="Follow the Flow - Scroll down to Selected Works"
            width={120}
            height={157}
          />
        </a>

        <div className={`${styles.airplaneTrailWrapper} airplaneTrailBlock airplaneTrailAlignLeft`}>
          <Image
            className={styles.airplaneTrailImage}
            src="/paper_airplane_trail_left.png"
            alt=""
            width={1024}
            height={132}
          />
        </div>
      </div>
    </div>
  );
};

export default FrameComponent1;
