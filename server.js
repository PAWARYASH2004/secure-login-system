const express = require('express');

const session = require('express-session');

const cookieParser = require('cookie-parser');

const path = require('path');

require('dotenv').config();

const authRoutes = require('./routes/authRoutes');

const app = express();


// Middleware
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());


// Session Configuration
app.use(session({

    secret: process.env.SESSION_SECRET,

    resave: false,

    saveUninitialized: false,

    cookie: {

        secure: false,

        httpOnly: true,

        maxAge: 1000 * 60 * 60
    }
}));


// Static Folder
app.use(express.static('views'));


// Routes
app.use('/auth', authRoutes);


// Default Route
app.get('/', (req, res) => {

    res.sendFile(
        path.join(__dirname, 'views', 'login.html')
    );
});


// Server Port
const PORT = process.env.PORT || 5000;


// Start Server
app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
});