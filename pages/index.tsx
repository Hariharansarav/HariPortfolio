import type { NextPage } from "next";
import Head from "next/head";
import FrameComponent4 from "../components/frame-component4";
import FrameComponent1 from "../components/frame-component1";
import FrameComponent7 from "../components/frame-component7";
import FrameComponent6 from "../components/frame-component6";
import FrameComponent8 from "../components/frame-component8";
import FrameComponent5 from "../components/frame-component5";
import FrameComponent3 from "../components/frame-component3";
import FrameComponent from "../components/frame-component";
import FrameComponent2 from "../components/frame-component2";
import AboutSection from "../components/about-section";
import styles from "./index.module.css";

export type PortfolioType = {};

const Portfolio: NextPage<PortfolioType> = ({}) => {
  return (
    <div className={styles.portfolioContainer}>
      <Head>
        <title>Hariharan S | UI/UX Designer & Full Stack Developer</title>
        <meta
          name="description"
          content="Portfolio of Hariharan S - UI/UX Designer and Full Stack Developer focused on clarity, performance, and meaningful digital experiences."
        />
      </Head>

      {/* Navigation Header */}
      <FrameComponent4 />

      {/* Main Sections */}
      <main className={styles.mainContent}>
        {/* Hero Section & Dev Flow */}
        <FrameComponent1 />

        {/* About Me Section */}
        <AboutSection />

        {/* Selected Works Grid */}
        <FrameComponent7 />
        <FrameComponent6 />

        {/* Call to Action Banner */}
        <FrameComponent8 />

        {/* Internship Logs */}
        <FrameComponent5 />
        <FrameComponent3 />
        <FrameComponent />

        {/* Contact Form & Socials */}
        <FrameComponent2 />
      </main>

      {/* Clean Scrapbook Footer */}
      <footer className={styles.portfolioFooter}>
        <div className={styles.footerContent}>
          <p>© {new Date().getFullYear()} Hariharan S. Designed & Built with Care.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
