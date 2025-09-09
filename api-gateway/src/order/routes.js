const router = require('express').Router()
const {
  createOrderProduct
} = require('./controllers')

router.post('/', createOrderProduct)

module.exports = router
