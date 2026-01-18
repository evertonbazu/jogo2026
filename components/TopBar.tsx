import React from 'react';
import { User } from '../types';
import UserIcon from './icons/UserIcon';
import LogoutIcon from './icons/LogoutIcon';
import AdminIcon from './icons/AdminIcon';
import RankingIcon from './icons/RankingIcon';

interface TopBarProps {
    user: User;
    onProfileClick: () => void;
    onLogoutClick: () => void;
    onAdminClick: () => void;
    onRankingClick: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ user, onProfileClick, onLogoutClick, onAdminClick, onRankingClick }) => {
    return (
        <header className="w-full max-w-5xl p-4 bg-white/20 rounded-xl shadow-md mb-4 flex justify-between items-center">
            <div className="text-white">
                <span className="text-lg font-medium">Bem-vindo(a),</span>
                <h1 className="text-2xl font-bold">{user.firstName}</h1>
            </div>
            <div className="flex items-center gap-3">
                 {user.type === 'professor' && (
                    <button 
                        onClick={onAdminClick}
                        className="flex items-center bg-white/30 p-3 rounded-full hover:bg-white/50 transition-colors duration-200"
                        aria-label="Painel Administrativo"
                        title="Painel Administrativo"
                    >
                        <AdminIcon />
                    </button>
                )}
                <button 
                    onClick={onRankingClick}
                    className="flex items-center bg-white/30 p-3 rounded-full hover:bg-white/50 transition-colors duration-200"
                    aria-label="Ver ranking"
                    title="Ver ranking"
                >
                    <RankingIcon />
                </button>
                <button 
                    onClick={onProfileClick} 
                    className="flex items-center bg-white/30 p-3 rounded-full hover:bg-white/50 transition-colors duration-200"
                    aria-label="Ver perfil"
                    title="Ver perfil"
                >
                    <UserIcon />
                </button>
                <button 
                    onClick={onLogoutClick} 
                    className="flex items-center bg-white/30 p-3 rounded-full hover:bg-white/50 transition-colors duration-200"
                    aria-label="Sair"
                    title="Sair"
                >
                    <LogoutIcon />
                </button>
            </div>
        </header>
    );
};

export default TopBar;