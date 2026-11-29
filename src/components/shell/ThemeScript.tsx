/**
 * Sets the theme before first paint to avoid a flash. Reads a saved preference,
 * falling back to the OS setting. Runs as a blocking inline script (tiny).
 */
export function ThemeScript() {
  const js = `(function(){try{var t=localStorage.getItem('nihongo-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
