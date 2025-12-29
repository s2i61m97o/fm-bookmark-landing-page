import Button from "../Button/Button";
import Toggle from "../component-assets/Toggle";
import styles from "./FAQ.module.scss";
import faqData from "../../assets/faq";

export default function FAQ() {
  const faqItems = faqData.map((faq) => {
    return (
      <span key={faq.question}>
        <details name="faq">
          <summary>
            {faq.question}
            <Toggle openClass={styles.toggleOpen} />
          </summary>
          <div className={styles.contentWrap}>
            <p className={styles.content}>{faq.answer}</p>
          </div>
        </details>
        <hr />
      </span>
    );
  });

  return (
    <section className={styles.container}>
      <h2>Frequently Asked Questions</h2>
      <p>
        Here are some of our FAQs. If you have any other questions you’d like
        answered please feel free to email us.
      </p>
      <div className={styles.accordion}>
        <hr />
        {faqItems}
      </div>
      <Button variant="primary">More Info</Button>
    </section>
  );
}
