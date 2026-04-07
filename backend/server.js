import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import predictRouter from './routes/predict.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('./uploads', express.static('uploads'));
app.use(predictRouter);

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});
