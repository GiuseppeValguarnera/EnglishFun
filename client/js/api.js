// api.js – helper molto semplice per chiamare il backend
const API = 'http://127.0.0.1:3000/api';

function jfetch(path, options = {}) {
  const opt = {
    method: options.method || 'GET',
    credentials: 'include',
    headers: { ...(options.headers || {}) }
  };
  if (options.body) {
    opt.headers['Content-Type'] = 'application/json';
    opt.body = options.body;
  }
  return fetch(API + path, opt).then(async (res) => {
    const data = await res.json().catch(()=> ({}));
    if (!res.ok) return Promise.reject(data && data.error ? data : { error:'Errore di rete' });
    return data;
  });
}

// AUTH
export function apiRegister({ username, email, password }) {
  return jfetch('/auth/register', { method:'POST', body: JSON.stringify({ username, email, password }) });
}
export function apiLogin({ username, password }) {
  return jfetch('/auth/login', { method:'POST', body: JSON.stringify({ username, password }) });
}
export function apiLogout() {
  return jfetch('/auth/logout', { method:'POST' });
}
export function apiMe() { return jfetch('/me'); }

// QUESTIONS
export function apiGetQuestions({ level, limit = 10 }) {
  const qs = new URLSearchParams({ level, limit: String(limit) });
  return jfetch('/questions?' + qs.toString());
}

// SCORE
export function apiAddPoint({ level, delta = 1 }) {
  return jfetch('/score/increment', { method:'POST', body: JSON.stringify({ level, delta }) });
}
export function apiSaveSession({ level, correct, total }) {
  return jfetch('/score/session', { method:'POST', body: JSON.stringify({ level, correct, total }) });
}

// FRIENDS / LEADERBOARD
export function apiImportFriendUsername(friendUsername) {
  return jfetch('/friends/import', { method:'POST', body: JSON.stringify({ friendUsername }) });
}
export function apiLeaderboardGlobal({ mode = 'total', limit = 50 } = {}) {
  const qs = new URLSearchParams({ mode, limit: String(limit) });
  return jfetch('/friends/leaderboard?' + qs.toString());
}
export function apiLeaderboardFriends({ mode = 'total' } = {}) {
  const qs = new URLSearchParams({ mode });
  return jfetch('/friends/leaderboard/friends?' + qs.toString());
}
