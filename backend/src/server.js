const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const projects = require('./routes/projects')

const app = express()
app.use(cors())
app.use(bodyParser.json())

app.use('/api/projects', projects)

const port = process.env.PORT || 4000
app.listen(port, ()=> console.log('Server listening on', port))
