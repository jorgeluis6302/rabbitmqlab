const amqp = require('amqplib')

const BROKER_URL = 'amqp://localhost'
const EXCHANGE_NAME = 'OrderProductExchange'

let channel

const connectBroker = async () => {
  const connect = await amqp.connect(BROKER_URL)
  channel = await connect.createChannel()
  await channel.assertExchange(EXCHANGE_NAME, 'fanout', { durable: false })
}

connectBroker().catch(console.error)

module.exports = {
  createOrderProduct: (req, res, next) => {
    const productBody = {
      ...req.body,
      id: 'orderprod_123'
    }

    channel.publish(
      EXCHANGE_NAME,
      '',
      Buffer.from(JSON.stringify(productBody))
    )

    res.status(201).json({
      data: { productBody }
    })
  }
}
