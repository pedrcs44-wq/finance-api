const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Finance API',
      version: '1.0.0',
      description: 'API REST para controle de finanças pessoais. Gerencie receitas, despesas e categorias com autenticação JWT.',
      contact: {
        name: 'Pedro Henrique',
        url: 'https://linkedin.com/in/pedro-henrique-04b062397',
        email: 'pedrcs44@gmail.com',
      },
    },
    servers: [
      { url: 'http://localhost:5000/api', description: 'Desenvolvimento' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

module.exports = swaggerJsdoc(options);
