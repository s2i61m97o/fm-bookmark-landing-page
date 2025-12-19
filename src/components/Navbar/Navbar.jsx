import {useState} from "react";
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
