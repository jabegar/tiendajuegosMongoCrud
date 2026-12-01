const express = require('express')
const Juego = require('../models/juegos')
const router = express.Router()


router.get('/', async (req, res) => {
    const arrayJuegos = await Juego.find().sort({titulo: 1})
    res.render('juegos', { titulo: 'Juegos', juegos: arrayJuegos })
})

router.get('/baratos', async (req, res) => {
    const arrayJuegos = await Juego.find({precio: { $lte: 30 }}).sort({precio: 1})
    res.render('juegos', { titulo: 'Juegos de menos de 30€', juegos: arrayJuegos})
})

router.get('/crear', (req, res) => {
    res.render('crear', { titulo: 'Nuevo Juego' })
})

router.post('/', async(req, res) => {
    try {
        await Juego.create(req.body)
        res.redirect('/juegos')
    } catch (error) {
        res.render('crear', {
            titulo: 'Nuevo Juego',
            error: 'Rellena titulo, plataforma y precio'
        })
    }
})

module.exports = router