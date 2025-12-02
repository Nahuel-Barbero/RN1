import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes';

import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Log middleware para ver todas las requests
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Endpoint ping para probar disponibilidad
app.get('/api/ping', (_req, res) => {
  res.json({ success: true, message: 'pong' });
});

app.use('/api/auth', authRoutes);

const PORT = Number(process.env.PORT) || 3000;
const server = app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
server.on('error', (err) => console.error('Error servidor:', err));
