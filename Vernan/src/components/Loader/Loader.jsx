//Styles
import styles from "./Loader.module.css";

export default function ({ size,color }) {
  return (
    <div
      style={{ width: `${size}rem`, height: `${size}rem`, borderColor:color }}
      className={styles.loader}
    ></div>
  );
}
