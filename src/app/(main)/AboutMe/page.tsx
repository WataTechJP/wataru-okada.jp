// src/app/about/page.tsx
import Image from "next/image";
import Card from "@/components/ui/Card";
import MainTitle from "@/components/ui/MainTitle";
import ResumeDownload from "@/components/ui/Download";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import styles from "./AboutMe.module.css";

export const metadata = {
  title: "About Me – Wataru Okada",
  description: "Profile and skills of Wataru Okada",
};

// ドットや大文字小文字が混じらないよう、アイコン名は明示的に指定
const langs = [
  { name: "HTML5", icon: "html5.svg" },
  { name: "CSS3", icon: "css3.svg" },
  { name: "JavaScript", icon: "javascript.svg" },
  { name: "Node.js", icon: "nodejs.svg" },
  { name: "React", icon: "react.svg" },
  { name: "TypeScript", icon: "typescript.svg" },
  { name: "Next.js", icon: "nextjs.svg" },
  { name: "Tailwindcss", icon: "tailwindcss.svg" },
  { name: "Java", icon: "java.svg" },
  { name: "MySQL", icon: "mysql.svg" },
  { name: "MongoDB", icon: "mongodb.svg" },
  { name: "AWS", icon: "aws.svg" },
  { name: "Firebase", icon: "firebase.svg" },
] as const;

export default function AboutMe() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.content}>
          {/* タイトル */}
          <MainTitle>About Me</MainTitle>

          <Card className={styles.card}>
            {/* プロフィール */}
            <section className={styles.section}>
              <Image
                src="/images/image1.jpg"
                alt="Profile"
                width={250}
                height={250}
                className={styles.profileImage}
              />
              <h2 className={styles.name}>Wataru Okada</h2>
              <p className={styles.jobTitle}>
                Full-Stack Web Developer / Intern
              </p>
            </section>

            {/* Biography */}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Biography</h3>
              <div className={styles.biography}>
                <p>Born: July 1, 1999 in Chiba, Japan</p>
                <p>
                  College:{" "}
                  <a
                    href="https://www.canadianctb.ca/"
                    className={styles.biographyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Canadian College of Technology and Business (Vancouver,
                    Canada)
                  </a>
                </p>
                <p>Course: Full-Stack Web Development</p>
              </div>
            </section>

            {/* Comment */}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Comment</h3>
              <div className={styles.comment}>
                <p className={styles.commentText}>
                  Hello! I’m a passionate software developer who loves creating
                  beautiful and functional web applications. I specialize in
                  both frontend and backend development and constantly seek new
                  challenges to grow my skills.
                </p>
              </div>
            </section>

            {/* Skills */}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Skills</h3>
              <div className={styles.skillsGrid}>
                {langs.map((lang) => (
                  <div key={lang.name} className={styles.skillItem}>
                    <div className={styles.skillIconWrapper}>
                      <Image
                        src={`/iconsForLang/${lang.icon}`}
                        alt={lang.name}
                        width={40}
                        height={40}
                      />
                    </div>
                    <span className={styles.skillName}>{lang.name}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Certification */}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Certification</h3>
              <div className={styles.certificationList}>
                <ul className={styles.certificationUl}>
                  <li>Oracle Certified Java Programmer, Silver SE 11</li>
                  <li>
                    Fundamental Information Technology Engineer Examination
                    <span className={styles.certificationNote}>
                      (by IPA: Information-technology Promotion Agency, Japan)
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Resume Download */}
            <div className={styles.resumeSection}>
              <ResumeDownload />
            </div>
          </Card>
        </div>
      </div>
      <Footer />
    </>
  );
}
