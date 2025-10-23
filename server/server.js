// server/server.js
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './src/app.js';

dotenv.config();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL;


if (!MONGO_URL) {
  console.error('❌ MONGO_URL non definita. Crea server/.env con la stringa Atlas.');
  process.exit(1);
}

mongoose.connect(MONGO_URL).then(() => {
  console.log('✅ MongoDB connesso');
  app.listen(PORT, () => console.log('✅ API su http://localhost:' + PORT));
}).catch(err => {
  console.error('❌ Connessione Mongo fallita:', err.message);
  process.exit(1);
});
