const express = require('express')
const Plataforma = require('../models/plataforma')
const router = express.Router()

router.get('/', async (req, res) => {
    const arrayPlataformas = await Plataforma.find().sort({nombre: 1})
    res.render('plataformas', { titulo: 'Plataformas', plataformas: arrayPlataformas })
})

module.exports = router