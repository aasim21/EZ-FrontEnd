//Global Style
import "./App.css";

//Local Components
import Hero from "./Sections/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import ContactUs from "./Sections/ContactUS/ContactUs";
// App Component
function App() {
  return (
    <div className="main_container">
      <Navbar />
      <Hero />
      <ContactUs />
    </div>
  );
}

export default App;
