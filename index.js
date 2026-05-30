const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());
app.use(express.urlencoded())

app.get('/produtos', (req, res) => {
    const sql = 'SELECT * FROM produtos';
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

app.get('/produtos/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM produtos WHERE id = ?';
    db.get(sql, [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (!row) {
            res.status(404).json({ message: 'Produto não encontrado' });
        } else {
            res.json(row);
        }
    });
});

app.post('/produtos', (req, res) => {
    const { nome, preco } = req.body;
    const sql = 'INSERT INTO produtos (nome, preco) VALUES (?, ?)';
    db.run(sql, [nome, preco], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.status(201).json({ id: this.lastID, nome, preco });
        }
    });
});

app.put('/produtos/:id', (req, res) => {
    const { id } = req.params;
    const { nome, preco } = req.body;
    const sql = 'UPDATE produtos SET nome = ?, preco = ? WHERE id = ?';
    db.run(sql, [nome, preco, id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (this.changes === 0) {
            res.status(404).json({ message: 'Produto não encontrado' });
        } else {
            res.json({ id, nome, preco });
        }
    });
});

app.delete('/produtos/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM produtos WHERE id = ?';
    db.run(sql, [id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (this.changes === 0) {
            res.status(404).json({ message: 'Produto não encontrado' });
        } else {
            res.status(204).send();
        }
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000/');
});