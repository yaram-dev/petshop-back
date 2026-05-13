const { PRISMA } = require("../services");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

async function buscar(req, res) {
    try {
        const usuarios = await PRISMA.usuarios.findMany({
            orderBy: { id: 'asc' }
        });
        res.json(usuarios);

    } catch (error) {
        res.status(500).json({ description: 'Erro: ' + error.message, type: 'error' });
    }
}

async function criar(req, res) {
    try {
        let dados = req.body;
        dados.senha = await bcrypt.hash(dados.senha, 10);
        const usuarios = await PRISMA.usuarios.create({
            data: dados
        });
        res.status(201).json({
            description: 'Usuário criado com sucesso',
            type: 'success'
        });
    } catch (error) {
        res.status(500).json({ description: 'Erro ao criar o usuário', type: 'error' });
    }
}

async function editar(req, res) {
    try {
        let dados = req.body;
        if (dados.senha != ""){
            dados.senha = await bcrypt.hash(dados.senha, 10);
        }
        dados.senha = await bcrypt.hash(dados.senha, 10);
        const usuarios = await PRISMA.usuarios.update({
            where: { id: parseInt(req.params.id) },
            data: req.body
        });
        res.status(200).json({
            description: 'Usuário atualizado com sucesso',
            type: 'success'
        });
    } catch (error) {
        res.status(500).json({ description: 'Erro ao atualizar o usuário', type: 'error' });
    }
}

async function deletar(req, res) {
    try {
        const usuarios = await PRISMA.usuarios.delete({
            where: { id: parseInt(req.params.id) }
        });
        res.status(200).json({
            description: 'Usuário deletado com sucesso',
            type: 'success'
        });
    } catch (error) {
        res.status(500).json({ description: 'Erro ao deletar o usuário', type: 'error' });
    }
}

async function login(req, res) {
    try {
        const usuario = await PRISMA.usuarios.findFirstOrThrow({
            where: { email: req.body.email }
        });
        if (!usuario) {
            return res.status(401).json({ description: 'Email ou senha inválidos', type: 'error' });
        }
        const isMatch = await bcrypt.compare(req.body.senha, usuario.senha.toString());
        if (!isMatch) {
            return res.status(400).json({ description: 'Email ou senha inválidos', type: 'error' });
        }
        const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({
            description: 'Login realizado com sucesso',
            type: 'success',
            token: token
        });
    } catch (error) {
        res.status(500).json({ description: 'Erro ao realizar login'+ error.message, type: 'error' });
    }
}

module.exports = { buscar, criar, editar, deletar, login };