//Styles
import styles from "./Hero.module.css";

//Functional Component
export default function Hero() {
  return (
    <div id = "hero" className={styles.main_container}>
      <div className={styles.left_container}>
        <div className={styles.img_container}>
          <img id={styles.image1} src="Hero Mandala.png" alt="logo" loading = "lazy" />
          <img id={styles.image2} src="VFilms Logo.png" alt="logo" loading = "lazy"/>
        </div>
      </div>
      <div className={styles.right_container}>
        <div className={styles.slogan_container}>
          <p id = {styles.slogan}>
            Varnan is where stories find
            <br />
            their voice and form
          </p>
        </div>
        <div className={styles.category_section}>
          <span className={styles.category}>Films</span>
          <span className={styles.category}>Brands</span>
          <span className={styles.category}>Arts</span>
        </div>
        <div className={styles.about_section}>
          <p id = {styles.about_prev}>
            Since 2009, V’ve been telling stories - stories of people, their
            journeys, and the places that shape them. Some begin in polished
            boardrooms, others in humble village squares. But every story starts
            the same way - by listening with intention. V believes it takes
            trust, patience, and an eye for the unseen to capture what truly
            matters. V doesn’t just tell stories - V honors them.
          </p>
        </div>
      </div>
    </div>
  );
}
