// shortcuts.js — global keyboard shortcuts: 't' theme, 'f' footer, 'l' focus login
(function(){
  document.addEventListener('keydown', (e)=>{
    // ignore when typing
    const tag = document.activeElement && document.activeElement.tagName && document.activeElement.tagName.toLowerCase();
    if(tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if(e.key.toLowerCase() === 't'){
      // theme handled in theme.js via keydown but ensure compatibility
      const evt = new KeyboardEvent('keydown', {key: 't'});
      document.dispatchEvent(evt);
    }

    if(e.key.toLowerCase() === 'f'){
      const foot = document.querySelector('.retract-footer');
      if(foot){
        const btn = foot.querySelector('.toggle'); if(btn) btn.click();
      }
    }

    if(e.key.toLowerCase() === 'l'){
      const overlay = document.getElementById('loginOverlay');
      if(overlay && overlay.style.display !== 'none'){
        const name = document.getElementById('visitorName'); if(name) name.focus();
      }
    }
  });
})();
