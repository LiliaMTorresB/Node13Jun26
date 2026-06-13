//Configuración PRISMA CLIENT
//Se instancia una sola vez y se exporta para ser usado en todos los controladores
//Prisma se conecta automaticamente a My
//Usando la DATABASE_URL de .env

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

//Manejo de graceful de cierre
process.on('SIGINT', async () => {
  await prisma.$disconnect();   
  process.exit(0);
});

module.exports = prisma;
