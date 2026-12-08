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

router.get('/:id', async (req, res) => {
    const id = req.params.id
    try {
        const juego = await Juego.findById(id)
        if (!juego) {
            return res.render('detalle', { titulo: 'Detalle', error: 'Juego no encontrado' })
        }
        res.render('detalle', { titulo: juego.titulo, juego })
    } catch (error) {
        // Si el id no tiene formato de MongoDB, findById lanza un CastError
        res.render('detalle', { titulo: 'Detalle', error: 'Juego no encontrado' })
    }
})

router.put('/:id', async (req, res) => {
    const id = req.params.id
    try {
        const juego = await Juego.findByIdAndUpdate(id, req.body, { new: true, runValidators: true })
        if (!juego) {
            return res.json({ estado: false, mensaje: 'El juego no existe' })
        }
        res.json({ estado: true, mensaje: 'Juego editado' })
    } catch (error) {
        res.json({ estado: false, mensaje: 'No se pudo editar: revisa los datos' })
    }
})

router.delete('/:id', async (req, res) => {
    const id = req.params.id
    try {
        const juego = await Juego.findByIdAndDelete(id)
        if (!juego) {
            return res.json({ estado: false, mensaje: 'El juego no existe' })
        }
        res.json({ estado: true, mensaje: 'Juego eliminado' })
    } catch (error) {
        res.json({ estado: false, mensaje: 'No se pudo eliminar' })
    }
})

router.post('/', async(req, res) => {
    const datos = req.body
    try {
        await Juego.create(datos)
        res.redirect('/juegos')
    } catch (error) {
        res.render('crear', {
            titulo: 'Nuevo Juego', datos,
            error: 'Revisa los datos: título, plataforma y precio (0 o más) son obligatorios'
        })
    }
})

module.exports = router