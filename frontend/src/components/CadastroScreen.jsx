// CadastroScreen.jsx
import React from 'react';

function CadastroScreen({ onSwitchToLogin }) {
    return (
        <div className="bg-[#fdfdfd] border-2 border-gray-300 w-[663px] h-[680px] rounded-[40px] flex flex-col justify-center items-center mx-auto my-auto fixed inset-0">
            
            <img 
                src="src/assets/logo.png" 
                alt="Logo Next Pos" 
                className="mb-6 -mt-2"
            />
            
            <h1 className="text-3xl font-bold text-gray-800 mb-2 -mt-5">
                NextPOS
            </h1>
            
            <h2 className="text-lg text-gray-600 mb-8">
                Sistema de Ponto de Venda
            </h2>

            
            <div className="flex gap-4 mb-6 -mt-5">
                <button 
                    onClick={onSwitchToLogin}
                    className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-400 transition"
                >
                    Login
                </button>
                
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
                    Cadastro
                </button>
            </div>

            <div className="w-full max-w-xs">
                <form className="space-y-3 -mt5">
                    <div>
                        <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1">
                            Nome Completo
                        </label>
                        <input 
                            type="text" 
                            id="nome"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Seu nome completo"
                        />
                    </div>

                    <div>
                        <label htmlFor="emailCadastro" className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input 
                            type="email" 
                            id="emailCadastro"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="seu@email.com"
                        />
                    </div>

                    <div>
                        <label htmlFor="senhaCadastro" className="block text-sm font-medium text-gray-700 mb-1">
                            Senha
                        </label>
                        <input 
                            type="password" 
                            id="senhaCadastro"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Crie uma senha"
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmarSenha" className="block text-sm font-medium text-gray-700 mb-1">
                            Confirmar Senha
                        </label>
                        <input 
                            type="password" 
                            id="confirmarSenha"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Confirme sua senha"
                        />
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-[#002AD3] text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-600 transition duration-200 mt-4"
                    >
                        Cadastrar
                    </button>
                </form>
            </div>
        </div>
    )
}

export default CadastroScreen;