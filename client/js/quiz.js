// quiz.js – controlla login, scarica domande, avanza automatico
import { apiMe, apiGetQuestions, apiAddPoint, apiSaveSession } from './api.js';

const startBox = document.getElementById('start-box');
const quizBox  = document.getElementById('quiz-box');
const endBox   = document.getElementById('end-box');

const selLevel = document.getElementById('level-select');
const inpCount = document.getElementById('count-input');
const btnStart = document.getElementById('start-btn');

const elText   = document.getElementById('q-text');
const elLevel  = document.getElementById('q-level');
const elCounter= document.getElementById('q-counter');
const elForm   = document.getElementById('q-form');
const elFb     = document.getElementById('q-feedback');

const endCorrect = document.getElementById('end-correct');
const endTotal   = document.getElementById('end-total');
const btnRestart = document.getElementById('restart-btn');
const btnLB      = document.getElementById('leaderboard-btn');

let S = null; // { level, pool, index, total, correct }
let locked = false;

async function ensureLogged() {
  try { await apiMe(); return true; }
  catch { alert('Devi fare login'); location.href='login.html'; return false; }
}

async function startQuiz(){
  const ok = await ensureLogged(); if (!ok) return;
  const level = selLevel.value;
  const desired = Math.max(1, Math.min(10, Number(inpCount.value)||10));
  const pool = await apiGetQuestions({ level, limit: desired }).catch(()=>[]);
  if (!pool.length) return alert('Niente domande per questo livello');
  S = { level, pool, index:0, total: pool.length, correct:0 };
  locked=false;
  startBox.style.display='none'; endBox.style.display='none'; quizBox.style.display='block';
  render();
}

function render(){
  const q = S.pool[S.index];
  elLevel.textContent = 'Livello: ' + S.level;
  elCounter.textContent = (S.index+1) + '/' + S.total;
  elText.textContent = q.text;
  elForm.innerHTML = q.options.map((opt,i)=>`
    <label class="option"><input type="radio" name="choice" value="${i}"> ${opt}</label>
  `).join('') + '<button class="btn" type="submit">Rispondi</button>';
  elFb.textContent=''; locked=false;
}

elForm.addEventListener('submit', async (e)=>{
  e.preventDefault();
  if (locked) return; locked=true;
  const fd = new FormData(elForm);
  const choice = Number(fd.get('choice'));
  if (Number.isNaN(choice)) { locked=false; return alert('Seleziona una risposta'); }
  const q = S.pool[S.index];
  const ok = (choice === q.correctIndex);
  elForm.querySelectorAll('input[type="radio"]').forEach(r=>r.disabled=true);
  const btn = elForm.querySelector('button[type="submit"]'); if (btn) btn.disabled=true;
  if (ok){ elFb.innerHTML = '<span class="alert ok">✅ Corretto! +1</span>'; await apiAddPoint({ level:S.level, delta:1}); S.correct++; }
  else { elFb.innerHTML = `<span class="alert err">❌ Errato. Giusto: <b>${q.options[q.correctIndex]}</b></span>`; }
  setTimeout(next, 900);
});

function next(){ S.index++; if (S.index>=S.total) done(); else render(); }

function done(){
  quizBox.style.display='none'; endBox.style.display='block';
  endCorrect.textContent = S.correct; endTotal.textContent = S.total;
  apiSaveSession({ level:S.level, correct:S.correct, total:S.total }).catch(()=>{});
}

btnStart.addEventListener('click', startQuiz);
btnRestart.addEventListener('click', ()=>{ endBox.style.display='none'; startBox.style.display='block'; });
btnLB.addEventListener('click', ()=>{ const lvl=encodeURIComponent(S?.level||'total'); location.href='leaderboard.html?cat='+lvl; });
