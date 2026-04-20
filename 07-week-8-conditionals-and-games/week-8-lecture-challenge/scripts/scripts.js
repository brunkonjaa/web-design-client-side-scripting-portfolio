/*
  scripts/scripts.js

  Purpose:
  - Handle the Welcome Portal interactions: validate name and age, render a result card,
    and offer a prompt to the quiz or an external video
  - Inputs: `#name` (text), `#age` (numeric string)
  - Outputs: removes the input card and injects a result + mini-card into the page

  Notes:
  - The code uses simple checks (if / else if / nested if) and logical operators
    (||, !). The exact 'Sam' rule is implemented in `isSam()` below (case-insensitive exact
    match of the name 'Sam')
  - External links (quiz and YouTube) are defined inline near the button handlers
*/

// Wait for button click
document.getElementById("submitBtn").addEventListener("click", checkAccess);

// Allow Enter key to submit when focus is in name or age input (silent)
['name', 'age'].forEach(function(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      checkAccess();
    }
  });
});

// Enforce digits-only while typing in the age field (silent cleaning)
const ageEl = document.getElementById('age');
if (ageEl) {
  ageEl.addEventListener('input', function() {
    // Remove any non-digit characters
    const cleaned = this.value.replace(/[^0-9]/g, '');
    if (this.value !== cleaned) {
      this.value = cleaned;
    }
  });
}

// Helper: small comment pointing out the exact 'Sam' rule
// isSam(name) returns true only when the entered name equals 'Sam' (case-insensitive)
// This is intentionally strict; to match 'Sammy' or 'Samuel' change this helper

// Checks user input and shows message
function checkAccess() {
  const name = document.getElementById("name").value.trim();
  const ageRaw = document.getElementById("age").value.trim();
  const age = ageRaw === "" ? NaN : Number(ageRaw);
  const message = document.getElementById("message");

  // Validation: separate messages for name and age
  if (!name) {
    message.textContent = "You didn't enter your name, please try again.";
    message.style.color = "red";
    return;
  }

  if (ageRaw === "" || isNaN(age)) {
    message.textContent = "You didn't enter your age, please try again.";
    message.style.color = "red";
    return;
  }

  // At this point inputs are valid; decide which result to show
  const nameLower = name.toLowerCase();

  // Simple exact 'Sam' detection (case-insensitive)
  function isSam(n) {
    if (!n) return false;
    return n.trim().toLowerCase() === 'sam';
  }

  // Remove the original card and show the appropriate result card
  const container = document.querySelector('.container');
  if (container) container.remove();

  // Create result container wrapper
  const resultWrap = document.createElement('div');
  resultWrap.style.display = 'flex';
  resultWrap.style.flexDirection = 'column';
  resultWrap.style.alignItems = 'center';
  resultWrap.style.width = '100%';

  // Create main result card
  const mainCard = document.createElement('div');
  mainCard.className = 'result-card fade-in';

  let title = '';
  let body = '';
  if (isSam(name)) {
    if (age >= 18) {
      title = 'Barred';
      body = 'Sincere apologies Sam, but you are barred!';
    } else {
      title = 'Hey Sam';
      body = 'Well Sam, you are not barred yet, but will probably be once you are 18 😂';
    }
  } else if (age >= 18) {
    title = `Welcome, ${name}!`;
    body = 'You are allowed in - enjoy! 🎉';
  } else {
    title = 'Underage';
    body = 'You are under 18 so cartoon time and glass of warm milk!';
  }

  mainCard.innerHTML = `<h2>${title}</h2><p>${body}</p>`;

  // Create mini prompt card below
  const mini = document.createElement('div');
  mini.className = 'mini-card fade-in';
  mini.innerHTML = `<div>This extra card demonstrates a second response path after validation.</div><div class="quiz-actions"><button class="btn-primary-small" id="quiz-yes">Show practice note</button><button class="btn-ghost" id="quiz-no">Play REM's Losing My Religion</button></div>`;

  // Insert into DOM
  resultWrap.appendChild(mainCard);
  resultWrap.appendChild(mini);
  document.body.appendChild(resultWrap);

  // Hook up the buttons.
  document.getElementById('quiz-yes').addEventListener('click', function() {
    message.textContent = 'Practice note: this branch could link to another exercise, a retry flow, or a help page.';
  });

  document.getElementById('quiz-no').addEventListener('click', function() {
    // Open the provided YouTube link in a new tab
    window.open('https://youtu.be/aFSAp-O5T-4?si=vDPyphYmES8AYghW', '_blank', 'noopener');
  });

  // Done, clear any previous #message text if present
  if (message) {
    message.textContent = '';
  }
}
