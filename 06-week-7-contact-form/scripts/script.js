// Get references to form elements
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('userName');
const emailInput = document.getElementById('userEmail');
const thankYouMessage = document.getElementById('thankYouMessage');

// Add submit event listener to the form
form.addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent page refresh

  const userName = nameInput.value;
  const userEmail = emailInput.value;

  thankYouMessage.textContent = `${userName}, thank you for your details. We will be in touch via ${userEmail} shortly.`;

  form.classList.add('hidden');
  thankYouMessage.classList.remove('hidden');
});
