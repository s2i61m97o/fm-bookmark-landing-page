import {useState} from "react";
import clsx from "clsx";
import styles from "./Features.module.scss";
import Button from "../Button/Button";
import featureData from "../../assets/features";

export default function Features() {
  const [activeTab, setActiveTab] = useState(1);

  function showTab(tab) {
    setActiveTab(tab);
  }

  const featureBtns = featureData.map((f) => {
    return (
      <button
        key={f.tab}
        className={clsx(styles.btn, activeTab === f.tab && styles.activeTab)}
        onClick={() => showTab(f.tab)}
        aria-label={f.btnTxt}
      >
        {f.btnTxt}
      </button>
    );
  });

  const featureContent = featureData.map((f) => {
    return (
      <article
        key={f.tab}
        className={clsx(
          styles.featureContent,
          activeTab === f.tab && styles.activeContent
        )}
      >
        <div className={styles.illustrationContainer}>
          <img src={f.img} alt={f.alt} />
          <div className={styles.backdrop}></div>
        </div>
        <div className={styles.txtContent}>
          <h3>{f.title}</h3>
          <p>{f.content}</p>
          <Button variant="primary">more info</Button>
        </div>
      </article>
    );
  });

  return (
    <section className={styles.container}>
      <div className={styles.intro}>
        <h2>Features</h2>
        <p>
          Our aim is to make it quick and easy for you to access your favourite
          websites. Your bookmarks sync between your devices so you can access
          them on the go.
        </p>
      </div>
      <div className={styles.featureTabList}>
        <hr />
        {featureBtns}
      </div>
      <div className={styles.featureContentContainer}>{featureContent}</div>
    </section>
  );
}
