// Follows the system theme unless the visitor picks one. Loaded in <head> so the theme is set before the page paints.
const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: dark)');
const apply = () => root.classList.toggle('dark', 'theme' in localStorage ? localStorage.theme === 'dark' : system.matches);

apply();
system.addEventListener('change', apply);

// Flips the theme; flipping back to the system's own theme goes back to following the system.
addEventListener('click', e => {
    if (!e.target.closest('[data-theme-toggle]')) return;
    const dark = !root.classList.contains('dark');
    if (dark === system.matches) localStorage.removeItem('theme');
    else localStorage.theme = dark ? 'dark' : 'light';
    apply();
});
