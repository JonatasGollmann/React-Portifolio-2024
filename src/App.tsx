import { useState } from "react";
import About from "./common/aboutSection";
import Contact from "./common/contactSection";
import Landing from "./common/landingSection";
import Footer from "./components/Footer/footer";
import Header from "./components/Header/header";


function App() {
  const [theme, setTheme] = useState('light');

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
  };

  return (
    <>
      <div className={`flex flex-col font-Gantari ${theme === 'dark' ? 'dark' : ''}`}>
        <Header onThemeChange={handleThemeChange} />
        <main className="bg-gradient-to-tr to-primary from-secondary transition-all duration-500">
          <Landing />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
