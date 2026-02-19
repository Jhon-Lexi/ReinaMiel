const express = require('express');
const router = express.Router();
const db = require('../database/database');

router.get('/', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM productos ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { nombre, descripcion, precio, imagen_url, categoria } = req.body;
    try {
        await db.query(
            'INSERT INTO productos (nombre, descripcion, precio, imagen_url, categoria) VALUES ($1, $2, $3, $4, $5)',
            [nombre, descripcion, precio, imagen_url, categoria]
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, precio, imagen_url, categoria } = req.body;
    try {
        await db.query(
            'UPDATE productos SET nombre=$1, descripcion=$2, precio=$3, imagen_url=$4, categoria=$5 WHERE id=$6',
            [nombre, descripcion, precio, imagen_url, categoria, id]
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM productos WHERE id = $1', [id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;