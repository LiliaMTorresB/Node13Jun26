// Controlador de Autenticación
//Maneja el registro de usuarios y el login
//Usa bycrypt para encriptar la contraseña
//para generar el token usa jwt




const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma');

//Registro de Usuarios (POST /auth/register)
const register = async (req, res, next) => { // <-- Se agregó 'next' aquí

    try {
        const {email, password, name} = req.body;

        //1. validar campos obligatorios
        if (!email || !password || !name) {
            return res.status(400).json({Error: 'Todos los campos son obligatorios'});
        }

        //2. validar si el email ya exista
        const existingUser = await prisma.user.findUnique({where: {email}});
        if (existingUser) {
            return res.status(409).json({Error: 'El email ya está registrado'});
        }

        //3. Hashear contraseña(10 saltos = buen balance)
        const hashedPassword = await bcrypt.hash(password, 10); // <-- Se cambió 'salt' no definido por 10


        //4. crear usuario
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword, // <-- Se corrigió para guardar la contraseña encriptada
                name
            },
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true,
                updatedAt: true,
            }
        });


//  password: hashedPassword,
        res.status(201).json({
            message: 'Usuario creado exitosamente',
            user // <-- Se agregó para enviar el usuario creado que configuraste en el select
        });
        
    } catch (err) {
        console.error("Error creando usuario: ", err);
        next(err); // <-- Se eliminó el duplicado de next(err)
        
    }
};


//Inicio de Sesión (POST  /api/auth/login)
const login = async (req, res, next) => {
    try {
        const {email, password} = req.body;

        //1. Validacion de campos
        if (!email || !password ) {
            return res.status(400).json({Error: 'Todos los campos son obligatorios'});
        }

        //2. Buscar el usuario por email
        const user = await prisma.user.findUnique({
            where: {email}
        });
        if (!user) {
            return res.status(404).json({Error: 'Usuario no encontrado'});
        }

        //3. Comparar la contraseña
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({Error: 'Contraseña incorrecta'});
        }

        //4. Generar el token JWT
        //PayloadSolo datos no sensibles (id,email)
        const token = jwt.sign(
            {
                userId: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN
            }
        );

        //Responder con token y datos del usuario
        res.json({
            message: 'Login exitoso',
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name // <-- Se corrigió el cierre de la llave que estaba mal posicionado
            }
        }); 

        
    } catch (error) {
        next(error);

        
    }
};

//Perfil del usuario (GET  /api/auth/me)
const getProfile = async (req, res, next) => {
    try {
        const user = await  prisma.user.findUnique({
            where: {
                id: req.user.userId
            },
            select: {
                id: true,
                email: true,
                name: true
            } // <-- Faltaba cerrar esta llave de select
        }); // <-- Faltaba cerrar el paréntesis de findUnique

        if (!user) {
            return res.status(404).json({message: 'Usuario no encontrado'});
        }

        //5. Devolver el usuario
        res.json(user);
    } catch (error) {
        next(error); // <-- Se agregó el manejo de error en el bloque catch vacío
    }
};

module.exports = {
    register,
    login,
    getProfile
};




