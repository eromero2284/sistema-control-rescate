
const mongoose = require('mongoose');

const rescateSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },
    descripcion: {
        type: String,
        required: true
    },
    categoria: {
        type: String,
        enum: ['Perro', 'Gato', 'Silvestre'],
        required: true
    },
    urgencia: {
        type: String,
        enum: ['Alta', 'Media', 'Baja'],
        default: 'Media'
    },
    estado: {
        type: String,
        enum: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'],
        default: 'Rescatado'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Rescate', rescateSchema);
