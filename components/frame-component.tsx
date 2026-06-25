import type { NextPage } from "next";
import Image from "next/image";
import Container from "./container";
import styles from "./frame-component.module.css";

export type FrameComponentType = {
  className?: string;
};

const FrameComponent: NextPage<FrameComponentType> = ({ className = "" }) => {
  return (
    <div className={`${styles.logsContainer} ${className}`}>
      
      {/* Log 2: Lakshmi Life Sciences */}
      <div className={`${styles.logRow} ${styles.logRowReversed}`}>
        <section className={styles.sideAccents}>
          <div className={`${styles.polaroidPhoto} hover-lift`} style={{ transform: 'rotate(-1deg)' }}>
            <div className={styles.tapeAccent} />
            <div className={styles.photoFrame} style={{ backgroundColor: "#ffffff" }}>
              <Image
                className={styles.photoImage}
                width={220}
                height={200}
                alt="Lakshmi Life Sciences Logo"
                src="/Background2@2x.png"
              />
            </div>
            <div className={styles.photoLabel}>
              "Backend & database logic grind."
            </div>
          </div>

          <div className={`${styles.lessonSticky} hover-lift`} style={{ transform: 'rotate(1.5deg)' }}>
            <div className={styles.stickyFold} />
            <div className={styles.stickyHeader}>
              <Image width={11} height={11} alt="" src="/Icon11.svg" />
              <span>WHAT I LEARNED</span>
            </div>
            <p className={styles.stickyContent}>
              "Building scalable applications starts with a strong backend and efficient database design."
            </p>
          </div>
        </section>

        <section className={styles.logCard}>
          <div className={styles.logHeader}>
            <div className={styles.companyInfo}>
              <h2 className={styles.companyName}>Lakshmi Life Sciences Private Limited</h2>
              <div className={styles.metaDataGroup}>
                <div className={styles.metaRow}>
                  <Image width={10} height={12} alt="" src="/Icon7.svg" />
                  <span>Remote Office</span>
                </div>
                <div className={styles.metaRow}>
                  <Image width={11} height={12} alt="" src="/Icon8.svg" />
                  <span>1 Month (Dec 2025)</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.logBody}>
            <h3 className={styles.roleTitle}>The Role: Full Stack Developer</h3>
            <p className={styles.roleDesc}>
              Worked on developing and enhancing full-stack web applications using React.js, Node.js, Express.js, and SQL databases. Contributed to API development, database integration, and responsive user interface implementation to support business workflows.
            </p>
            
            <div className={styles.keyTasksSection}>
              <h4 className={styles.tasksTitle}>HYPOTHESIS & GOALS</h4>
              <ul className={styles.tasksList}>
                <li>Built full-stack applications with React.js, Express.js, and MSSQL.</li>
                <li>Implemented CRUD operations and optimized database interactions.</li>
              </ul>
            </div>
          </div>

          <div className={styles.logFooter}>
            <b className={styles.logNumber}>LOG NO. 2025</b>
          </div>
          
          <Image
            className={styles.edgePattern}
            width={737}
            height={45}
            alt=""
            src="/Mask Group2@2x.png"
          />
        </section>
      </div>

      {/* Log 3: Ascentz Technologies (IoT) */}
      <div className={styles.logRow}>
        <section className={styles.logCard}>
          <div className={styles.logHeader}>
            <div className={styles.companyInfo}>
              <h2 className={styles.companyName}>Ascentz Technologies</h2>
              <div className={styles.metaDataGroup}>
                <div className={styles.metaRow}>
                  <Image width={10} height={12} alt="" src="/Icon7.svg" />
                  <span>IoT Training Center</span>
                </div>
                <div className={styles.metaRow}>
                  <Image width={11} height={12} alt="" src="/Icon8.svg" />
                  <span>1 Month (Nov 2023)</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.logBody}>
            <Container
              icon="/Icon13.svg"
              text="The Role: IoT Intern"
              duringMyInternshipAtKGAgile={`Explored Internet of Things (IoT) technologies through hands-on training in device connectivity, sensor integration, and real-time monitoring systems. Gained practical experience in embedded systems and smart automation concepts.`}
            />
          </div>

          <div className={styles.logFooter}>
            <b className={styles.logNumber}>LOG NO. 11/2023</b>
          </div>
          
          <Image
            className={styles.edgePattern}
            width={737}
            height={45}
            alt=""
            src="/Mask Group@2x.png"
          />
        </section>

        <section className={styles.sideAccents}>
          <div className={`${styles.lessonSticky} ${styles.blueSticky} hover-lift`} style={{ transform: 'rotate(-2deg)' }}>
            <div className={styles.stickyFold} />
            <div className={styles.stickyHeader}>
              <Image width={18} height={18} alt="" src="/Icon14.svg" />
              <span>TECH INSIGHT</span>
            </div>
            <p className={styles.stickyContent}>
              "Small connected devices can create powerful real-world solutions through automation and data-driven decisions."
            </p>
          </div>
        </section>
      </div>

      {/* Log 4: Sri Ranganathar Valves */}
      <div className={`${styles.logRow} ${styles.logRowReversed}`}>
        <section className={styles.sideAccents}>
          <div className={`${styles.lessonSticky} hover-lift`} style={{ transform: 'rotate(1.5deg)' }}>
            <div className={styles.stickyFold} />
            <div className={styles.stickyHeader}>
              <Image width={20} height={18} alt="" src="/Icon15.svg" />
              <span>LESSON LEARNED</span>
            </div>
            <p className={styles.stickyContent}>
              "Efficiency starts with organization, accuracy, and effective teamwork."
            </p>
          </div>
        </section>

        <section className={styles.logCard}>
          <div className={styles.logHeader}>
            <div className={styles.companyInfo}>
              <h2 className={styles.companyName}>Sri Ranganathar Valves</h2>
              <div className={styles.metaDataGroup}>
                <div className={styles.metaRow}>
                  <Image width={10} height={12} alt="" src="/Icon7.svg" />
                  <span>Manufacturing Industry</span>
                </div>
                <div className={styles.metaRow}>
                  <Image width={11} height={12} alt="" src="/Icon8.svg" />
                  <span>1 Week (Jan 2023)</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.logBody}>
            <h3 className={styles.roleTitle}>The Role: Administration Intern</h3>
            <p className={styles.roleDesc}>
              Supported daily administrative and operational activities by managing records, organizing documentation, and assisting in workflow coordination. Worked closely with team members to maintain accurate data and improve office efficiency.
            </p>
          </div>

          <div className={styles.logFooter}>
            <b className={styles.logNumber}>LOG NO. 01/2023</b>
          </div>
          
          <Image
            className={styles.edgePattern}
            width={737}
            height={45}
            alt=""
            src="/Mask Group2@2x.png"
          />
        </section>
      </div>

      <div className={`${styles.airplaneTrailWrapper} airplaneTrailBlock airplaneTrailAlignRight`}>
        <Image
          className={styles.airplaneTrailImage}
          src="/paper_airplane_trail.png"
          alt=""
          width={1024}
          height={102}
        />
      </div>

    </div>
  );
};

export default FrameComponent;
