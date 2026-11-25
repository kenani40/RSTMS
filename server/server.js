const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');
const authRoutes = require('./routes/auth.js');

dotenv.config();

const app = express();

connectDB();

app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true
  })
);

app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    system: 'RSTX-SMS Core Backend Gateway'
  });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[SERVER] Site Engineer Auth Server running on port ${PORT}`);
});