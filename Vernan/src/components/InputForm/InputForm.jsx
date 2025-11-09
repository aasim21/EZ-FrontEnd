//Styles
import styles from "./InputForm.module.css";

//Hooks
import { useState } from "react";

//Service Functions
import { handleContactForm } from "../../services/contactService";


//Local Components
import Loader from "../Loader/Loader";

//Functional Component
export default function InputForm() {
 async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    try {

      if(phoneNo && phoneNo.length<10){
        throw new Error("Enter Complete Phone No");
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!emailRegex.test(email)){
        throw new Error("Please Enter a valid Email");
      }
      if (name && email && message) {
        const result = await handleContactForm(name, email, phoneNo, message);
        if(result) {
          alert("Form Submitted");
          setName('');
          setEmail('');
          setPhoneNo('');
          setMessage('');
        }
      } else {
        throw new Error("Required fields must be filled");
      }
    } catch (error) {
      alert(error);
    }finally{
      setIsLoading(false);
    }
  }

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  return (
    <form onSubmit={handleSubmit} className={styles.form_cont}>
      <input
        name="fullname"
        type="text"
        placeholder="Your Name*"
        onChange={(e) => setName(e.target.value)}
        value={name}
        required
      />
      <input
        name="emailID"
        type="email"
        placeholder="Your Email*"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        required
      />
      <input
        name="phoneNo"
        inputMode="numeric"
        pattern="[0-9]*"
        type="text"
        placeholder="Phone"
        min="0"
        onChange={(e) => {
          const value = e.target.value;
          if(/^\d*$/.test(value) && value.length<=10){
            setPhoneNo(value);
          }
          }}
        value={phoneNo}
      />
      <textarea
        name="message"
        rows="5"
        placeholder="Your Message*"
        onChange={(e) => setMessage(e.target.value)}
        value={message}
        required
      />
      <button className={styles.submit_btn} type="submit" disabled = {isLoading}>
        {isLoading ? <Loader size = {1.1} color = {"#fff"}/> : "Submit"}
      </button>
    </form>
  );
}
