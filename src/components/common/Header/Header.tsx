"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import styles from "./Header.module.css";
import { MobileMenuCloseIcon } from "./_components/MobileMenuCloseIcon";
import { MobileMenuHamburger } from "./_components/MobileMenuHamburger";

type NavItem = { name: string; href: string };
type ContactLink = { name: string; href: string };

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const pathname = usePathname();
  const contactRef = useRef<HTMLDivElement>(null);

  // スクロールでヘッダーの背景を変更
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // コンテクトメニュー外クリックで閉じる
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        contactRef.current &&
        !contactRef.current.contains(e.target as Node)
      ) {
        setIsContactOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems: NavItem[] = [
    { name: "About Me", href: "/aboutme" },
    { name: "Blog", href: "/blog" },
    { name: "Portfolio", href: "/portfolio" },
  ];

  const contactList: ContactLink[] = [
    { name: "Email", href: "mailto:wattech3371@gmail.com" },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/wataru-okada-509319334",
    },
    { name: "Facebook", href: "https://www.facebook.com/okada.wataru.79" },
  ];

  return (
    <header
      className={`${styles.header} ${
        isScrolled ? styles.headerScrolled : styles.headerDefault
      }`}
    >
      <div className={styles.container}>
        <div className={styles.headerContent}>
          <div className={styles.logoSection}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoText}>W.O.</span>
            </Link>
          </div>

          {/* Desktop ナビ */}
          <nav className={styles.desktopNav}>
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`${styles.navLink} ${
                  pathname === item.href
                    ? styles.navLinkActive
                    : styles.navLinkDefault
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Contact ドロップダウン */}
            <div className="relative" ref={contactRef}>
              <button
                onClick={() => setIsContactOpen((o) => !o)}
                className={`${styles.contactButton} ${
                  isContactOpen
                    ? styles.contactButtonActive
                    : styles.contactButtonDefault
                }`}
              >
                Contact Me
              </button>
              {isContactOpen && (
                <div className={styles.contactMenu}>
                  <div className={styles.contactMenuInner}>
                    {contactList.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className={styles.contactLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src={`/icons/${link.name.toLowerCase()}.svg`}
                          alt={link.name}
                          width={20}
                          height={20}
                          className={styles.contactIcon}
                        />
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile メニューボタン */}
          <button
            className={styles.mobileMenuButton}
            onClick={() => setIsMenuOpen((o) => !o)}
          >
            <span className={styles.srOnly}>Open menu</span>
            {isMenuOpen ? (
              /* ✕ アイコン */
              <MobileMenuCloseIcon />
            ) : (
              /* 三本線アイコン */
              <MobileMenuHamburger />
            )}
          </button>
        </div>
      </div>

      {/* Mobile ナビメニュー */}
      {isMenuOpen && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobileMenuInner}>
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`${styles.mobileNavLink} ${
                  pathname === item.href
                    ? styles.mobileNavLinkActive
                    : styles.mobileNavLinkDefault
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="relative" ref={contactRef}>
              <button
                onClick={() => setIsContactOpen((o) => !o)}
                className={styles.mobileNavLink}
              >
                Contact Me
              </button>
              {isContactOpen && (
                <div className={styles.contactMenu}>
                  <div className={styles.contactMenuInner}>
                    {contactList.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className={styles.mobileContactLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src={`/icons/${link.name.toLowerCase()}.svg`}
                          alt={link.name}
                          width={20}
                          height={20}
                          className={styles.contactIcon}
                        />
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
