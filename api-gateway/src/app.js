const express = require('express')
const orderRoutes = require('./order/routes')

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/orders', orderRoutes)

module.exports = app
