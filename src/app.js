//Configuracion Central de Express
//Aquí montamos todos los middlewares globales, rutas, doc y manejador de errores

const express = require('express');
const morgan = require('morgan');

//Swagger

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

//Middlewares

const errorHandler = require('./middlewares/errorHandler');

const app = express();

//1. Morgan: Logger de peticiones HTPP en consola
//Formato dev muestra: método, ruta, status, tiempo de respuesta, tamaño de respuesta
app.use(morgan('dev'));

//2. Parsear el body
app.use(express.json());

//3 Swagger

//4. Rutas de la Api
app.use('/api/auth', authRoutes);
app.use('/api/task', taskRoutes);

//5. Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: 'Api Auth Task is Working',
        docs: "Swagger"
     });
});                 

//6. Manejador de errores - Meddleware de Errores, Siempre va al final de app.js
app.use(errorHandler);

module.exports = app;