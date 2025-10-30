import express from 'express';
import alunos from './routes/alunos.js';

const app = express();
app.use(express.json());
app.use('/alunos', alunos);

export default app;
