//Middleware Global

//Captura cualquier error no controlado en los controladores
//y responde con un json limpio
//Se monta al final de app.js (despues de todas las rutas)

const errorHandler = (err, req, res, next) => {
    console.error("ERROR:", err.message);

    //Si el error viene de Prisma(Ej: registro duplicado)
    if (err.code === 'P2002') {
        return res.status(409).json({
            error: 'El registroya existe (Campo único duplicado)'
        })
    }

    //Error Generico
    res.status(err.status || 500).json({
        error: err.message || 'Error interno del servidor'  
    });


}

module.exports = errorHandler;