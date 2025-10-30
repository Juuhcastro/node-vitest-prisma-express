import { prisma } from '../db.js';

export async function criarAluno({ nome, email }) {
  if (!nome || !email) throw new Error('Dados inválidos');
  return prisma.aluno.create({ data: { nome, email } });
}

export async function listarAlunos() {
  return prisma.aluno.findMany({ orderBy: { id: 'asc' } });
}
