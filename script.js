function login() {
  // Get input elements and result paragraph
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const result = document.getElementById('result');

  // Get the values entered by the user
  const enteredUsername = usernameInput.value;
  const enteredPassword = passwordInput.value;

  // Define correct credentials (hardcoded for simplicity—don't do this in real apps!)
  const correctUsername = 'Haris';
  const correctPassword = 'password123';

  // Check conditions
  const isCorrectUsername = enteredUsername === correctUsername;
  const isCorrectPassword = enteredPassword === correctPassword;

  if (isCorrectUsername && isCorrectPassword) {
    result.innerHTML = 'Welcome ' + correctUsername + '!';
    result.style.color = 'green';  // Bonus: Make it green for success
  } else if (isCorrectUsername && !isCorrectPassword) {
    result.innerHTML = 'Wrong password';
    result.style.color = 'red';
  } else {
    result.innerHTML = 'Wrong password/username';
    result.style.color = 'red';
  }

  // Clear inputs after login attempt (good UX)
  usernameInput.value = '';
  passwordInput.value = '';
}