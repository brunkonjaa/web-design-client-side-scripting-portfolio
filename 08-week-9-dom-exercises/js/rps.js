(function(){
  const choices = ['rock','paper','scissors'];
  const buttons = document.querySelectorAll('[data-choice]');
  const resultEl = document.getElementById('result');
  const scoreEl = document.getElementById('score');
  const roundsEl = document.getElementById('rounds');
  const resetBtn = document.getElementById('reset');
  if(!buttons.length) return;

  let userScore=0, compScore=0, rounds=0, maxRounds=3;

  function compChoice(){
    // change choice each time: random pick ensures change
    return choices[Math.floor(Math.random()*choices.length)];
  }

  function decide(u,c){
    if(u===c) return 'tie';
    if((u==='rock'&&c==='scissors')||(u==='paper'&&c==='rock')||(u==='scissors'&&c==='paper')) return 'win';
    return 'lose';
  }

  function updateUI(){
    scoreEl.textContent = 'You: ' + userScore + ' - Computer: ' + compScore;
    roundsEl.textContent = String(rounds);
  }

  buttons.forEach(btn=>btn.addEventListener('click', ()=>{
    if(rounds>=maxRounds) return;
    const u = btn.dataset.choice;
    const c = compChoice();
    const res = decide(u,c);
    rounds++;

    if(res==='win') userScore++;
    if(res==='lose') compScore++;

    resultEl.textContent = 'You chose ' + u + '. Computer chose ' + c + '. Result: ' + res.toUpperCase() + '.';
    updateUI();

    // Bonus: stop early if user wins (i.e., reaches majority)
    if(userScore>Math.floor(maxRounds/2)){
      resultEl.textContent += '\nYou reached majority wins - game ends.';
      rounds = maxRounds; // lock further play
    }

    if(rounds>=maxRounds){
      let final = 'Tie';
      if(userScore>compScore) final = 'You win!';
      else if(compScore>userScore) final = 'Computer wins!';
      resultEl.textContent += '\nFinal: ' + final;
    }
  }));

  if(resetBtn){
    resetBtn.addEventListener('click', ()=>{
      userScore=0;compScore=0;rounds=0;resultEl.textContent='';updateUI();
    });
  }

  updateUI();
})();