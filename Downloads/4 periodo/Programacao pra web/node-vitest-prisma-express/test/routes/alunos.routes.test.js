import request from 'supertest';
import { describe, it, expect, vi, beforeEach } from 'vitest';

// mocka o service usado nas rotas
vi.mock('../../src/services/alunoService.js', () => ({
  criarAluno: vi.fn(),
  listarAlunos: vi.fn(),
}));

import app from '../../src/app.js';
import { criarAluno, listarAlunos } from '../../src/services/alunoService.js';

describe('ROTAS /alunos', () => {
  beforeEach(() => vi.clearAllMocks());

  it('GET /alunos retorna lista 200', async () => {
    listarAlunos.mockResolvedValue([{ id: 1, nome: 'Ana', email: 'ana@ex.com' }]);

    const res = await request(app).get('/alunos');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([{ id: 1, nome: 'Ana', email: 'ana@ex.com' }]);
  });

  it('POST /alunos cria e retorna 201', async () => {
    criarAluno.mockResolvedValue({ id: 2, nome: 'Bob', email: 'bob@ex.com' });

    const res = await request(app)
      .post('/alunos')
      .send({ nome: 'Bob', email: 'bob@ex.com' });

    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 2, nome: 'Bob', email: 'bob@ex.com' });
  });

  it('POST /alunos erro validação 400', async () => {
    criarAluno.mockRejectedValue(new Error('Dados inválidos'));

    const res = await request(app).post('/alunos').send({ nome: 'Bob' });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Dados inválidos' });
  });
});
