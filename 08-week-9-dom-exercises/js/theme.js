// theme.js — toggles indigo <-> light theme, persists choice, supports keyboard 't'
(function(){
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const KEY = 'preferredTheme';

  function setTheme(light){
    if(light) root.classList.add('theme-light');
    else root.classList.remove('theme-light');
    if(toggle) toggle.setAttribute('aria-pressed', String(!!light));
    localStorage.setItem(KEY, light ? 'light' : 'dark');
  }

  // initial
  const saved = localStorage.getItem(KEY);
  setTheme(saved === 'light');

  if(toggle){
    toggle.addEventListener('click', ()=>{
      const isLight = root.classList.toggle('theme-light');
      setTheme(isLight);
    });
  }

  // keyboard shortcut: 't' toggles theme (ignore input fields)
  document.addEventListener('keydown', (e)=>{
    if(e.key.toLowerCase() === 't' && !/input|textarea|select/.test(document.activeElement.tagName.toLowerCase())){
      e.preventDefault();
      const isLight = root.classList.toggle('theme-light');
      setTheme(isLight);
    }
  });
})();
