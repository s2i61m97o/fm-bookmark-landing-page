import clsx from "clsx";
import Button from "../Button/Button";
import errorIcon from "/images/icon-error.svg";
import styles from "./CallToAction.module.scss";
import {useState} from "react";

export default function CallToAction() {
  const [activeError, setActiveError] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(data.email)) {
      setActiveError(true);
    } else {
      setActiveError(false);
    }
  }

  console.log(activeError);

  return (
    <section className={styles.container}>
      <div>
        <p>35,000+ already joined</p>
        <h2>Stay up-to-date with what we're doing</h2>
        <form method="post" onSubmit={onSubmit}>
          <div className={clsx(styles.error, activeError && styles.active)}>
            <p>Whoops, make sure it's an email!</p>
            <input
              // type="email"
              placeholder="Enter your email address"
              name="email"
            />
            <img src={errorIcon} />
          </div>

          <Button variant="highlight" type="Submit">
            Contact Us
          </Button>
        </form>
      </div>
    </section>
  );
}
