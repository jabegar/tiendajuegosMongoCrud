const express = require('express')
const Juego = require('../models/juegos');
const Plataforma = require('../models/plataforma');
const router = express.Router()

router.get('/', async (req, res) => {
    const totalJuegos = await Juego.countDocuments();
    const totalJuegosSwitch = await Juego.countDocuments({plataforma: 'Switch'})
    const totalPlataformas = await Plataforma.countDocuments()
    res.render('index', { titulo: 'Inicio', totalJuegos: totalJuegos, totalJuegosSwitch: totalJuegosSwitch, totalPlataformas: totalPlataformas })
})
router.get('/contacto', (req, res) => {
    res.render('contacto', { titulo: 'Contacto' })
})

module.exports = router 