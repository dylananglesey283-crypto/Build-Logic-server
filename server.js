const express = require('express');
const app = express();
app.use(express.json());

let data = {"00000001": "hello"};

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/data', (req, res) => {
  res.json(data);
});

app.post('/data', (req, res) => {
  data = req.body;
  res.json({ status: 'ok' });
});

app.listen(3000, () => console.log('running'));   
