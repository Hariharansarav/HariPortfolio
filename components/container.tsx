import type { NextPage } from "next";
import { useMemo, type CSSProperties } from "react";
import Image from "next/image";
import styles from "./container.module.css";

export type ContainerType = {
  className?: string;
  icon: string;
  text?: string;
  duringMyInternshipAtKGAgile?: string;

  /** Style props */
  containerTop?: CSSProperties["top"];
  iconHeight?: CSSProperties["height"];
};

const Container: NextPage<ContainerType> = ({
  className = "",
  containerTop,
  icon,
  iconHeight,
  text,
  duringMyInternshipAtKGAgile,
}) => {
  const containerStyle: CSSProperties = useMemo(() => {
    return {
      top: containerTop,
    };
  }, [containerTop]);

  const iconStyle: CSSProperties = useMemo(() => {
    return {
      height: iconHeight,
    };
  }, [iconHeight]);

  return (
    <div className={[styles.container, className].join(" ")}>
      <div className={styles.heading3}>
        <div className={styles.container2} style={containerStyle}>
          <Image
            className={styles.icon}
            loading="lazy"
            width={18}
            height={21}
            sizes="100vw"
            alt=""
            src={icon}
            style={iconStyle}
          />
        </div>
        <h3 className={styles.text}>{text}</h3>
      </div>
      <div className={styles.paragraph}>
        <div className={styles.duringMyInternship}>
          {duringMyInternshipAtKGAgile}
        </div>
      </div>
    </div>
  );
};

export default Container;
