const mongoose = require('mongoose')

const juegoSchema = new mongoose.Schema({
    titulo: {type: String, required: true},
    plataforma: {type: String, required: true},
    precio: {
        type: Number, 
        required: true, 
        validate: {
            validator: function(valor) {
                return valor > 0;
            },
            message: 'El número debe ser mayor que 0.'
    }}
})

const Juego = mongoose.model('Juego', juegoSchema, 'juegos')

module.exports = Juego