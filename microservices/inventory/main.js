const amqp = require('amqplib');

const RABBITMQ_URL = 'amqp://localhost';
const QUEUE_NAME = 'OrderProductExchange';

const consume = async () => {
  console.log('Inventory service...')
  const connection = await amqp.connect(RABBITMQ_URL);
  const channel = await connection.createChannel();

  await channel.assertExchange(QUEUE_NAME, 'fanout', { durable: false });

  const q = await channel.assertQueue('', { exclusive: false });
  await channel.bindQueue(q.queue, QUEUE_NAME, '');

  channel.consume(q.queue, (msg) => {
    if (msg.content) {
      console.log("Received:", msg.content.toString());
    }
  }, { noAck: false });
}

consume()
