(function(){
  // Create the footer element dynamically so pages that include index.html get it.
  const footer = document.createElement('div');
  footer.className = 'retract-footer';
  footer.innerHTML = `
    <div class="bar">
      <div class="label">this is footer - it just sits here</div>
      <button class="toggle" aria-expanded="false" aria-controls="retractContent">▴</button>
      <div id="retractContent" class="content"><small>More footer info could go here. It retracts.</small></div>
    </div>`;

  document.body.appendChild(footer);

  const toggle = footer.querySelector('.toggle');
  const content = footer.querySelector('.content');

  function setOpen(open){
    if(open){
      footer.classList.add('open');
      toggle.textContent = '▾';
      toggle.setAttribute('aria-expanded','true');
    } else {
      footer.classList.remove('open');
      toggle.textContent = '▴';
      toggle.setAttribute('aria-expanded','false');
    }
  }

  // restore state if set in session
  const saved = sessionStorage.getItem('footerOpen') === '1';
  setOpen(saved);

  toggle.addEventListener('click', ()=>{
    const isOpen = footer.classList.toggle('open');
    setOpen(isOpen);
    sessionStorage.setItem('footerOpen', isOpen ? '1' : '0');
  });

  // close when clicking outside content on small screens
  document.addEventListener('click', (e)=>{
    if(!footer.classList.contains('open')) return;
    if(footer.contains(e.target)) return;
    setOpen(false);
    sessionStorage.setItem('footerOpen','0');
  });
})();
