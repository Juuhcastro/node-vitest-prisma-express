// test/unit/alunoService.test.js
import { describe, it, expect, vi, beforeEach } from 'vitest';

// mocka o prisma do caminho EXATO que será importado no service
vi.mock('../../src/db.js', () => ({
  prisma: {
    aluno: {
      create: vi.fn(),
      findMany: vi.fn(),
    },
  },
}));

import { prisma } from '../../src/db.js';
import { criarAluno, listarAlunos } from '../../src/services/alunoService.js';

describe('alunoService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('criarAluno chama prisma.aluno.create', async () => {
    prisma.aluno.create.mockResolvedValue({ id: 1, nome: 'Ana', email: 'ana@ex.com' });

    const out = await criarAluno({ nome: 'Ana', email: 'ana@ex.com' });

    expect(prisma.aluno.create).toHaveBeenCalledWith({
      data: { nome: 'Ana', email: 'ana@ex.com' },
    });
    expect(out).toEqual({ id: 1, nome: 'Ana', email: 'ana@ex.com' });
  });

  it('criarAluno lança erro se dados faltarem', async () => {
    await expect(criarAluno({ nome: 'Ana' })).rejects.toThrow('Dados inválidos');
  });

  it('listarAlunos retorna lista ordenada', async () => {
    prisma.aluno.findMany.mockResolvedValue([{ id: 1 }, { id: 2 }]);

    const lista = await listarAlunos();

    expect(prisma.aluno.findMany).toHaveBeenCalledWith({ orderBy: { id: 'asc' } });
    expect(lista).toHaveLength(2);
  });
});
