require('dotenv').config(); // Declears dotenv configuration

const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000; // Call back port from dotenv root

app.use(express.json()); // Built in middleware

app.get('/', (req, res) => { // Call back function of the handler
    res.send('My Week 2 API !');
});


app.post('/user', (req, res) => { // Call back function of the handler
    const {name, email} = req.body;
    
    if (!name.trim()) {  // Error handler
        return res.send('Please provide your name');
    }
    res.send(`Hello, ${name}`);
});


app.get('/user/:id', (req, res) => { // Call back function of the handler
    const userid = req.params.id; // Route parameter
    
    res.send(`User ${userid} profile`);
});


app.listen(PORT, () => {
    console.log(`Our server is runing on ${PORT}`);
});
