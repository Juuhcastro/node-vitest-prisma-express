import { Router } from 'express';
import { criarAluno, listarAlunos } from '../services/alunoService.js';

const router = Router();

router.get('/', async (_req, res) => {
  const alunos = await listarAlunos();
  res.json(alunos);
});

router.post('/', async (req, res) => {
  try {
    const novo = await criarAluno(req.body);
    res.status(201).json(novo);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
