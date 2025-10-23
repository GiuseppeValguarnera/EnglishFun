import express from 'express';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import questionsRoutes from './routes/questions.js';
import scoreRoutes from './routes/score.js';
import friendsRoutes from './routes/friends.js';
import meRoute from './routes/me.js';

dotenv.config();

const app = express();

const MONGO_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/englishfun';
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://127.0.0.1:5500';

const allowedOrigins = [
  process.env.CLIENT_ORIGIN || 'http://127.0.0.1:5500',
  'http://127.0.0.1:5500',
  'http://localhost:5500'
];

app.use(cors({
  origin: (origin, cb) => (!origin || allowedOrigins.includes(origin)) ? cb(null, true) : cb(new Error('CORS: ' + origin)),
  credentials: true
}));


function allowedOur(origin) { return allowedOrigins.includes(origin); }

app.use(express.json());

if (!MONGO_URL) {
  console.error('❌ MONGO_URL mancante. Imposta server/.env');
  process.exit(1);
}

app.use(session({
  secret: process.env.SESSION_SECRET || 'devsecret',
  resave: false,
  saveUninitialized: false,
  cookie: { sameSite: 'lax', httpOnly: true }, // ok su same-site (localhost)
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URL })
}));


app.use('/api/auth', authRoutes);
app.use('/api/questions', questionsRoutes);
app.use('/api/score', scoreRoutes);
app.use('/api/friends', friendsRoutes);
app.use('/api/me', meRoute);

export default app;
