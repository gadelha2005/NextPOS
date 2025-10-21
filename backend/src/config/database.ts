import { prisma } from '../config/prisma';

async function initDatabase() {
  try {
    console.log('🔄 Inicializando banco de dados...');

    // Testar conexão primeiro
    await prisma.$connect();
    console.log('✅ Conectado ao banco de dados com sucesso!');

    // Verificar se a tabela existe e tem a estrutura correta
    try {
     
      
      const userCount = await prisma.usuario.count();
    
    
      const adminUser = await prisma.usuario.findFirst({
        where: { 
          email: 'admin@nextpos.com',
          role: 'ADMIN'
        }
      });

    } catch (error) {
      console.log('⚠️  Possível incompatibilidade no schema. Tentando sincronizar...');
      
      // Forçar a sincronização do schema
      await syncDatabase();
    }

  } catch (error) {
    console.error('❌ Erro ao inicializar banco de dados:', error);
  } finally {
    await prisma.$disconnect();
  }
}

async function syncDatabase() {
  try {
    console.log('🔄 Sincronizando schema do banco...');
    
    // Usar db push para sincronizar o schema
    const { execSync } = require('child_process');
    execSync('npx prisma db push --force-reset', { stdio: 'inherit' });
    
    console.log('✅ Schema sincronizado com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao sincronizar schema:', error);
  }
}

export default initDatabase;