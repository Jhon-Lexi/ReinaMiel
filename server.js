const express = require('express');
const cors = require('cors');
const path = require('path');
const axios = require('axios');
const productosRouter = require('./backend/routers/Productos');
const usuariosRouter = require('./backend/routers/Usuarios');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/auth', usuariosRouter);
app.use('/api/productos', productosRouter);

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


app.post('/api/auth/contacto', async (req, res) => {
    const { nombre, email, asunto, mensaje } = req.body;

    try {
        await axios.post('https://formspree.io/f/xbdaorze', {
            nombre,
            email,
            asunto,
            mensaje
        });
        res.json({ success: true });
    } catch (err) {
        console.error("Error al enviar a Formspree:", err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Servidor corriendo en: http://localhost:${port}`);
});