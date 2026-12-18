import { useEffect, useState } from "react"
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from "./component/Navbar"
import Hero from "./component/Hero"
import About from "./component/About"
import Skills from "./component/Skills"
// import Projects from "./component/Projects"
import Contact from "./component/Contact"
import Footer from "./component/Footer"


const App = () => {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100
    })
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    AOS.refresh()
  }, [darkMode]);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle('dark');
  };
  return (
    <div
    // className={
    //   darkMode
    //   ? 'bg-linear-to-br from-gray-900 via-[#0d182e] to-gray-900 min-h-screen'
    //   : 'bg-linear-to-br from-gray-50 to-blue-50 min-h-screen'
    // }
    
    style={{
      background: darkMode
        ? 'linear-gradient(to bottom, #0b1730 0%, #111827 50%, #1e293b 100%)'
        : 'linear-gradient(to bottom, #fff7ed 0%, #f9fafb 50%, #e5e7eb 100%)'
    }}
    className="min-h-screen"
    >
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero darkMode={darkMode} />
      <About darkMode={darkMode} />
      <Skills darkMode={darkMode} />
      {/* <Projects darkMode={darkMode} /> */}
      <Contact darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
  );
};

export default App