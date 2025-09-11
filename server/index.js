// server.js (main file)
const express = require('express');
const dbConnect = require('./config/dbConnect');
const dotenv = require('dotenv').config();
const authRoutes = require('./routes/authRoutes');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const cors = require('cors'); // Removed duplicate import

const app = express();
const port = process.env.PORT || 3000;

dbConnect();

// CORS configuration - removed duplicate
app.use(cors({ 
    origin: ["http://localhost:5173"], 
    credentials: true 
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/api/user', authRoutes);

app.listen(port, () => {
    console.log(`Example app listening on port ${port} check : http://localhost:${port}/`);
});
