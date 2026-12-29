
const express = require('express');
const router = express.Router();

const Rescate = require('../models/Rescate');

// Registrar un rescate
router.post('/', async (req, res) => {
    try {
        const nuevoRescate = new Rescate(req.body);
        const rescateGuardado = await nuevoRescate.save();

        res.status(201).json(rescateGuardado);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
});

// Consultar todos los rescates
router.get('/', async (req, res) => {
    try {
        const rescates = await Rescate.find();
        res.json(rescates);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// Consultar un rescate por ID
router.get('/:id', async (req, res) => {
    try {
        const rescate = await Rescate.findById(req.params.id);

        if (!rescate) {
            return res.status(404).json({ mensaje: 'Rescate no encontrado' });
        }

        res.json(rescate);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
});

// Actualizar un rescate
router.put('/:id', async (req, res) => {
    try {
        const rescate = await Rescate.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!rescate) {
            return res.status(404).json({ mensaje: 'Rescate no encontrado' });
        }

        res.json(rescate);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
});

// Eliminar un rescate
router.delete('/:id', async (req, res) => {
    try {
        const rescate = await Rescate.findByIdAndDelete(req.params.id);

        if (!rescate) {
            return res.status(404).json({ mensaje: 'Rescate no encontrado' });
        }

        res.json({ mensaje: 'Rescate eliminado correctamente' });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
});

module.exports = router;
