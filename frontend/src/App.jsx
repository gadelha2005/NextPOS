import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import CadastroScreen from './components/CadastroScreen';
import CaixaPrincipalScreen from './components/caixa/CaixaPrincipalScreen';
import AdminPrincipalScreen from './components/admin/AdminPrincipalScreen';

function App() {
    const [currentScreen, setCurrentScreen] = useState('login');
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Verificar se há token salvo ao carregar o app
    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');
        
        if (!token || !savedUser) {
            setIsLoading(false);
            return;
        }

        try {
            // Verificar se o token ainda é válido
            const response = await fetch('http://localhost:3001/api/auth/profile', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                const userData = data.user;
                setUser(userData);
                setIsAuthenticated(true);
            } else {
                // Token inválido, limpar storage
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            }
        } catch (error) {
            console.error('Erro ao verificar autenticação:', error);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        } finally {
            setIsLoading(false);
        }
    };

    const handleLoginSuccess = (userData) => {
        setUser(userData);
        setIsAuthenticated(true);
        setIsLoading(false);
    };

    const handleRegisterSuccess = (userData) => {
        setUser(userData);
        setIsAuthenticated(true);
        setIsLoading(false);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setIsAuthenticated(false);
        setCurrentScreen('login');
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-blue-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Carregando...</p>
                </div>
            </div>
        );
    }

    if (isAuthenticated && user) {
        // Redirecionar baseado na role do usuário
        if (user.role === 'admin') {
            return <AdminPrincipalScreen user={user} onLogout={handleLogout} />;
        } else {
            return <CaixaPrincipalScreen user={user} onLogout={handleLogout} />;
        }
    }

    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
            {currentScreen === 'login' ? (
                <LoginScreen 
                    onSwitchToCadastro={() => setCurrentScreen('cadastro')}
                    onLoginSuccess={handleLoginSuccess}
                />
            ) : (
                <CadastroScreen 
                    onSwitchToLogin={() => setCurrentScreen('login')}
                    onRegisterSuccess={handleRegisterSuccess}
                />
            )}
        </div>
    );
}

export default App;