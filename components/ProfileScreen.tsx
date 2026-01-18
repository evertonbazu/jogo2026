import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { User, ScoreHistoryEntry } from '../types';
import { getUserGameHistory } from '../services/supabaseService';
import Loader from './Loader';
import { NOME_DESTE_JOGO } from '../constants';

interface ProfileScreenProps {
    user: User;
    onBack: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onBack }) => {
    const [history, setHistory] = useState<ScoreHistoryEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchHistory = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        const result = await getUserGameHistory(user.code);
        if (result.status === 'success') {
            setHistory(result.data);
        } else {
            setError(result.message);
        }
        setIsLoading(false);
    }, [user.code]);

    useEffect(() => {
        fetchHistory();
    }, [fetchHistory]);

    const filteredHistory = useMemo(() => {
        return history.filter(entry => entry.game_name === NOME_DESTE_JOGO);
    }, [history]);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="bg-white/70 p-6 sm:p-8 rounded-2xl shadow-xl max-w-3xl w-full text-center my-8 flex flex-col">
            <h1 className="text-3xl sm:text-4xl font-bold text-sky-800">Meu Perfil</h1>
            
            <div className="bg-white/50 rounded-lg p-4 mt-6 text-left text-sky-900">
                <p><strong>Nome:</strong> {user.name}</p>
                <p><strong>Turma:</strong> {user.turma}</p>
                <p><strong>Código:</strong> {user.code}</p>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-sky-800 mt-6 mb-4">Histórico ({NOME_DESTE_JOGO})</h2>
            <div className="overflow-y-auto h-64 bg-white/50 rounded-lg border border-sky-200">
                <table className="w-full text-left">
                    <thead className="bg-sky-200 sticky top-0">
                        <tr>
                            <th className="p-2">Data e Hora</th>
                            <th className="p-2">Pontuação</th>
                            <th className="p-2">Tempo</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr><td colSpan={3} className="p-8 text-center"><div className="mx-auto"><Loader className="w-6 h-6 border-sky-600 border-t-transparent"/></div></td></tr>
                        ) : error ? (
                            <tr><td colSpan={3} className="p-4 text-center text-red-500">{error}</td></tr>
                        ) : filteredHistory.length === 0 ? (
                            <tr><td colSpan={3} className="p-4 text-center">Você ainda não jogou nenhuma partida deste jogo.</td></tr>
                        ) : (
                            filteredHistory.map((entry) => (
                                <tr key={entry.id} className="border-b border-sky-100">
                                    <td className="p-2">{formatDate(entry.created_at)}</td>
                                    <td className="p-2">{entry.score} / 12</td>
                                    <td className="p-2">{entry.time_spent} seg</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <button onClick={onBack} className="mt-8 w-full bg-sky-500 text-white text-2xl sm:text-3xl font-bold py-3 rounded-xl shadow-lg hover:bg-sky-600 transition">
                Voltar
            </button>
        </div>
    );
};

export default ProfileScreen;