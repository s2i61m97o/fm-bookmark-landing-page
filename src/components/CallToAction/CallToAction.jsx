import clsx from "clsx";
import Button from "../Button/Button";
import errorIcon from "/images/icon-error.svg";
import styles from "./CallToAction.module.scss";
import {useState} from "react";

export default function CallToAction() {
  const [activeError, setActiveError] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    console.log(e);
  }

  console.log(activeError);

  return (
    <section className={styles.container}>
      <div>
        <p>35,000+ already joined</p>
        <h2>Stay up-to-date with what we're doing</h2>
        <form action="submit">
          <div className={clsx(styles.error, activeError && styles.active)}>
            <p>Whoops, make sure it's an email!</p>
            <input
              type="email"
              placeholder="Enter your email address"
              name="email"
            />
            <img src={errorIcon} />
          </div>

          <Button variant="highlight" type="Submit" clickFunction={onSubmit}>
            Contact Us
          </Button>
        </form>
      </div>
    </section>
  );
}
