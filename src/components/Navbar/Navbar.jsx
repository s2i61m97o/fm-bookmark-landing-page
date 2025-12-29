import {useEffect, useState} from "react";
import Logo from "../component-assets/Logo";
import hamburgerIcon from "/images/icon-hamburger.svg";
import closeIcon from "/images/icon-close.svg";
import styles from "./Navbar.module.scss";
import clsx from "clsx";
import NavList from "./NavList";
import Socials from "../component-assets/Socials";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (menuOpen) {
      document.body.classList.add("no-scroll");
      // document.querySelector("html").classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
      // document.querySelector("html").classList.remove("no-scroll");
    }

    return () => {
      document.body.classList.remove(styles.noScroll);
      // document.querySelector("html").classList.remove(styles.noScroll);
    };
  }, [menuOpen]);

  return (
    <>
      <nav className={clsx(styles.container, menuOpen && styles.containerOpen)}>
        <Logo styleClass={styles.logoOpen} />
        <button
          onClick={toggleMenu}
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-label="menu"
          aria-controls="navigation"
        >
          <img
            src={menuOpen ? closeIcon : hamburgerIcon}
            alt="menu toggle icon"
          />
        </button>
        <div className={clsx(styles.offcanvas, menuOpen && styles.open)}>
          <NavList login />
          {menuOpen && <Socials />}
        </div>
      </nav>
    </>
  );
}
