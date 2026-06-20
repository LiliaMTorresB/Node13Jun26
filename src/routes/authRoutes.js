//Rutas de Autenticación
//Endpoints públicos: Regfistro y Login
//Endpoints privados: Perfil del usuario

const express = require('express');

const router = express.Router();

const {register, login, getProfile} = require('../controllers/authController');

const authMiddleware = require('../middlewares/authMiddleware');


//Rutas públicas***

//SWAGGER
router.post('/register', register);

//SWAGGER
router.post('/login', login);

//Rutas privadas***
//SWAGGER
router.get('/me', authMiddleware, getProfile);

module.exports = router;