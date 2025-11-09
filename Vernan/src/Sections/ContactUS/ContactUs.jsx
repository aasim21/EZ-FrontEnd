//Styles
import styles from "./ContactUs.module.css";

//Local Component
import InputForm from "../../components/InputForm/InputForm";

//Functional Component
export default function ContactUs() {
  return (
    <div id = "contactUs" className={styles.main_container}>
      <img
        id={styles.img1}
        className={styles.vector_img}
        src="Vector1.png"
        alt=""
      />
      <img
        className={styles.vector_img}
        id={styles.img2}
        src="Vector1.png"
        alt=""
      />

      <div className={styles.left_box}>
        <div className={styles.content_container}>
          <p id={styles.content}>
            Whether you have an idea, a question, or simply want to explore how
            V can work together, V’re just a message away.
            <br />
            Let’s catch up over coffee.
            <br />
            Great stories always begin with a good conversation
          </p>
        </div>
      </div>
      <div className={styles.right_box}>
        <div className={styles.contact_container}>
          <div>
            <h3 id={styles.form_heading}>Join the Story</h3>
            <p id={styles.sub_heading}>
              Ready to bring your vision to life? Let’s talk.
            </p>
          </div>
          <InputForm />
          <div className={styles.contact_links_container}>
            <a href = "vernita@varnanfilms.co.in" className = {styles.contact_links} target = "_blank">vernita@varnanfilms.co.in</a>
            <span className={styles.contact_links}>|</span>
            <span className={styles.contact_links}>+91 98736 84567</span>
          </div>
        </div>
      </div>
    </div>
  );
}
