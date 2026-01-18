import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { AdminRankingEntry } from '../types';
import { getAllBestScores } from '../services/supabaseService';
import Loader from './Loader';

interface AdminScreenProps {
    onBack: () => void;
    onPlayerClick: (userCode: string) => void;
}

type SortableKeys = keyof AdminRankingEntry;

const AdminScreen: React.FC<AdminScreenProps> = ({ onBack, onPlayerClick }) => {
    const [ranking, setRanking] = useState<AdminRankingEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [sortConfig, setSortConfig] = useState<{ key: SortableKeys; direction: 'ascending' | 'descending' } | null>({ key: 'score', direction: 'descending' });

    const fetchAllScores = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        const result = await getAllBestScores();
        if (result.status === 'success') {
            setRanking(result.data);
        } else {
            setError(result.message);
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        fetchAllScores();
    }, [fetchAllScores]);
    
    const sortedRanking = useMemo(() => {
        let sortableItems = [...ranking];
        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [ranking, sortConfig]);

    const requestSort = (key: SortableKeys) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const getSortIndicator = (key: SortableKeys) => {
        if (!sortConfig || sortConfig.key !== key) {
            return null;
        }
        return sortConfig.direction === 'ascending' ? ' ▲' : ' ▼';
    };

    return (
        <div className="bg-white/70 p-6 sm:p-8 rounded-2xl shadow-xl max-w-4xl w-full text-center my-8 flex flex-col">
            <h1 className="text-3xl sm:text-4xl font-bold text-sky-800">Painel Administrativo</h1>
            <p className="text-lg text-sky-700 mt-2">Melhores resultados de todos os jogadores.</p>
            
            <div className="overflow-y-auto h-96 bg-white/50 rounded-lg border border-sky-200 mt-6">
                <table className="w-full text-left">
                    <thead className="bg-sky-200 sticky top-0">
                        <tr>
                            <th className="p-2 cursor-pointer" onClick={() => requestSort('full_name')}>Nome {getSortIndicator('full_name')}</th>
                            <th className="p-2 cursor-pointer" onClick={() => requestSort('turma')}>Turma {getSortIndicator('turma')}</th>
                            <th className="p-2 cursor-pointer" onClick={() => requestSort('score')}>Pontos {getSortIndicator('score')}</th>
                            <th className="p-2 cursor-pointer" onClick={() => requestSort('time_spent')}>Tempo (s) {getSortIndicator('time_spent')}</th>
                            <th className="p-2 cursor-pointer" onClick={() => requestSort('attempts')}>Tentativas {getSortIndicator('attempts')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr><td colSpan={5} className="p-8 text-center"><div className="mx-auto"><Loader className="w-6 h-6 border-sky-600 border-t-transparent"/></div></td></tr>
                        ) : error ? (
                            <tr><td colSpan={5} className="p-4 text-center text-red-500">{error}</td></tr>
                        ) : sortedRanking.length === 0 ? (
                            <tr><td colSpan={5} className="p-4 text-center">Nenhum resultado encontrado.</td></tr>
                        ) : (
                            sortedRanking.map((entry) => (
                                <tr key={entry.user_code} className="border-b border-sky-100">
                                    <td className="p-2">
                                        <button 
                                            onClick={() => onPlayerClick(entry.user_code)}
                                            className="text-blue-600 hover:underline text-left w-full"
                                            title={`Ver detalhes de ${entry.full_name}`}
                                        >
                                            {entry.full_name}
                                        </button>
                                    </td>
                                    <td className="p-2">{entry.turma}</td>
                                    <td className="p-2">{entry.score}</td>
                                    <td className="p-2">{entry.time_spent}</td>
                                    <td className="p-2">{entry.attempts}</td>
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

export default AdminScreen;