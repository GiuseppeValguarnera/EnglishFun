export function authRequired(req, res, next) {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ error: 'Login richiesto' });
  }
  next();
}
