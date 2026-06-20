/* Swagger es la herramienta estándar 
para documentar y probar tus APIs. */

// configuracion swagger (OpenAPI)
// genera la documentacion 
// los endepoinst basada en comentaios JSDoc

const { Component } = require('react');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUI = require('swagger-ui-express');


const options = 
{
    definition:
    {
        openapi: '3.0.0',
        info:
        {
            titel : 'Api Auth- Task',
            version : '1.0.0',
            descripton : ' Api de Autenticaccion y tareas'
        },
        server : [
            {
                url : 'htt://localhost:3000',
                description :' Servidor De desarrollo'
            }
        ],
        Components:
        {
            securitySchemes:
            {
                bearerAuth:
                {
                    type: 'http',
                    sheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: ' ingresa el token JWT recibido formato cgpokjuic1bn5v6h69887565'
                }
            },
            Schemas:
            {
                user:
                {
                    type :'object',
                    properties:
                    {
                        id: {type: 'interger'},
                        email:{ type: 'string'},
                        name :{type: 'string'},
                        createdAt:{type:'string',format:'date-time'}
                    }
                },
                taks:
                {
                  type: 'object',
                    properties:
                    {
                        id: {type: 'interger'},
                        title:{ type: 'string'},
                        description :{type: 'string'},
                        completed:{type:'boolean'},
                        userId:{type:'interger'},
                        createdAt:{type:'string',format:'date-time'}
                    },


                },
            },
        },
    },
    apis : ['./src/routes/*.js'],

};

const specs = swaggerJsdoc(options);

module.exports = {swaggerUi, specs};