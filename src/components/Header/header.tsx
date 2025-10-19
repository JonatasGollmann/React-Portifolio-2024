import { MenuIcon, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

interface HeaderProps {
  onThemeChange: (theme: string) => void;
}

export default function Header({ onThemeChange }: HeaderProps) {
  const [theme, setTheme] = useState('light');
  const [mobileMenuControl, setMobileMenuControl] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    onThemeChange(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      onThemeChange(savedTheme);
    } else {
      const defaultTheme = 'light';
      setTheme(defaultTheme);
      onThemeChange(defaultTheme);
      localStorage.setItem('theme', defaultTheme);
    }

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const sessionsItem = [
    { name: 'Sobre', href: '#about' },
    { name: 'Projetos', href: '#projects' },
    { name: 'Contato', href: '#contact' },

  ] 
  
  return (
    <header className={`font-Iceland fixed top-0 left-0 z-50 w-full ${scrolled || mobileMenuControl ? ' backdrop-blur-md bg-primary/40 shadow-md' : 'bg-primary'} ${mobileMenuControl ? 'shadow-md' : ''} transition-all duration-300`}>
       
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <img src="/icon.svg" alt="Logotipo Jonatas Gollmann" className="h-10"/>
          <nav 
            className="flex items-center justify-end gap-4 text-primary_text font-medium max-md:hidden"
          >
            {sessionsItem.map((item) => (
              <a 
                key={item.name}
                href={item.href}
                       className="hover:bg-secondary_text hover:text-primary text-secondary_text px-5 py-1.5 rounded-lg transition-all duration-300">
                {item.name}
              </a>
            ))}
            {/* <button 
              className="hover:bg-secondary_text hover:text-primary py-1.5 px-5 text-secondary_text rounded-lg transition-all duration-300"
              onClick={() => {
                const resumeUrl = '/resume.pdf'; // URL do arquivo PDF
                window.open(resumeUrl, '_blank');
              }}
            >
              Currículo
            </button> */}
            <button
              className="hover:bg-secondary_text hover:text-primary text-secondary_text rounded-lg p-1.5 transition-all duration-300"
              onClick={handleThemeToggle}
            >
              {theme === 'light' ? <Moon /> : <Sun />}
            </button>
          </nav>

          <div className="md:hidden flex items-center gap-4">
            <button
                className="hover:bg-secondary_text hover:text-primary text-secondary_text rounded-lg p-1.5 transition-all duration-300 md:hidden"
                onClick={handleThemeToggle}
              >
                {theme === 'light' ? <Moon /> : <Sun />}
            </button>
            <button className="hover:bg-secondary_text hover:text-primary text-secondary_text rounded-lg p-1.5 transition-all duration-300 md:hidden"
              onClick={() => {
                setMobileMenuControl(!mobileMenuControl);
              }}
            >
              <MenuIcon />
            </button>
          </div>

      </div>
        {mobileMenuControl && (
          <nav className="md:hidden py-6 border-t-secondary border-t w-full flex flex-col items-start">       
            {sessionsItem.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block py-3 hover:bg-secondary_text hover:text-primary text-secondary_text transition-colors"
                onClick={() => setMobileMenuControl(false)}
              >
                {item.name}
              </a>
            ))}
            {/* <button 
              className="hover:bg-secondary_text hover:text-primary text-secondary_text py-3 rounded-lg transition-all duration-300"
              onClick={() => {
                const resumeUrl = '/resume.pdf'; // URL do arquivo PDF
                window.open(resumeUrl, '_blank');
              }}
            >
              Currículo
            </button> */}
          </nav>
        )}
        </div>
    </header>
  );
}
