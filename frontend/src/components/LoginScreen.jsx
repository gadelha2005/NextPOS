// LoginScreen.jsx
import React from 'react';

function LoginScreen({ onSwitchToCadastro }) {
    return (
        <div className="bg-[#fdfdfd] border-2 border-gray-300 w-[663px] h-[650px] rounded-[40px] flex flex-col justify-center items-center mx-auto my-auto fixed inset-0">
            
            <img 
                src="src/assets/logo.png" 
                alt="Logo Next Pos" 
                className="mb-6 -mt-10"
            />
            
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
                NextPOS
            </h1>
            
            <h2 className="text-lg text-gray-600 mb-8">
                Sistema de Ponto de Venda
            </h2>

            
            <div className="flex gap-4 mb-8">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
                    Login
                </button>
                
                <button 
                    onClick={onSwitchToCadastro}
                    className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-400 transition"
                >
                    Cadastro
                </button>
            </div>

            <div className="w-full max-w-xs">
                <form className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input 
                            type="email" 
                            id="email"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="seu@email.com"
                        />
                    </div>

                    <div>
                        <label htmlFor="senha" className="block text-sm font-medium text-gray-700 mb-1">
                            Senha
                        </label>
                        <input 
                            type="password" 
                            id="senha"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Sua senha"
                        />
                    </div>

                    <div className="text-right">
                        <a href="#" className="text-sm text-blue-600 hover:text-blue-800 hover:underline">
                            Esqueci a senha
                        </a>
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-[#002AD3] text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-600 transition duration-200"
                    >
                        Entrar
                    </button>
                </form>
            </div>
        </div>
    )
}

export default LoginScreen;