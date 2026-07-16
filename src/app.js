import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.json({
        message: "Hello World",
    });
});

const port = 3000;
app.listen(port, () => console.log(`Listening on port ${port}`));