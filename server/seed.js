// server/seed.js
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Question from './src/models/Question.js';

dotenv.config();

const MONGO_URL = process.env.MONGO_URL;

const raw = [
  // 🟢 Beginner (10)
  { question: "Come si dice 'ciao' in inglese?", options: ["Hi", "Bye", "Thank you"], answer: "Hi", level: "Beginner" },
  { question: "Come si traduce 'gatto'?", options: ["Dog", "Cat", "Bird"], answer: "Cat", level: "Beginner" },
  { question: "Come si dice 'grazie'?", options: ["Sorry", "Thank you", "Please"], answer: "Thank you", level: "Beginner" },
  { question: "Come si dice 'per favore'?", options: ["Please", "Thanks", "Excuse me"], answer: "Please", level: "Beginner" },
  { question: "Come si traduce 'libro'?", options: ["Book", "Pen", "Chair"], answer: "Book", level: "Beginner" },
  { question: "Come si dice 'buongiorno'?", options: ["Good morning", "Good night", "Hello"], answer: "Good morning", level: "Beginner" },
  { question: "Come si traduce 'tavolo'?", options: ["Table", "Chair", "Desk"], answer: "Table", level: "Beginner" },
  { question: "Come si dice 'scuola'?", options: ["School", "Class", "Teacher"], answer: "School", level: "Beginner" },
  { question: "Come si traduce 'acqua'?", options: ["Water", "Wine", "Juice"], answer: "Water", level: "Beginner" },
  { question: "Come si dice 'notte'?", options: ["Day", "Night", "Evening"], answer: "Night", level: "Beginner" },

  // 🟡 Intermediate (10)
  { question: "Come si traduce 'Sto studiando inglese'?", options: ["I am studying English", "I study English", "I studied English"], answer: "I am studying English", level: "Intermediate" },
  { question: "Scegli la forma corretta: 'She ___ a book now.'", options: ["read", "reads", "is reading"], answer: "is reading", level: "Intermediate" },
  { question: "Come si dice 'andare in vacanza'?", options: ["go to work", "go on holiday", "go home"], answer: "go on holiday", level: "Intermediate" },
  { question: "Scegli la forma corretta: 'They have ___ their homework.'", options: ["do", "did", "done"], answer: "done", level: "Intermediate" },
  { question: "Come si traduce 'piove'?", options: ["It rains", "It is raining", "It rain"], answer: "It is raining", level: "Intermediate" },
  { question: "Come si dice 'Lei vive a Londra'?", options: ["She lives in London", "She live in London", "She living in London"], answer: "She lives in London", level: "Intermediate" },
  { question: "Come si traduce 'Io ho già mangiato'?", options: ["I have already eaten", "I already eat", "I am eating"], answer: "I have already eaten", level: "Intermediate" },
  { question: "Scegli il comparativo corretto: 'This test is ___ than the last one.'", options: ["harder", "more hard", "hardest"], answer: "harder", level: "Intermediate" },
  { question: "Come si traduce 'Quando ero bambino...'?", options: ["When I was a child...", "When I am a child...", "When I will be a child..."], answer: "When I was a child...", level: "Intermediate" },
  { question: "Come si dice 'Posso aiutarti?'?", options: ["Can I help you?", "I can help you?", "Could I helps you?"], answer: "Can I help you?", level: "Intermediate" },

  // 🔴 Advanced (10)
  { question: "Scegli la forma corretta: 'If I ___ known, I would have come earlier.'", options: ["had", "have", "has"], answer: "had", level: "Advanced" },
  { question: "Come si traduce 'Nonostante la pioggia, siamo usciti'?", options: ["Despite the rain, we went out", "Although raining, we went out", "Because of the rain, we went out"], answer: "Despite the rain, we went out", level: "Advanced" },
  { question: "Come si dice 'Lui è abituato a lavorare sodo'?", options: ["He is used to working hard", "He used to work hard", "He is used for work hard"], answer: "He is used to working hard", level: "Advanced" },
  { question: "Scegli il verbo corretto: 'Had I ___ that, I would have acted differently.'", options: ["know", "knew", "known"], answer: "known", level: "Advanced" },
  { question: "Come si traduce 'È ora che tu vada'?", options: ["It's time you went", "It's time you go", "It's time to go you"], answer: "It's time you went", level: "Advanced" },
  { question: "Come si dice 'Lui avrebbe dovuto dirlo'?", options: ["He should have said it", "He must have said it", "He would say it"], answer: "He should have said it", level: "Advanced" },
  { question: "Scegli la frase corretta:", options: ["Hadn't I seen him before, I would be surprised", "If I hadn't seen him before, I would be surprised", "If I saw him before, I would be surprised"], answer: "If I hadn't seen him before, I would be surprised", level: "Advanced" },
  { question: "Come si traduce 'Se solo avessi più tempo'?", options: ["If only I had more time", "If I only have more time", "If I had only more time"], answer: "If only I had more time", level: "Advanced" },
  { question: "Scegli la forma corretta: 'He denied ___ the crime.'", options: ["commit", "committing", "to commit"], answer: "committing", level: "Advanced" },
  { question: "Come si traduce 'È inutile che tu provi'?", options: ["It's no use trying", "It's useless try", "It's not worth to try"], answer: "It's no use trying", level: "Advanced" }
];


const docs = raw.map(q => {
  const idx = q.options.findIndex(o => o === q.answer);
  if (idx === -1) {
    throw new Error('Answer non presente tra le options: ' + q.question);
  }
  return {
    text: q.question,
    options: q.options,        
    correctIndex: idx,         
    level: q.level              
  };
});

try {
  await mongoose.connect(MONGO_URL);
  console.log('✅ Connesso a Mongo (seed)');

  await Question.deleteMany({});
  const res = await Question.insertMany(docs);
  console.log('✅ Domande seed inserite:', res.length);

  process.exit(0);
} catch (e) {
  console.error('❌ Seed fallito:', e.message);
  process.exit(1);
}
