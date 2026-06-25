import type { NextPage } from "next";
import Image from "next/image";
import styles from "./about-section.module.css";

export type AboutSectionProps = {
  className?: string;
};

const AboutSection: NextPage<AboutSectionProps> = ({ className = "" }) => {
  return (
    <section className={`${styles.aboutContainer} ${className}`} id="about">
      <div className={styles.aboutGrid}>
        {/* Left Column: Text & Feature Pillars */}
        <div className={styles.leftColumn}>
          {/* Design for Life Tag */}
          <div className={styles.designTagWrapper}>
            <Image
              className={styles.designTag}
              src="/design_for_life_tag.png"
              alt="Design for Life"
              width={160}
              height={66}
              priority
            />
          </div>

          {/* Title */}
          <h2 className={styles.aboutTitle}>
            Designing solutions.<br />
            Building{" "}
            <span className={styles.impactWord}>
              impact
              <Image
                className={styles.scribbleUnderline}
                width={182}
                height={35}
                alt=""
                src="/Group 9.svg"
              />
            </span>
          </h2>

          {/* Paragraph */}
          <p className={styles.aboutDesc}>
            I'm a UI/UX Designer and Full Stack Developer who enjoys turning
            complex problems into simple, intuitive, and meaningful digital
            experiences. I focus on creating clean interfaces and building
            scalable solutions that make a real impact.
          </p>

          {/* Feature Pillars Image */}
          <div className={styles.pillarsWrapper}>
            <Image
              className={styles.pillarsImage}
              src="/feature_pillars.png"
              alt="Problem Solver, UI/UX Focused, Full Stack Builder, Impact Driven features"
              width={1024}
              height={404}
              layout="responsive"
            />
          </div>
        </div>

        {/* Right Column: Collage (Polaroid + Snapshot Sticky Note) */}
        <div className={styles.rightColumn}>
          <div className={styles.collageContainer}>
            {/* Polaroid Photo */}
            <div className={styles.polaroidWrapper}>
              <Image
                className={styles.polaroidImage}
                src="/polaroid_photo.png"
                alt="Hariharan - Polaroid Photo"
                width={756}
                height={864}
                priority
              />
            </div>

            {/* Snapshot Sticky Note */}
            <div className={styles.snapshotWrapper}>
              <Image
                className={styles.snapshotImage}
                src="/snapshot_sticky_note.png"
                alt="Snapshot Note"
                width={515}
                height={567}
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Background Airplane Trail running across the bottom */}
      <div className={`${styles.airplaneTrailWrapper} airplaneTrailBlock airplaneTrailAlignRight`}>
        <Image
          className={styles.airplaneTrailImage}
          src="/paper_airplane_trail.png"
          alt=""
          width={1024}
          height={102}
        />
      </div>
    </section>
  );
};

export default AboutSection;
