import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { FaSun, FaMoon } from 'react-icons/fa';
import './ThemeSwitcher.css';

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div className="theme-switcher">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isLight ? 'Ativar tema escuro' : 'Ativar tema claro'}
        title={isLight ? 'Ativar tema escuro' : 'Ativar tema claro'}
      >
        {isLight ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
      </button>
    </div>
  );
};

export default ThemeSwitcher;
