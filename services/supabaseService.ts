import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY, NOME_DESTE_JOGO } from '../constants';
import { RankingEntry, ScoreHistoryEntry, AdminRankingEntry, User } from '../types';

// Create a single, shared Supabase client
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Helper to format names consistently
const capitalizeName = (name: string): string => {
    if (!name) return '';
    return name
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

// Generic error handler
const handleSupabaseError = (error: any, context: string): string => {
    try {
        console.error(`Supabase error in ${context}:`, JSON.stringify(error, null, 2));
    } catch (e) {
        console.error(`Supabase error in ${context}:`, error);
    }

    // Default error message
    let errorMessage = 'Ocorreu um erro desconhecido.';

    // Try to extract a meaningful message from the error object
    if (error && typeof error === 'object') {
        if (typeof error.message === 'string' && error.message) {
            errorMessage = error.message;
        } else if (typeof error.details === 'string' && error.details) {
            errorMessage = error.details;
        } else if (typeof error.error_description === 'string' && error.error_description) {
            errorMessage = error.error_description;
        }
    } else if (typeof error === 'string' && error.length > 0) {
        errorMessage = error;
    }

    // Provide more user-friendly messages for specific, common errors
    if (error?.code === '23505' || errorMessage.includes('duplicate key value')) {
        return 'Este código de acesso já está em uso.';
    }

    return `Falha de comunicação: ${errorMessage}`;
};

export const loginUser = async (code: string, password: string) => {
    const { data, error } = await supabase
        .from('users')
        .select('full_name, turma, password, type')
        .eq('code', code)
        .single();

    if (error) {
        if (error.code === 'PGRST116') { // "Not a single row" - user not found
            return { status: 'not_found' as const, message: 'Usuário não encontrado.' };
        }
        return { status: 'error' as const, message: handleSupabaseError(error, 'login') };
    }

    if (data.password !== password) {
        return { status: 'error' as const, message: 'Senha incorreta.' };
    }

    return {
        status: 'success' as const,
        name: capitalizeName(data.full_name),
        turma: data.turma,
        type: data.type,
    };
};

const mapRankingData = (data: any[]): RankingEntry[] => {
    if (!data) return [];
    return data.map(item => ({
        code: item.users.code,
        name: capitalizeName(item.users.full_name),
        score: item.score,
        turma: item.users.turma,
    }));
};

export const getRanking = async () => {
    const { data, error } = await supabase
        .from('best_scores')
        .select('score, users ( code, full_name, turma )')
        .eq('game_name', NOME_DESTE_JOGO)
        .order('score', { ascending: false })
        .order('time_spent', { ascending: true })
        .limit(100);

    if (error) {
        return { status: 'error' as const, message: handleSupabaseError(error, 'getRanking') };
    }

    return {
        status: 'success' as const,
        ranking: mapRankingData(data),
    };
};

export const saveScoreAndGetRanking = async (fullName: string, turma: string, score: number, time: number, code: string) => {
    // 1. Log the current attempt in a history table
    const { error: historyError } = await supabase
        .from('scores')
        .insert([{ user_code: code, game_name: NOME_DESTE_JOGO, score, time_spent: time }]);
    
    if (historyError) {
        // Log the error but continue, as updating the best score is more critical
        console.error("Error saving score to history:", historyError);
    }

    // 2. Check for an existing best score
    const { data: currentBest, error: fetchError } = await supabase
        .from('best_scores')
        .select('score, time_spent')
        .eq('user_code', code)
        .eq('game_name', NOME_DESTE_JOGO)
        .maybeSingle();

    if (fetchError) {
        return { status: 'error' as const, message: handleSupabaseError(fetchError, 'saveScore-fetch') };
    }
    
    // 3. Decide if the new score is better
    const isNewScoreBetter = !currentBest || score > currentBest.score || (score === currentBest.score && time < currentBest.time_spent);

    // 4. If it's better, update (or insert) the best score
    if (isNewScoreBetter) {
        const { error: upsertError } = await supabase
            .from('best_scores')
            .upsert({ user_code: code, game_name: NOME_DESTE_JOGO, score, time_spent: time });

        if (upsertError) {
            return { status: 'error' as const, message: handleSupabaseError(upsertError, 'saveScore-upsert') };
        }
    }
    
    // 5. Return the updated ranking
    return getRanking();
};

export const getUserGameHistory = async (userCode: string): Promise<{ status: 'success', data: ScoreHistoryEntry[] } | { status: 'error', message: string }> => {
    const { data, error } = await supabase
        .from('scores')
        .select('id, game_name, score, time_spent, created_at')
        .eq('user_code', userCode)
        .order('created_at', { ascending: false });

    if (error) {
        return { status: 'error', message: handleSupabaseError(error, 'getUserGameHistory') };
    }

    return { status: 'success', data };
};

export const getAllBestScores = async (): Promise<{ status: 'success', data: AdminRankingEntry[] } | { status: 'error', message: string }> => {
    const { data, error } = await supabase
        .from('admin_ranking')
        .select('user_code, full_name, turma, score, time_spent, attempts')
        .eq('game_name', NOME_DESTE_JOGO);
    
    if (error) {
        return { status: 'error', message: handleSupabaseError(error, 'getAllBestScores') };
    }

    const formattedData = (data || []).map(entry => ({
        ...entry,
        full_name: capitalizeName(entry.full_name),
    }));

    return { status: 'success', data: formattedData };
};

export const getUserDetailsAndHistory = async (userCode: string): Promise<{ status: 'success', data: { details: User, history: ScoreHistoryEntry[] } } | { status: 'error', message: string }> => {
    const [detailsResult, historyResult] = await Promise.all([
        supabase.from('users').select('full_name, turma, code, type').eq('code', userCode).single(),
        supabase.from('scores').select('id, game_name, score, time_spent, created_at').eq('user_code', userCode).order('created_at', { ascending: false })
    ]);

    if (detailsResult.error) {
        return { status: 'error', message: handleSupabaseError(detailsResult.error, 'getUserDetails') };
    }
    if (historyResult.error) {
        return { status: 'error', message: handleSupabaseError(historyResult.error, 'getUserHistoryForAdmin') };
    }
    
    const formattedName = capitalizeName(detailsResult.data.full_name);
    const userDetails: User = {
        name: formattedName,
        code: detailsResult.data.code,
        turma: detailsResult.data.turma,
        firstName: formattedName.split(' ')[0],
        type: detailsResult.data.type,
    };

    return { status: 'success', data: { details: userDetails, history: historyResult.data } };
};
