const { PRISMA } = require("../services");

async function buscar(req,res) {
        try {
            const produtos = await PRISMA.produtos.findMany({
                orderBy: {id: 'asc'}
            });
            res.json(produtos);

        } catch (error) {
            res.status(500).json({ description: 'Erro: ' + error.message, type: 'error' });
        }
}

async function criar(req,res) {
        try {
            const produtos = await PRISMA.produtos.create({
                data: req.body
            });
            res.status(201).json({
                description: 'Produto criado com sucesso',
                type: 'success'
            });
            
        } catch (error) {
            res.status(500).json({ description: 'Erro ao criar o produto', type: 'error' });
        }
}

async function editar(req,res) {
        try {
            const produtos = await PRISMA.produtos.update({
                where: { id: parseInt(req.params.id) },
                data: req.body
            });
            res.status(200).json({
                description: 'Produto atualizado com sucesso',
                type: 'success'
            });
        } catch (error) {
            res.status(500).json({ description: 'Erro ao atualizar o produto', type: 'error' });
        }
}

async function deletar(req,res) {
        try {
            const produtos = await PRISMA.produtos.delete({
                where: { id: parseInt(req.params.id) }
            });
            res.status(200).json({
                description: 'Produto deletado com sucesso',
                type: 'success'
            });
        } catch (error) {
            res.status(500).json({ description: 'Erro ao deletar o produto', type: 'error' });
        }
}

module.exports = {buscar, criar, editar, deletar};