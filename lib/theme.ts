export const THEME_KEY = 'kz-theme'

/** Runs in <head> before anything is drawn: the visitor's own choice if they made one, else their device's setting. */
export const themeScript = `(function(){var m=matchMedia('(prefers-color-scheme: dark)');function f(){var t;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}document.documentElement.dataset.theme=t==='dark'||t==='light'?t:m.matches?'dark':'light'}f();m.addEventListener('change',f);addEventListener('storage',f)})()`
