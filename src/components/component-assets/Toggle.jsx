import clsx from "clsx";
import styles from "./Toggle.module.scss";

export default function Toggle({openClass}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="12"
      className={clsx(styles.toggleSvg, openClass)}
    >
      <path
        fill="none"
        stroke="var(--logo-color)"
        strokeWidth="3"
        d="M1 1l8 8 8-8"
      />
    </svg>
  );
}
