## RabbitMQ + Api Gateway

Before doing anything pull the rabbitmq docker image, then run it!

```
docker run -d --hostname rabbitmq --name rabbit-mq -p 15672:15672 -p 5672:5672 rabbitmq:management
```

BTW each microservice besides the api-gateway are independent projects, all the way to simulate independent microservices.

Note: The `api-gateway` Rest API runs over 3000 port

