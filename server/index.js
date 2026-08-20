const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { initDatabase } = require('./config/db');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const contactRoutes = require('./routes/contact');
const statsRoutes = require('./routes/stats');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static images
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// API Routes
app.use('/api/admin', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/stats', statsRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'SAB CHEMICALS API Server',
    company: 'Siddiqui & Brothers Chemicals',
    timestamp: new Date().toISOString()
  });
});

// Serve client production build whenever available or fallback cleanly
const distPath = path.join(__dirname, '../client/dist');
const fs = require('fs');

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
      res.sendFile(path.resolve(distPath, 'index.html'));
    }
  });
} else {
  app.get('/', (req, res) => {
    res.send(`
      <div style="font-family: sans-serif; text-align: center; padding: 50px;">
        <h1 style="color: #0B192C;">SAB CHEMICALS API Server Running</h1>
        <p>Please run <code>cd client && npm run build</code> or start Vite dev server with <code>cd client && npm run dev</code>.</p>
      </div>
    `);
  });
}

// Start Server after DB Init
initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 SAB CHEMICALS Backend Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('❌ Failed to start backend server:', err);
});
