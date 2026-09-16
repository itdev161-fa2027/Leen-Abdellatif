import express from 'express';
import mongoose from 'mongoose';
import config from 'config';

// Initialize express application
const app = express();

const db = config.get('mongoURI');

mongoose.connect(db)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));
    
// API endpoints
app.get('/', (req, res) => {
    res.send('http get request sent to root api endpoint')
});

// Connection listener
app.listen(3000, () => console.log('Express server running on port 3000'));