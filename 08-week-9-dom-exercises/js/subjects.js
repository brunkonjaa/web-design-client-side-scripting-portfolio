(function(){
  const numInput = document.getElementById('numSubjects');
  const makeBtn = document.getElementById('makeForm');
  const fieldsDiv = document.getElementById('fields');
  const marksForm = document.getElementById('marksForm');
  const output = document.getElementById('output');
  if(!numInput||!makeBtn) return;

  function gradeFromScore(avg){
    if(avg>=70) return 'A';
    if(avg>=60) return 'B';
    if(avg>=50) return 'C';
    if(avg>=40) return 'D';
    return 'F';
  }

  makeBtn.addEventListener('click', ()=>{
    const n = parseInt(numInput.value,10)||0;
    // inline error for invalid number
    if(n<1||n>50){
      output.textContent = 'Please choose between 1 and 50 subjects.';
      return;
    }
    output.textContent = '';
    fieldsDiv.innerHTML = '';
    for(let i=1;i<=n;i++){
      const wrapper = document.createElement('div');
      wrapper.className = 'field-row';
      const label = document.createElement('label');
      label.setAttribute('for', `s${i}`);
      label.textContent = `Subject ${i} mark:`;
      const input = document.createElement('input');
      input.type='number'; input.min=0; input.max=100; input.required=true; input.name=`s${i}`; input.id=`s${i}`; input.setAttribute('aria-describedby', `err-s${i}`);
      const err = document.createElement('div'); err.id = `err-s${i}`; err.className='field-error'; err.setAttribute('aria-live','polite');
      wrapper.appendChild(label);
      wrapper.appendChild(input);
      wrapper.appendChild(err);
      fieldsDiv.appendChild(wrapper);
    }
    marksForm.hidden = false;
    // focus first input
    const first = fieldsDiv.querySelector('input'); if(first) first.focus();
  });

  marksForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const inputs = fieldsDiv.querySelectorAll('input');
    if(!inputs.length){ output.textContent = 'Create fields first'; return; }
    let total=0; let count=0; let anyInvalid=false;
    inputs.forEach(inp=>{
      const v = Number(inp.value);
      const errEl = document.getElementById('err-' + inp.id);
      if(Number.isNaN(v) || v < 0 || v > 100){
        anyInvalid = true;
        if(errEl) errEl.textContent = 'Enter a number 0–100';
        inp.classList.add('invalid');
      } else {
        if(errEl) errEl.textContent = '';
        inp.classList.remove('invalid');
        total += v; count++;
      }
    });

    if(anyInvalid){ output.textContent = 'Please fix errors above.'; return; }

    const avg = total/count;
    const grade = gradeFromScore(avg);
    output.innerHTML = `<p>Total: ${total.toFixed(2)}</p><p>Average: ${avg.toFixed(2)}</p><p>Grade: <strong>${grade}</strong></p>`;
  });
})();