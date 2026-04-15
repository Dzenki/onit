import express from 'express';
import cors from 'cors';
import sequelize from './config/database.js';
import charactersRouter from './routes/characters.js';

const app = express();
app.use(cors());
app.use(express.json());

// Проверка подключения
sequelize.authenticate()
  .then(() => console.log('✅ Connected to PostgreSQL'))
  .catch(err => console.error('❌ Connection error:', err));

// Роуты
app.use('/api/characters', charactersRouter);

// Синхронизация БД
sequelize.sync({ alter: true }).then(() => {
  console.log('✅ Database synced');
  app.listen(5000, () => console.log('🚀 Server running on port 5000'));
});