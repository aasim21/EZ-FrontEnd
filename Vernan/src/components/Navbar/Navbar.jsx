//Hooks
import { useState } from "react";

//Styles
import styles from "./Navbar.module.css";

//Local Components
import Menu from "../NavMenu/Menu";

//Functional Component
export default function Navbar() {
  const [toggle, setToggle] = useState(false);

  //Handling Toggling
  function handleToggle() {
    setToggle((prev) => !prev);
  }
  return (
    <div className={styles.main_container}>
      <a href = "#hero" >
      <div className={styles.logo_container}>
        <img className={styles.logo} src="VFilms Logo.png" />
      </div>
      </a>
      <div className={styles.menu_container}>
        {toggle && (
          <div className={styles.nav_menu_box}>
            <Menu />
          </div>
        )}

        <div className={styles.toggle_btn}>
          {toggle ? (
            <img
              id="closeIcon"
              onClick={handleToggle}
              className={styles.Icon}
              src="Open.png"
            />
          ) : (
            <img
              id="openIcon"
              onClick={handleToggle}
              className={styles.Icon}
              src="Menu.png"
            />
          )}
          {toggle && (
            <div className={styles.nav_menu_box_small_screen}>
              <Menu />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
