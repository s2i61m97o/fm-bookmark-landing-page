import clsx from "clsx";
import styles from "./Button.module.scss";

export default function Button({children, variant, type, clickFunction}) {
  return (
    <button
      className={clsx(styles.btn, styles[variant])}
      type={type}
      onClick={clickFunction}
    >
      {children}
    </button>
  );
}
