import express from 'express';
import emailRoutes from './routes/emailRoutes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'Email Template Generator',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/email', emailRoutes);

app.use(errorHandler);

export default app;
