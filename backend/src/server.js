import express from 'express'
import dotenv from 'dotenv'

import serviceRoutes from './routes/serviceRoutes.js'
import { connectDB } from './config/db.js'

dotenv.config()

const app = express()
const port = 3000

app.use(express.json())

app.use('/api/services', serviceRoutes)

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Listening at http://localhost:${port}/api/services`)
  })
})