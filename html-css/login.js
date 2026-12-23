const form = document.querySelector('.login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

// ページを開いたとき: 保存済みなら自動入力
const savedEmail = localStorage.getItem('email');
const savedPassword = localStorage.getItem('password');
if (savedEmail) emailInput.value = savedEmail;
if (savedPassword) passwordInput.value = savedPassword;

// Sign in を押したとき: 保存
form.addEventListener('submit', (event) => {
  event.preventDefault();
  localStorage.setItem('email', emailInput.value);
  localStorage.setItem('password', passwordInput.value);
});