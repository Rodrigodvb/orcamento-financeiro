const express = require('express');
const router = express.Router();
const db = require('../db');

// Criar transação
router.post('/', (req, res) => {
    const { descricao, valor, tipo, categoria, data } = req.body;

    // Validação básica
    if (!descricao || !valor || !tipo) {
        return res.status(400).json({ erro: 'Dados obrigatórios faltando' });
    }

    const sql = `
        INSERT INTO transacoes 
        (descricao, valor, tipo, categoria, data) 
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [descricao, valor, tipo, categoria, data], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: 'Erro ao inserir transação' });
        }

        res.json({ message: 'Transação criada!' });
    });
});

// Listar transações
router.get('/', (req, res) => {
    db.query('SELECT * FROM transacoes', (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: 'Erro ao buscar dados' });
        }

        res.json(results);
    });
});

// Deletar
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM transacoes WHERE id = ?', [id], (err) => {
        if (err) { 
            console.error(err);
            return res.status(500).json({ erro: 'Erro ao deletar' });
        }
        res.json({ message: 'Transação deletada!' });
    });
});

// Atualizar
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { descricao, valor, tipo, categoria, data } = req.body;

    if (!descricao || !valor || !tipo) {
        return res.status(400).json({ erro: 'Dados obrigatórios faltando' });
    }

    const sql = `
        UPDATE transacoes
        SET descricao=?, valor=?, tipo=?, categoria=?, data=?
        WHERE id=?
        `;

        db.query(sql, [descricao, valor, tipo, categoria, data, id], (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ erro: 'Erro ao atualizar transação' });
            }
            
            res.json({ message: 'Atualizado com sucesso!' });
        });
});

module.exports = router;