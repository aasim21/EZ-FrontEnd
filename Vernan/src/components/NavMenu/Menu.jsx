//Styles
import styles from "./Menu.module.css";

//Icons
import { CiMail } from "react-icons/ci";

export default function Menu() {
  return (
    <div className={styles.nav_menu}>
      <a className={styles.links_item} >
        Stories
      </a>
      <a className={styles.links_item} >
        Thier Stories
      </a>
      <a className={styles.links_item} >
        Our Story
      </a>
      <a className={styles.links_item}>
        Varnan
      </a>
      <a className={`${styles.links_item} ${styles.contact_btn}`} href="#contactUs">
        Let's Talk
        <CiMail style={{ marginLeft: "0.5rem" }} size={24} strokeWidth={1} />
      </a>
    </div>
  );
}
