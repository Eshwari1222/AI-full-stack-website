const express = require('express')
const { nanoid } = require('nanoid')
const router = express.Router()

// In-memory store for MVP. Replace with DB (Prisma/Postgres/Supabase) later.
const STORE = {}

router.post('/', (req, res) => {
  const id = nanoid(10)
  const {name,data} = req.body
  STORE[id] = { id, name, data, createdAt: new Date() }
  res.json({ id })
})

router.get('/:id', (req, res) => {
  const p = STORE[req.params.id]
  if(!p) return res.status(404).json({error:'not found'})
  res.json(p)
})

router.get('/', (req, res) => res.json(Object.values(STORE)))

module.exports = router
