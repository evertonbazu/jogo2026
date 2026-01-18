import React, { useState, useCallback } from 'react';
import { loginUser } from '../services/supabaseService';
import { User } from '../types';
import Loader from './Loader';
import { NOME_DESTE_JOGO } from '../constants';

interface LoginScreenProps {
    onLoginSuccess: (user: User) => void;
    onShowRanking: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onShowRanking }) => {
    const [loginCode, setLoginCode] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [loginMessage, setLoginMessage] = useState('');
    const [isLoginLoading, setIsLoginLoading] = useState(false);

    const handleLogin = useCallback(async () => {
        if (!loginCode || !loginPassword) {
            setLoginMessage('Preencha o código e a senha.');
            return;
        }
        setLoginMessage('');
        setIsLoginLoading(true);
        const upperCaseLoginCode = loginCode.toUpperCase();
        const result = await loginUser(upperCaseLoginCode, loginPassword);
        setIsLoginLoading(false);

        if (result.status === 'success' && result.name && result.turma) {
            onLoginSuccess({ name: result.name, code: upperCaseLoginCode, turma: result.turma, firstName: '', type: result.type });
        } else {
            setLoginMessage(result.message || 'Ocorreu um erro.');
        }
    }, [loginCode, loginPassword, onLoginSuccess]);

    const handleKeyPress = <T,>(action: () => void) => (event: React.KeyboardEvent<T>) => {
        if (event.key === 'Enter') {
            action();
        }
    };
    
    return (
        <div className="bg-white/70 p-6 sm:p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
            <div id="login-form">
                <h1 className="text-3xl sm:text-4xl font-bold text-sky-800">Acessar Jogo</h1>
                <p className="text-xl font-semibold text-blue-600 mt-2">{NOME_DESTE_JOGO}</p>
                <p className="text-lg text-sky-700 mt-4">Digite seu código e senha para entrar.</p>
                <input type="text" value={loginCode} onChange={e => setLoginCode(e.target.value)} onKeyDown={handleKeyPress(handleLogin)} placeholder="Digite seu código (ex.: 5B.036)" className="mt-8 w-full text-xl p-3 rounded-xl border-4 border-sky-300"/>
                <input type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} onKeyDown={handleKeyPress(handleLogin)} placeholder="Sua senha" className="mt-4 w-full text-xl p-3 rounded-xl border-4 border-sky-300"/>
                <button onClick={handleLogin} disabled={isLoginLoading} className="mt-6 w-full bg-blue-500 text-white text-2xl font-bold py-3 rounded-xl shadow-lg hover:bg-blue-600 transition flex items-center justify-center disabled:bg-blue-400">
                    {isLoginLoading ? <Loader className="w-7 h-7" /> : 'Entrar'}
                </button>
                <p className="text-red-500 mt-4 h-5">{loginMessage}</p>
                <button onClick={onShowRanking} className="mt-2 text-sky-600 hover:underline w-full">Ver Ranking</button>
            </div>
        </div>
    );
};

export default LoginScreen;