import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import sequelize from './config/database.js';
import appointmentRoutes from './routes/appointments.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.use('/api/appointments', appointmentRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'CDN Backend PostgreSQL OK' }));

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connecté (cdn_db)');
    await sequelize.sync({ force: true });
    console.log('✅ Tables appointments synchronisées');
    app.listen(PORT, () => console.log(`🚀 CDN Backend: http://localhost:${PORT}`));
  } catch (error) {
    console.error('❌ Erreur connexion DB:', error.message);
  }
};

startServer();
