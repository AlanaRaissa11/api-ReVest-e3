import prisma from "../config/dbConnectPostgres.js";
import type { IProdutoRepository, ProdutoDTO, FiltroProdutoDTO } from "./IProdutoRepository.js";

export class PostgresProdutoRepository implements IProdutoRepository {

    async listar() {
        return await prisma.produto.findMany();
    }

    async buscarPorId(id: string) {
        return await prisma.produto.findUnique({
            where: { id }
        });
    }

    async buscarPorFiltro(filtros: FiltroProdutoDTO) {
        return await prisma.produto.findMany({
            where: {
                ...(filtros.nome ? { name: filtros.nome } : {}),
                ...(filtros.categoria ? { category: filtros.categoria } : {}),
                ...(filtros.descrição
                    ? {
                        description: {
                            contains: filtros.descrição,
                            mode: "insensitive",
                        },
                    }
                    : {}),
            },
        });
    }

    async cadastrar(dados: ProdutoDTO) {
        return await prisma.produto.create({
            data: {
                name: dados.name,
                category: dados.category,
                price: Number(dados.price),
                size: Number(dados.size),
                stock: Number(dados.stock),
                description: dados.description,
                ...(dados.cover !== undefined ? { cover: dados.cover } : {}),
            },
        });
    }

    async atualizar(id: string, dados: ProdutoDTO) {
        return await prisma.produto.update({
            where: { id },
            data: {
                name: dados.name,
                category: dados.category,
                price: Number(dados.price),
                size: Number(dados.size),
                stock: Number(dados.stock),
                description: dados.description,
                ...(dados.cover !== undefined ? { cover: dados.cover } : {}),
            },
        });
    }

    async atualizarParcial(id: string, dados: Partial<ProdutoDTO>) {
        return await prisma.produto.update({
            where: { id },
            data: {
                ...(dados.name !== undefined ? { name: dados.name } : {}),
                ...(dados.category !== undefined ? { category: dados.category } : {}),
                ...(dados.price !== undefined ? { price: Number(dados.price) } : {}),
                ...(dados.size !== undefined ? { size: Number(dados.size) } : {}),
                ...(dados.stock !== undefined ? { stock: Number(dados.stock) } : {}),
                ...(dados.description !== undefined ? { description: dados.description } : {}),
                ...(dados.cover !== undefined ? { cover: dados.cover } : {}),
            },
        });
    }

    async deletar(id: string) {
        try {
            await prisma.produto.delete({
                where: { id },
            });
            return true;
        } catch {
            return false;
        }
    }
}