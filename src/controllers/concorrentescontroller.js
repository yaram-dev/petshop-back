const { PRISMA } = require("../services");

async function buscar(req,res) {
        try {
            const concorrentes = await PRISMA.concorrentes.findMany({
                orderBy: {id: 'asc'}
            });
            res.json(concorrentes);

        } catch (error) {
            res.status(500).json({ description: 'Erro: ' + error.message, type: 'error' });
        }
}

async function criar(req,res) {
        try {
            const concorrentes = await PRISMA.concorrentes.create({
                data: req.body
            });
            res.status(201).json({
                description: 'Concorrente criado com sucesso',
                type: 'success'
            });
        } catch (error) {
            res.status(500).json({ description: 'Erro ao criar o concorrente', type: 'error' });
        }
}

async function editar(req,res) {
        try {
            const concorrente = await PRISMA.concorrentes.update({
                where: { id: parseInt(req.params.id) },
                data: req.body
            });

            res.status(200).json({
                description: 'Concorrente atualizado com sucesso',
                type: 'success'
            });
        } catch (error) {
            res.status(500).json({ description: 'Erro ao atualizar o concorrente', type: 'error' });
        }
}

async function deletar(req,res) {
        try {
            const concorrente = await PRISMA.concorrentes.delete({
                where: { id: parseInt(req.params.id) }
            });
            res.status(200).json({
                description: 'Concorrente deletado com sucesso',
                type: 'success'
            });
        } catch (error) {
            res.status(500).json({ description: 'Erro ao deletar o concorrente', type: 'error' });
        }
}

module.exports = {buscar, criar, editar, deletar};