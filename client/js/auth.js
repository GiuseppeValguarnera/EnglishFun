// auth.js – login/registrazione semplici + toggle password con iconcina
import { apiRegister, apiLogin } from './api.js';

// attacca al campo password un toggle con icona (mostra/nascondi)
function setupPasswordToggle(inputId, btnId) {
  const input = document.getElementById(inputId);
  const btn = document.getElementById(btnId);
  if (!input || !btn) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const show = input.type === 'password'; // se è password, la mostro
    input.type = show ? 'text' : 'password';
    // cambia iconcina (solo testo per semplicità)
    btn.textContent = show ? '🙈' : '👁️';
    // opzionale: mantieni il focus sul campo
    input.focus();
  });
}

// =================== REGISTRAZIONE ===================
const regForm = document.getElementById('register-form');
if (regForm) {
  setupPasswordToggle('reg-pass', 'reg-eye');

  regForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const f = new FormData(regForm);
    const username = (f.get('username') || '').trim();
    const email = (f.get('email') || '').trim();
    const password = f.get('password') || '';

    if (!username || !email || !password) {
      alert('Compila tutti i campi');
      return;
    }

    const btn = regForm.querySelector('button[type="submit"]');
    try {
      if (btn) { btn.disabled = true; btn.textContent = 'Creazione...'; }
      await apiRegister({ username, email, password });
      // ok: vai in dashboard
      location.href = 'dashboard.html';
    } catch (err) {
      alert(err?.error || 'Errore registrazione');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Crea account'; }
    }
  });
}

// =================== LOGIN ===================
const logForm = document.getElementById('login-form');
if (logForm) {
  setupPasswordToggle('log-pass', 'log-eye');

  logForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const f = new FormData(logForm);
    const username = (f.get('username') || '').trim();
    const password = f.get('password') || '';

    if (!username || !password) {
      alert('Inserisci username e password');
      return;
    }

    const btn = logForm.querySelector('button[type="submit"]');
    try {
      if (btn) { btn.disabled = true; btn.textContent = 'Accesso...'; }
      await apiLogin({ username, password });
      // ok: vai in dashboard
      location.href = 'dashboard.html';
    } catch (err) {
      alert(err?.error || 'Credenziali errate o errore di rete');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Entra'; }
    }
  });
}
