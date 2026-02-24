


const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Blog API",
      version: "1.0.0",
      description: "REST API Blog untuk Tugas Magang"
    },

    servers: [
      {
        url: "http://localhost:3000",
        description: "Local server"
      }
    ],

    tags: [
      { name: "Auth", description: "Authentication" },
      { name: "User", description: "Manajemen User" },
      { name: "Post", description: "Manajemen Post" },
      { name: "Comment", description: "Komentar" },
      { name: "Like", description: "Like Post" }
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },

    security: [
      { bearerAuth: [] }
    ]
  },

  apis: ["./src/routes/*.js"]
};

module.exports = swaggerJSDoc(options);
