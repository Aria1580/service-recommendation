import { useEffect, useState } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark =
      localStorage.getItem('darkMode') === 'true' ||
      (!localStorage.getItem('darkMode') &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);

    setDarkMode(isDark);
    if (isDark) document.documentElement.classList.add('dark');
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);

    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  };

  return (
    <button
      onClick={toggleDarkMode}
      aria-label="Toggle dark mode"
      className="flex items-center justify-center w-10 h-10 rounded-full 
                 bg-gray-100 dark:bg-gray-800 
                 text-gray-700 dark:text-gray-300 
                 hover:bg-gray-200 dark:hover:bg-gray-700 
                 shadow-sm transition-all duration-300"
    >
      {darkMode ? (
        <FiSun size={20} className="text-yellow-500 transition-transform duration-300 transform rotate-0 hover:rotate-90" />
      ) : (
        <FiMoon size={20} className="text-indigo-500 transition-transform duration-300 transform rotate-0 hover:-rotate-90" />
      )}
    </button>
  );
};

export default ThemeToggle;
