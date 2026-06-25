import type { NextPage } from "next";
import Image from "next/image";
import Container from "./container";
import styles from "./frame-component3.module.css";

export type FrameComponent3Type = {
  className?: string;
};

const FrameComponent3: NextPage<FrameComponent3Type> = ({ className = "" }) => {
  return (
    <div className={`${styles.internshipWrapper} ${className}`}>
      <div className={styles.internshipLayoutGrid}>
        
        {/* Main Log Card (Lined Paper style) */}
        <section className={styles.logCard}>
          <div className={styles.logHeader}>
            <div className={styles.companyInfo}>
              <h2 className={styles.companyName}>KG Agile, Coimbatore</h2>
              <div className={styles.metaDataGroup}>
                <div className={styles.metaRow}>
                  <Image width={10} height={12} alt="" src="/Icon7.svg" />
                  <span>Remote Office</span>
                </div>
                <div className={styles.metaRow}>
                  <Image width={11} height={12} alt="" src="/Icon8.svg" />
                  <span>Feb/2026 - Present</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.logBody}>
            <Container
              icon="/Icon9.svg"
              text="The Role: Full Stack Product Intern"
              duringMyInternshipAtKGAgile={`During my internship at KG Agile, I contributed to the development of modern web applications by working across both frontend and backend technologies. I collaborated with the team to build responsive user interfaces, integrate APIs, and enhance overall user experience through clean and scalable solutions.`}
            />
            
            <div className={styles.keyResponsibilitiesSection}>
              <h4 className={styles.responsibilitiesTitle}>KEY RESPONSIBILITIES</h4>
              <ul className={styles.responsibilitiesList}>
                <li>Built full-stack applications with Next.js, React.js, Express.js, and MongoDB.</li>
                <li>Used Postman for API testing and validation.</li>
              </ul>
            </div>
          </div>

          <div className={styles.logFooter}>
            <b className={styles.logNumber}>LOG NO. 2026</b>
          </div>
          
          <Image
            className={styles.edgePattern}
            width={737}
            height={45}
            alt=""
            src="/Mask Group3@2x.png"
          />
        </section>

        {/* Side Accents (Photo & Sticky Note) */}
        <section className={styles.sideAccents}>
          {/* Polaroid Photo */}
          <div className={`${styles.polaroidPhoto} hover-lift`}>
            <div className={styles.tapeAccent} />
            <div className={styles.photoFrame}>
              <Image
                className={styles.photoImage}
                width={220}
                height={200}
                alt="Workspace"
                src="/Background3@2x.png"
              />
            </div>
            <div className={styles.photoLabel}>
              "The daily grind in the home lab."
            </div>
          </div>

          {/* Lesson Learned Sticky Note */}
          <div className={`${styles.lessonSticky} hover-lift`}>
            <div className={styles.stickyFold} />
            <div className={styles.stickyHeader}>
              <Image width={15} height={20} alt="" src="/Icon10.svg" />
              <span>LESSON LEARNED</span>
            </div>
            <p className={styles.stickyContent}>
              "Simple, user-focused solutions create the best experiences."
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default FrameComponent3;
