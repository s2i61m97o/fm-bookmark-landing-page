import Button from "../Button/Button";
import styles from "./Navbar.module.scss";

export default function NavList({login}) {
  return (
    <ul id="navigation" className={styles.links}>
      <hr />
      <li>
        <a href="#">features</a>
      </li>
      <hr />
      <li>
        <a href="#">pricing</a>
      </li>
      <hr />
      <li>
        <a href="#">contact</a>
      </li>
      <hr />
      {login && (
        <Button variant="highlight">login</Button>
      )}
    </ul>
  );
}
