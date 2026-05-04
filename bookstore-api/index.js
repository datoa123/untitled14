require('dotenv').config({ path: './index.env' });

const express = require('express');
const connectDB = require('./db');

const app = express();

app.use(express.json());

connectDB();

const authorRoutes = require('./routes/authorRoutes');
const bookRoutes = require('./routes/bookRoutes');

app.use('/authors', authorRoutes);
app.use('/books', bookRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});