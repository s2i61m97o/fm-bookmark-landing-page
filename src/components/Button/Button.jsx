import clsx from "clsx";
import styles from "./Button.module.scss";

export default function Button({children, variant}) {
  return (
    <button className={clsx(styles.btn, styles[variant])}>{children}</button>
  );
}
