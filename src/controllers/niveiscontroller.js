const { PRISMA } = require("../services");

async function buscar(req,res) {
        try {
            const niveis = await PRISMA.niveis.findMany({
                orderBy: {id: 'asc'}
            });
            res.json(niveis);

        } catch (error) {
            res.status(500).json({ description: 'Erro: ' + error.message, type: 'error' });
        }
}

async function criar(req,res) {
        try {
            const niveis = await PRISMA.niveis.create({
                data: req.body
            });
            res.status(201).json({
                description: 'Nível criado com sucesso',
                type: 'success'
            });
            
        } catch (error) {
            res.status(500).json({ description: 'Erro ao criar o nível', type: 'error' });
        }
}

async function editar(req,res) {
        try {
            const niveis = await PRISMA.niveis.update({
                where: { id: parseInt(req.params.id) },
                data: req.body
            });
            res.status(200).json({
                description: 'Nível atualizado com sucesso',
                type: 'success'
            });
        } catch (error) {
            res.status(500).json({ description: 'Erro ao atualizar o nível', type: 'error' });
        }
}

async function deletar(req,res) {
        try {
            const niveis = await PRISMA.niveis.delete({
                where: { id: parseInt(req.params.id) }
            });
            res.status(200).json({
                description: 'Nível deletado com sucesso',
                type: 'success'
            });
        } catch (error) {
            res.status(500).json({ description: 'Erro ao deletar o nível', type: 'error' });
        }
}

module.exports = {buscar, criar, editar, deletar};