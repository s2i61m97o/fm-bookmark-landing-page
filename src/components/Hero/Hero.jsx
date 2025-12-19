// import heroImg from "/images/illustration-hero.svg";
import contentContainer from "/images/Content Container-cropped.svg";
import styles from "./hero.module.scss";
import Button from "../Button/Button";

export default function Hero() {
  return (
    <section className={styles.container}>
      <div className={styles.illustrationContainer}>
        <img src={contentContainer} />
        <div className={styles.backdrop}></div>
      </div>
      <div className={styles.heroTextContent}>
        <h1>a simple bookmark manager</h1>
        <p>
          A clean and simple interface to organize your favourite websites. Open
          a new browser tab and see your sites load instantly. Try it for free.
        </p>
      <div className={styles.btnContainer}>
        <Button variant="primary">Get it on Chrome</Button>
        <Button variant="secondary">Get it on Firefox</Button>
      </div>
      </div>
    </section>
  );
}
