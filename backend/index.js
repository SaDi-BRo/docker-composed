import esxpress from 'express';
const app = esxpress();
const PORT = 3000;

app.get('/health', (req, res) => {
  res.send('Hello from the backend!');
});

app.get('/some-number', (req, res) => {
  res.json([1]);
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
