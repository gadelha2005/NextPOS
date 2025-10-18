// App.js
import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import CadastroScreen from './components/CadastroScreen';

function App() {
    const [currentScreen, setCurrentScreen] = useState('login');

    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
            {currentScreen === 'login' ? (
                <LoginScreen onSwitchToCadastro={() => setCurrentScreen('cadastro')} />
            ) : (
                <CadastroScreen onSwitchToLogin={() => setCurrentScreen('login')} />
            )}
        </div>
    );
}

export default App;