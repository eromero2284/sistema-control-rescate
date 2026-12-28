
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const conectarDB = require('./config/database');
const rutasRescates = require('./routes/rescates');

const app = express();

// Conectar con MongoDB
conectarDB();

// Configuración del servidor
app.use(cors());
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.send('API REST del Sistema de Control de Rescate funcionando');
});

// Rutas de rescates
app.use('/rescates', rutasRescates);

// Iniciar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
