import type { NextPage } from "next";
import { useState } from "react";
import Image from "next/image";
import styles from "./frame-component2.module.css";

export type FrameComponent2Type = {
  className?: string;
};

const FrameComponent2: NextPage<FrameComponent2Type> = ({ className = "" }) => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      alert("Please fill out Name, Email, and Message fields!");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <section className={`${styles.contactSection} ${className}`}>
      <div className={styles.contactWrapper} id="contact">
        <div className={styles.sectionHeader}>
          <h2 className={styles.mainTitle}>
            Say <span className={styles.helloHighlight}>Hello</span> !!
          </h2>
          <p className={styles.sectionDesc}>
            Have an idea? Or just want to talk about pixels and code? Drop a note below and let&apos;s start something meaningful.
          </p>
        </div>

        <div className={styles.contactLayout}>
          <section className={styles.socialStickyNotes}>
            <a
              href="mailto:hariharanarav7@gmail.com"
              className={`${styles.stickyNote} ${styles.emailSticky} hover-lift`}
            >
              <div className={styles.pinAccent} />
              <div className={styles.stickyHeader}>
                <Image width={20} height={16} alt="" src="/Icon16.svg" />
                <span>Email Me</span>
              </div>
              <b className={styles.stickyDetail}>hariharanarav7@gmail.com</b>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.stickyNote} ${styles.linkedinSticky} hover-lift`}
            >
              <div className={styles.tapeAccent} />
              <div className={styles.stickyHeader}>
                <Image width={20} height={10} alt="" src="/Icon.svg" />
                <span>Network</span>
              </div>
              <b className={`${styles.stickyDetail} ${styles.linkedinDetail}`}>LinkedIn</b>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.stickyNote} ${styles.githubSticky} hover-lift`}
            >
              <div className={styles.stickyHeader}>
                <Image width={20} height={12} alt="" src="/Icon1.svg" />
                <span>Check Code</span>
              </div>
              <b className={`${styles.stickyDetail} ${styles.githubDetail}`}>GitHub</b>
            </a>

            <div className={`${styles.polaroidDeco} hover-tilt`}>
              <Image
                className={styles.decoImage}
                width={142}
                height={142}
                alt=""
                src="/Background@2x.png"
              />
              <div className={styles.decoLabel}>Design &amp; Code</div>
            </div>
          </section>

          <section className={styles.formSection}>
            <form className={styles.notebookPage} onSubmit={handleSubmit}>
              <div className={styles.notebookHeader}>
                <div className={styles.headerTitleGroup}>
                  <span className={styles.logLabel}>MESSAGE LOG</span>
                  <h3 className={styles.formTitle}>Contact Form</h3>
                </div>
                <Image width={27} height={24} alt="" src="/Icon18.svg" />
              </div>

              <div className={styles.notebookBody}>
                {submitted ? (
                  <div className={styles.successMessage}>
                    <h4>Message Sent Successfully!</h4>
                    <p>Thanks for reaching out, Hariharan will get back to you shortly.</p>
                  </div>
                ) : (
                  <>
                    <div className={styles.formRow}>
                      <div className={styles.formField}>
                        <label htmlFor="name">Your Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                        />
                      </div>

                      <div className={styles.formField}>
                        <label htmlFor="email">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formState.email}
                          onChange={handleChange}
                          placeholder="hello@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className={styles.formField}>
                      <label htmlFor="subject">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formState.subject}
                        onChange={handleChange}
                        placeholder="Project Inquiry / Feedback"
                      />
                    </div>

                    <div className={styles.formField}>
                      <label htmlFor="message">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        placeholder="What's on your mind?..."
                        rows={5}
                        required
                      />
                    </div>

                    <div className={styles.submitRow}>
                      <button type="submit" className={styles.submitButton}>
                        <span>Send Message</span>
                        <Image width={19} height={16} alt="" src="/Icon19.svg" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </form>

            <div className={styles.responseBanner}>
              <Image width={12} height={12} alt="" src="/Icon17.svg" />
              <i>Usually responds within 24 hours (or after the first cup of coffee).</i>
            </div>
          </section>
        </div>
      </div>

      <div className={`${styles.airplaneTrailWrapper} airplaneTrailBlock airplaneTrailAlignLeft`}>
        <Image
          className={styles.airplaneTrailImage}
          src="/paper_airplane_trail_left.png"
          alt=""
          width={1024}
          height={132}
          priority={false}
        />
      </div>
    </section>
  );
};

export default FrameComponent2;
