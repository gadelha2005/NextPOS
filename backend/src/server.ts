import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import initDatabase from './script/init-database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// CORS mais permissivo para desenvolvimento
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Rotas
app.use('/api/auth', authRoutes);

// Rota de saúde
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'NextPOS API is running',
        timestamp: new Date().toISOString()
    });
});

// Inicializar servidor
app.listen(PORT, async () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📊 Banco de dados: ${process.env.DB_NAME}`);
    console.log(`🔗 Health check: http://localhost:${PORT}/health`);
    console.log(`🌐 CORS habilitado para: http://localhost:5173`);
    
    // Inicializar banco de dados
    await initDatabase();
});