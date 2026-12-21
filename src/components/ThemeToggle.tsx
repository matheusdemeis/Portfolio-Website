import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

function subscribe(listener: () => void) {
  window.addEventListener('portfolio:theme-change', listener);
  return () => window.removeEventListener('portfolio:theme-change', listener);
}
const isDark = () => document.documentElement.dataset.theme === 'dark';
const serverTheme = () => false;

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, serverTheme);
  return (
    <button className="theme-toggle" type="button" aria-label="Dark mode" aria-pressed={dark}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => window.dispatchEvent(new Event('portfolio:toggle-theme'))}>
      <Moon className="theme-moon" size={17} aria-hidden="true" />
      <Sun className="theme-sun" size={17} aria-hidden="true" />
    </button>
  );
}
