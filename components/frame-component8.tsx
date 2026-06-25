import type { NextPage } from "next";
import Image from "next/image";
import styles from "./frame-component8.module.css";

export type FrameComponent8Type = {
  className?: string;
};

const FrameComponent8: NextPage<FrameComponent8Type> = ({ className = "" }) => {
  return (
    <section className={`${styles.ctaSection} ${className}`}>
      <div className={styles.ctaContainer}>
        <h2 className={styles.ctaTitle}>
          Let's build your next big <span className={styles.impactWord}>impact.</span>
        </h2>

        <a href="#contact" className={`${styles.conversationButton} hover-lift`}>
          <span>Start a Conversation</span>
          <Image
            className={styles.arrowIcon}
            width={16}
            height={16}
            alt=""
            src="/Icon3.svg"
          />
        </a>
      </div>

      <div className={`${styles.airplaneTrailWrapper} airplaneTrailBlock airplaneTrailAlignLeft`}>
        <Image
          className={styles.airplaneTrailImage}
          src="/paper_airplane_trail_left.png"
          alt=""
          width={1024}
          height={132}
        />
      </div>
    </section>
  );
};

export default FrameComponent8;
