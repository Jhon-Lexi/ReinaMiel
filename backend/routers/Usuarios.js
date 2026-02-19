const express = require('express');
const router = express.Router();
const db = require('../database/database');

router.post('/login', async (req, res) => {
    const { email, contraseña } = req.body;
    try {
        const result = await db.query(
            'SELECT * FROM usuarios WHERE email = $1 AND contraseña = $2', 
            [email, contraseña]
        );
        if (result.rows.length > 0) {
            res.json({ success: true, user: result.rows[0] });
        } else {
            res.status(401).json({ success: false });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/registro', async (req, res) => {
    const { nombre, email, contraseña } = req.body;
    try {
        await db.query(
            'INSERT INTO usuarios (nombre, email, contraseña, rol) VALUES ($1, $2, $3, $4)',
            [nombre, email, contraseña, 'cliente']
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const result = await db.query('SELECT id, nombre, email, rol FROM usuarios ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, email, rol } = req.body;
    try {
        await db.query(
            'UPDATE usuarios SET nombre = $1, email = $2, rol = $3 WHERE id = $4',
            [nombre, email, rol, id]
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM usuarios WHERE id = $1', [id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { nombre, email, contraseña, rol } = req.body;
    try {
        await db.query(
            'INSERT INTO usuarios (nombre, email, contraseña, rol) VALUES ($1, $2, $3, $4)',
            [nombre, email, contraseña || '123456', rol || 'cliente']
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;