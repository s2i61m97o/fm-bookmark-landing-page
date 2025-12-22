import styles from "./AccordionToggle.module.scss"

export default function Toggle() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="12" className={styles.toggleSvg}>
      <path fill="none" stroke="var(--logo-closed)" stroke-width="3" d="M1 1l8 8 8-8" />
    </svg>
  );
}
