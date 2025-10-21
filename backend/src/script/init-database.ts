import { prisma } from '../config/prisma';

async function initDatabase() {
  try {
    console.log('🔄 Inicializando banco de dados...');

    // Testar conexão primeiro
    await prisma.$connect();
    console.log('✅ Conectado ao banco de dados com sucesso!');

    // Verificar se existe algum usuário admin (agora em minúsculas)
    const adminUser = await prisma.usuario.findFirst({
      where: { 
        email: 'admin@nextpos.com',
        role: 'admin'  // Agora em minúsculas
      }
    });

    if (!adminUser) {
      console.log('ℹ️  Nenhum usuário admin encontrado. Crie um através do endpoint /api/auth/register');
    } else {
      console.log('✅ Usuário admin encontrado');
    }

    console.log('✅ Banco de dados inicializado com sucesso!');
    
  } catch (error) {
    console.error('❌ Erro ao inicializar banco de dados:', error);
  } finally {
    await prisma.$disconnect();
  }
}

export default initDatabase;