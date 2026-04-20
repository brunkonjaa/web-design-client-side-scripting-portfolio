document.addEventListener('DOMContentLoaded', ()=>{
  const overlay = document.getElementById('loginOverlay');
  const form = document.getElementById('loginForm');
  const nameInput = document.getElementById('visitorName');
  const ageInput = document.getElementById('visitorAge');
  const message = document.getElementById('loginMessage');

  if(!overlay || !form) return;

  // hide page behind overlay and prevent scrolling/interaction
  document.body.style.overflow = 'hidden';
  ['main','.site-header','.site-footer'].forEach(sel=>{
    const el = document.querySelector(sel);
    if(el) el.setAttribute('aria-hidden','true');
  });
  // focus the name input for accessibility
  nameInput.focus();

  // sanitize name to letters and spaces only on input
  nameInput.addEventListener('input', ()=>{
    const clean = nameInput.value.replace(/[^a-zA-Z\s]/g,'');
    if(clean !== nameInput.value) nameInput.value = clean;
  });

  // enforce digits-only for age field
  ageInput.addEventListener('input', ()=>{
    const clean = ageInput.value.replace(/[^0-9]/g,'');
    if(clean !== ageInput.value) ageInput.value = clean;
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    message.textContent = '';
    const name = (nameInput.value||'').trim();
    const age = parseInt((ageInput.value||'').trim(),10);

    if(!name){
      message.textContent = 'Please enter your name (letters only).';
      return;
    }
    if(Number.isNaN(age)){
      message.textContent = 'Please enter your age (numbers only).';
      return;
    }
    if(age < 18){
      message.textContent = 'Access denied — no entrance for persons under 18.';
      return;
    }

    // success: hide overlay and restore page interactions
    overlay.style.display = 'none';
    overlay.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    ['main','.site-header','.site-footer'].forEach(sel=>{
      const el = document.querySelector(sel);
      if(el) el.removeAttribute('aria-hidden');
    });
    const header = document.querySelector('.site-header .container');
    if(header){
      const greet = document.createElement('div');
      greet.className = 'card';
      greet.style.marginTop = '12px';
      greet.innerHTML = `<strong>Welcome, ${escapeHtml(name)}!</strong>`;
      header.appendChild(greet);
    }
  });

  function escapeHtml(s){
    return s.replace(/[&<>\"]/g, c=>({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'
    }[c]));
  }
});
