// create server
const express = require('express');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth.routes');
const foodRoutes = require('./routes/food.routes');
const foodPartnerRoutes = require('./routes/food-partner.routes');
const cors = require('cors');

const app = express();

const configuredFrontendUrl = process.env.FRONTEND_URL;
const allowedOrigins = [
    configuredFrontendUrl,
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5176',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174',
    'http://127.0.0.1:5176'
].filter(Boolean);

app.use(cors({
    origin: function(origin, callback){
        if (!origin) return callback(null, true); // allow non-browser requests

        const isLocalFrontend = /^https?:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
        if (allowedOrigins.includes(origin) || isLocalFrontend) {
            return callback(null, true);
        }

        return callback(new Error('CORS policy: Origin not allowed'));
    },
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());


app.get("/", (req, res) =>{
    res.send("Hello World");
})


app.use('/api/auth', authRoutes);
app.use('/api/food', foodRoutes);
app.use('/api/food-partner', foodPartnerRoutes);

module.exports = app;
