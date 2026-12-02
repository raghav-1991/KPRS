import { useTheme } from '@/context/ThemeContext';

export default function ThemeSwitcher() {
  const { isLight, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      className="button-circle button-circle-sm theme-switcher"
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      title={isLight ? 'Dark mode' : 'Light mode'}
    >
      <i className={`bi ${isLight ? 'bi-moon-stars' : 'bi-sun'}`}></i>
    </button>
  );
}
