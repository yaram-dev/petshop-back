const { PRISMA } = require("../services");
const XLSX = require("xlsx");
const fs = require("fs");

async function buscar(req,res) {
        try {
            const missoes = await PRISMA.missoes.findMany({
                orderBy: {id: 'asc'},
                include: {
                    concorrentes: true,
                    usuarios: true,      
                    missao_produto: {
                        include: {
                            produtos: true       
                        }
                    }
                }
            });
            res.json(missoes);

        } catch (error) {
            res.status(500).json({ description: 'Erro: ' + error.message, type: 'error' });
        }
}

async function criar(req,res) {
        try {
        if (!req.file) {
            return res.status(400).json({
                type: "error",
                description: "Arquivo não enviado."
            });
        }

        const { concorrenteId, usuarioId } = req.body;
        const caminho = req.file.path;

        const workbook = XLSX.readFile(caminho);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];

        const rows = XLSX.utils.sheet_to_json(worksheet, {
            defval: "",
            blankrows: false
        });

        const rowsNormalizadas = rows.map(row => {
            const novo = {};
            for (const key in row) {
                novo[key.toLowerCase().trim()] = row[key];
            }
            return novo;
        });

        const produtos = [];

        for (let i = 0; i < rowsNormalizadas.length; i++) {
            const linha = rowsNormalizadas[i];

            if (!linha.nome || linha.preco === "" || linha.preco == null) {
                throw new Error(`Linha ${i + 2} inválida.`);
            }

            let preco = String(linha.preco).trim();

            if (preco.includes(",")) {
                preco = preco.replace(/\./g, "").replace(",", ".");
            }

            preco = Number(preco);

            if (isNaN(preco)) {
                throw new Error(`Linha ${i + 2}: preço inválido (${linha.preco}).`);
            }


            produtos.push({
                nome: String(linha.nome).trim(),
                codigo: linha.codigo ? String(linha.codigo).trim() : null,
                preco
            });
        }

        await PRISMA.$transaction(async (tx) => {
            const produtosCriados = [];

            for (const produto of produtos) {
              //if (!produto.codigo) {
                const criado = await tx.produtos.create({ data: produto });
                produtosCriados.push(criado);
                //continue;
              //}
        
            //   const p = await tx.produtos.upsert({
            //     where: { codigo: produto.codigo },
            //     create: produto,
            //     update: {
            //       nome: produto.nome,
            //       preco: produto.preco,
            //     },
            //   });
        
             // produtosCriados.push(p);
            }
        
            await tx.missoes.create({
              data: {
                concorrente_id: Number(concorrenteId),
                usuario_id: Number(usuarioId),
                missao_produto: {
                  create: produtosCriados.map(p => ({ produto_id: p.id }))
                }
              }
            });
        });

        fs.unlinkSync(caminho);

        res.json({
            type: "success",
            description: "Registro criado com sucesso."
        });

    } catch (error) {
        res.status(400).json({
            type: "error",
            description: error.message
        });
    }
}

async function editar(req,res) {
        try {
            const missoes = await PRISMA.missoes.update({
                where: { id: parseInt(req.params.id) },
                data: req.body
            });
            res.status(200).json({
                description: 'Missão atualizada com sucesso',
                type: 'success'
            });
        } catch (error) {
            res.status(500).json({ description: 'Erro ao atualizar a missão', type: 'error' });
        }
}

async function deletar(req,res) {
        try {
            const missoes = await PRISMA.missoes.delete({
                where: { id: parseInt(req.params.id) }
            });
            res.status(200).json({
                description: 'Missão deletada com sucesso',
                type: 'success'
            });
        } catch (error) {
            res.status(500).json({ description: 'Erro ao deletar a missão', type: 'error' });
        }
}

module.exports = {buscar, criar, editar, deletar};