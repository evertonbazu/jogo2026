export enum Screen {
    LOGIN,
    GAME,
    END,
    PROFILE,
    ADMIN,
    ADMIN_PLAYER_DETAIL,
}

export interface Question {
    question: string;
    options?: string[];
    answer: string;
    feedbacks?: { [key: string]: string };
    type?: 'input';
    hints?: string[];
    visual?: string;
    visualName?: string;
}

export interface User {
    name: string;
    code: string;
    turma: string;
    firstName: string;
    type: string; // 'aluno', 'professor', etc.
}

export interface RankingEntry {
    code: string;
    name: string;
    score: number;
    turma: string;
}

export interface GameResult {
    score: number;
    totalQuestions: number;
    timeSpent: number;
}

export interface ScoreHistoryEntry {
    id: number;
    game_name: string;
    score: number;
    time_spent: number;
    created_at: string;
}

export interface AdminRankingEntry {
    user_code: string;
    full_name: string;
    turma: string;
    score: number;
    time_spent: number;
    attempts: number;
}