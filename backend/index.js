require('dotenv').config();
const express = require('express')
const app = express()
const port = process.env.PORT || 5000
const cors = require('cors')
const mongoDB = require('./db')
const mongoose = require('mongoose')

mongoose.set('strictQuery', false);
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000'
}))

app.use(express.json())
app.use('/api', require("./Routes/CreateUser"))
app.use('/api', require("./Routes/DisplayData"))
app.use('/api/auth', require("./Routes/OrderData"))
app.get('/', (req, res) => {
    res.send('Welcome to Backend!')
})
app.get('/health', (req, res) => {
    res.json({ success: true, database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' })
})

const startServer = async () => {
    try {
        await mongoDB()
        app.listen(port, () => {
            console.log(`App listening on port ${port}`)
        })
    } catch (error) {
        console.error('Failed to start server:', error.message)
        process.exit(1)
    }
}

startServer();