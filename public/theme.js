// Run before first paint so a saved preference never flashes the other theme.
(() => {
  const key = 'portfolio-theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const validTheme = value => value === 'light' || value === 'dark' ? value : null;
  let preference = null;
  try { preference = validTheme(localStorage.getItem(key)); } catch { /* Storage may be disabled. */ }

  function apply() {
    const theme = preference || (system.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1b1d19' : '#f8f7f3');
    window.dispatchEvent(new Event('portfolio:theme-change'));
  }

  window.addEventListener('portfolio:toggle-theme', () => {
    preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, preference); } catch { /* Keep the choice for this visit. */ }
    apply();
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      preference = validTheme(event.newValue);
      apply();
    }
  });
  system.addEventListener('change', () => { if (!preference) apply(); });
  apply();
})();
