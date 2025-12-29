import styles from "./Download.module.scss";
import bgDots from "/images/bg-dots.svg";
import Button from "../Button/Button";
import downloadInfo from "../../assets/downloads";

export default function Download() {
  const downloadCards = downloadInfo.map((browser) => {
    return (
      <div key={browser.browser} className={styles.card}>
        <img src={browser.logo} alt={browser.alt} className={styles.logo} />
        <div className={styles.txtWrapepr}>
          <h4>Add to {browser.browser}</h4>
          <p>Minimum version {browser.minVersion}</p>
        </div>
        <img
          src={bgDots}
          alt="background styling dots"
          className={styles.dots}
        />
        <Button variant="primary">Add & Install Extension</Button>
      </div>
    );
  });

  return (
    <section className={styles.container}>
      <div>
        <h3>Download the extension</h3>
        <p>
          We've got more browsers in the pipeline. Please do let us know if
          you've got a favourite you'd like us to prioritise.
        </p>
      </div>
      <div className={styles.cardContainer}>{downloadCards}</div>
    </section>
  );
}
