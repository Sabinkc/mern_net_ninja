const express = require('express')

const router = express.Router()

router.get('/', (req, res) => {
    res.json({ msg: "Get all workouts" })
})

router.get('/:id', () => {
    res.json({ msg: "get a single workout" })
})

router.post('/', (req, res) => {
    res.json({ msg: "post a workout" })
})

router.patch('/:id', (req, res) => {
    res.json({ msg: "update a single workout" })
})

router.delete('/:id', (req, res) => {
    res.json({ msg: "delete a single workout" })
})

module.exports = router