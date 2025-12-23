import {useState} from "react";
import clsx from "clsx";
import styles from "./Features.module.scss";
import Button from "../Button/Button";

export default function Features() {
  const [activeTab, setActiveTab] = useState(1);

  function showTab(tab) {
    setActiveTab(tab);
  }

  const featureData = [
    {
      tab: 1,
      btnTxt: "simple bookmarking",
      title: "Bookmark in one click",
      content:
        "Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.",
      img: "/images/illustration-features-tab-1.svg",
      alt: "one click illustration"
    },
    {
      tab: 2,
      btnTxt: "speedy searching",
      title: "Intelligent search",
      content:
        "Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks.",
      img: "/images/illustration-features-tab-2.svg",
      alt: "intelligent search illustration"
    },
    {
      tab: 3,
      btnTxt: "easy sharing",
      title: "Share your bookmarks",
      content:
        "Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button.",
      img: "/images/illustration-features-tab-3.svg",
      alt: "share illustration"
    },
  ];

  const featureBtns = featureData.map((f) => {
    return (
      <button
        key={f.tab}
        className={clsx(styles.btn, activeTab === f.tab && styles.activeTab)}
        onClick={() => showTab(f.tab)}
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
          <img src={f.img} alt={f.alt}/>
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
