const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hiiiii from Node.js! Welcome to CI/CD with Jenkins');
});

app.get('/about', (req, res) => {
    res.json({
        project: 'My First Node App',
        technology: 'Node.js',
        message: 'Learning CI/CD with Jenkins'
    });
});


app.get('/health', (req, res) => {
res.json({
status: 'OK',
message: 'Application is running successfully',
timestamp: new Date().toISOString()
});
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
