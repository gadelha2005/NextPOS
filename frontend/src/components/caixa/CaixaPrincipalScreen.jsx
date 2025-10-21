import React from 'react';

function CaixaPrincipalScreen({ user, onLogout }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">N</span>
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold text-gray-900">NextPOS</h1>
                                    <p className="text-sm text-gray-500">Sistema de Caixa</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">Olá,</p>
                                <p className="text-lg font-bold text-blue-600">{user.nome}</p>
                            </div>
                            <button
                                onClick={onLogout}
                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition duration-200 flex items-center space-x-2"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                <span>Sair</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        Bem-vindo ao Caixa! 🏪
                    </h2>
                    <p className="text-lg text-gray-600">
                        Pronto para começar as vendas do dia
                    </p>
                </div>

                {/* Status Card */}
                <div className="bg-white rounded-2xl shadow-lg p-6 max-w-2xl mx-auto mb-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">Sessão Ativa</h3>
                                <p className="text-gray-600">Você está logado como operador de caixa</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-500">Tipo de acesso</p>
                            <p className="text-lg font-bold text-blue-600">Caixa</p>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {/* Nova Venda */}
                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-200 border border-gray-100">
                        <div className="flex items-center space-x-4 mb-4">
                            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">Nova Venda</h3>
                        </div>
                        <p className="text-gray-600 mb-4">Iniciar uma nova venda no caixa</p>
                        <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition duration-200">
                            Abrir Venda
                        </button>
                    </div>

                    {/* Consultar Produtos */}
                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-200 border border-gray-100">
                        <div className="flex items-center space-x-4 mb-4">
                            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">Consultar</h3>
                        </div>
                        <p className="text-gray-600 mb-4">Buscar produtos e verificar preços</p>
                        <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition duration-200">
                            Consultar
                        </button>
                    </div>

                    {/* Fechar Caixa */}
                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-200 border border-gray-100">
                        <div className="flex items-center space-x-4 mb-4">
                            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">Fechamento</h3>
                        </div>
                        <p className="text-gray-600 mb-4">Fechar o caixa e gerar relatório</p>
                        <button className="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded-lg font-medium transition duration-200">
                            Fechar Caixa
                        </button>
                    </div>
                </div>

                {/* User Info Card */}
                <div className="bg-white rounded-2xl shadow-lg p-6 max-w-2xl mx-auto mt-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Informações da Sessão</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-gray-500">Usuário</p>
                            <p className="text-lg font-medium text-gray-900">{user.nome}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <p className="text-lg font-medium text-gray-900">{user.email}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Tipo de Acesso</p>
                            <p className="text-lg font-medium text-blue-600">Caixa</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">ID do Usuário</p>
                            <p className="text-lg font-medium text-gray-900">#{user.id}</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default CaixaPrincipalScreen;