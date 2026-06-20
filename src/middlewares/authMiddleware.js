//Middleware de Authorización JWT
//Verifica que el cliente envie un token valido
//En el header: Authorization: Bearer <token>
//Si es válido, adjunta el usuario decodificado al req.user

const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        //1. Leer el Header de Autorización
        const authHeader = req.headers.authorization;

        //2. Verificar si el header existe y tenga el formato "Bearer <token>"
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ 
                error: 'Acceso Denegado, Token no encontrado' 
            });
        }

        //3. Extraer el token del header(Quitar la palabra Bearer)
        const token = authHeader.split(' ')[1];


        //4. Verificar y decodificar el token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("decoded", decoded);
        //5. Guardar los datos del usuario en el req para usarlo en el controller
        req.user = decoded;

        //6. Continuar a la siguiente  (controller)
        next();
    } catch (error) {
        //Si el token expiró o es inválido
        res.status(403).json({ message: 'Token inválido' })
    }
}
module.exports = authMiddleware;