import express from 'express';
import bodyParser from 'body-parser';
import jobRoutes from './jobs';

const app = express();
app.use(bodyParser.json());


app.get('/', (req, res) => {
  res.send('<h1>Welcome to the Job Board API</h1><p>Use <a href="/jobs">/jobs</a> to view or post jobs.</p>');
});

app.use('/jobs', jobRoutes);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
