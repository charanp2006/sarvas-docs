// Apply before first paint. Preferences stay in this browser.
document.documentElement.classList.add('enhanced');
try {
  const saved = localStorage.getItem('sarvasPreviewTheme');
  document.documentElement.classList.toggle(
    'dark',
    saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches,
  );
} catch {
  /* Storage may be disabled. */
}
