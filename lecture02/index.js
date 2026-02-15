const express = require('express');
const dotenv = require('dotenv');
const logger = require('./utils/logger');
const userRoutes = require('./routes/userRoute');

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(logger);


app.get('/', (req, res) => {
    res.send('Hello server side development!');
});

app.use('/api/users', userRoutes);

app.post('/log', (req, res) => {
    console.log('Headers', req.headers);
    console.log('Body', req.body);
    res.send('logging request details')
})

app.get('/search', (req, res) => {
    const {keyword, page} = req.query;
    res.send(`You searched for ${keyword} on page ${page}`);
})

app.get('/error', (req, res, next) => {
    const error = new Error('Something went wrong!');
    next(error)
})

//Error handling middleware
app.use((err,req, res, next) => {
    console.error(err.stack);
    res.status(500).json({message: 'Internal server error'})
})

//unknown route handler
app.use((req, res,next) => {
    res.status(404).json({message: "Route not found"})
    next();
})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})