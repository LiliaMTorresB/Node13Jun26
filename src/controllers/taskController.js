const prisma = require('../config/prisma');

//Crear Tarea
const createTask = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        const userId = req.user.id;

        if (!title) {
            return res.status(400).json({ message: 'El título es requerido' });
        }
//ojo aquí
        const task = await prisma.task.create({
            data: {
                title,
                description,
                userId
                },
            },
        });

     
        res.status(201).json(task);
    } catch (error) {
        
    }


};


//Listar Tareas  // findMany userId
const getTasks = async (req, res, next) => {

};


//Obtener Tarea por Id  // findfirst
const getTasksById = async (req, res, next) => {

};


//Actualizar Tarea
const updateTask = async (req, res, next) => {

};


//Eliminar Tarea
const deleteTask = async (req, res, next) => {

};

module.exports = {
    createTask,
    getTasks,
    getTasksById,
    updateTask,
    deleteTask
};