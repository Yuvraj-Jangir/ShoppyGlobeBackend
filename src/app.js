require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

// health
app.get('/', (req, res) => res.json({ message: 'ShoppyGlobe API is running' }));

// error handler (last)
app.use(errorHandler);

// connect to MongoDB and start server
const PORT = process.env.PORT || 5000;
// const MONGO_URI = process.env.MONGO_URI;
const MONGO_URI = `mongodb+srv://yuvraj:yuvraj@cluster0.sezl2qm.mongodb.net/?appName=Cluster0`;

mongoose
    .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    });