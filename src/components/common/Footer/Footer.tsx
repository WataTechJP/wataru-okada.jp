"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.socialLinks}>
        {/* LinkedIn */}
        <Link
          href="https://www.linkedin.com/in/wataru-okada-509319334"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialLink}
        >
          <div className={`${styles.iconWrapper} ${styles.linkedinIcon}`}>
            <Image
              src="/icons/linkedin.svg"
              alt="LinkedIn"
              width={32}
              height={32}
              className={styles.icon}
            />
          </div>
        </Link>

        {/* GitHub */}
        <Link
          href="https://github.com/WataTechJP"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialLink}
        >
          <div className={`${styles.iconWrapper} ${styles.githubIcon}`}>
            <Image
              src="/icons/github.svg"
              alt="GitHub"
              width={32}
              height={32}
              className={styles.icon}
            />
          </div>
        </Link>

        {/* Instagram */}
        <Link
          href="https://www.instagram.com/6crazyinsane9/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialLink}
        >
          <div className={`${styles.iconWrapper} ${styles.instagramIcon}`}>
            <Image
              src="/icons/instagram.svg"
              alt="Instagram"
              width={32}
              height={32}
              className="w-8 h-8"
            />
          </div>
        </Link>

        {/* Facebook */}
        <Link
          href="https://www.facebook.com/okada.wataru.79"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialLink}
        >
          <div className={`${styles.iconWrapper} ${styles.facebookIcon}`}>
            <Image
              src="/icons/facebook.svg"
              alt="Facebook"
              width={32}
              height={32}
              className={styles.icon}
            />
          </div>
        </Link>
      </div>

      <hr className={styles.divider} />

      <p className={styles.copyright}>
        &copy; 2025 Wataru Okada. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
