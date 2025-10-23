// ui.js – mostra nome e punteggio in dashboard, gestisce logout
import { apiMe, apiLogout } from './api.js';

const nameEl = document.getElementById('dash-username');
const scoreEl = document.getElementById('dash-score');
const logoutBtn = document.getElementById('logout-btn');

(async function init(){
  try {
    const me = await apiMe();
    if (nameEl) nameEl.textContent = me.username || '-';
    if (scoreEl) scoreEl.textContent = (me.scores && me.scores.total) || 0;
  } catch {
    // non loggato
    if (nameEl) location.href = 'login.html';
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', async ()=>{
      await apiLogout();
      location.href = 'index.html';
    });
  }
})();
