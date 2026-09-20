import express from 'express';
import mongoose from 'mongoose';
import config from 'config';

// Initialize express application
const app = express();

// Configure Middleware
app.use(express.json());

const db = config.get('mongoURI');

mongoose.connect(db)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// API endpoints
app.get('/', (req, res) => {
    res.send('http get request sent to root api endpoint');
});

/**
 * @route POST api/users
 * @desc Register user
 */
app.post('/api/users', (req, res) => {
    console.log(req.body);
    res.send(req.body);
});

// Connection listener
app.listen(3000, () => console.log('Express server running on port 3000'));