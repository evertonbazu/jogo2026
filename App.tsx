import React, { useState, useEffect, useCallback } from 'react';
import LoginScreen from './components/LoginScreen';
import GameScreen from './components/GameScreen';
import EndScreen from './components/EndScreen';
import ProfileScreen from './components/ProfileScreen';
import AdminScreen from './components/AdminScreen';
import AdminPlayerDetailScreen from './components/AdminPlayerDetailScreen';
import TopBar from './components/TopBar';
import { User, Screen, GameResult } from './types';
import { audioService } from './services/audioService';

const App: React.FC = () => {
    const [screen, setScreen] = useState<Screen>(Screen.LOGIN);
    const [previousScreen, setPreviousScreen] = useState<Screen>(Screen.LOGIN);
    const [loggedInUser, setLoggedInUser] = useState<User | null>(null);
    const [lastGameResult, setLastGameResult] = useState<GameResult | null>(null);
    const [selectedUserCode, setSelectedUserCode] = useState<string | null>(null);
    const [animationClass, setAnimationClass] = useState('opacity-100');

    const changeScreen = useCallback((newScreen: Screen) => {
        if (screen === newScreen) return;

        setAnimationClass('opacity-0');
        setTimeout(() => {
            setScreen(newScreen);
            setAnimationClass('opacity-100');
        }, 300); // This duration should match the CSS transition
    }, [screen]);

    useEffect(() => {
        try {
            const storedUser = sessionStorage.getItem('loggedInUser');
            if (storedUser) {
                const user: User = JSON.parse(storedUser);
                setLoggedInUser(user);
                setScreen(Screen.GAME);
            }
        } catch (error) {
            console.error("Failed to parse user from session storage:", error);
            sessionStorage.removeItem('loggedInUser');
        }
    }, []);
    
    // Handles redirects for protected screens if the user is not logged in
    useEffect(() => {
        const isProtected = [Screen.GAME, Screen.PROFILE, Screen.ADMIN, Screen.ADMIN_PLAYER_DETAIL].includes(screen);
        if (isProtected && !loggedInUser) {
            setScreen(Screen.LOGIN); // Redirect without animation
        }
    }, [screen, loggedInUser]);

    const handleLoginSuccess = useCallback((user: User) => {
        const firstName = user.name.split(' ')[0];
        const userWithFirstName = { ...user, firstName };
        setLoggedInUser(userWithFirstName);
        sessionStorage.setItem('loggedInUser', JSON.stringify(userWithFirstName));
        changeScreen(Screen.GAME);
    }, [changeScreen]);

    const handleGameEnd = useCallback((result: GameResult) => {
        audioService.playGameOverSound();
        setLastGameResult(result);
        changeScreen(Screen.END);
    }, [changeScreen]);

    const handlePlayAgain = useCallback(() => {
        setLastGameResult(null);
        changeScreen(Screen.GAME);
    }, [changeScreen]);
    
    const handleBackToLogin = useCallback(() => {
        setLastGameResult(null);
        setLoggedInUser(null);
        sessionStorage.removeItem('loggedInUser');
        changeScreen(Screen.LOGIN);
    }, [changeScreen]);

    const handleShowProfile = useCallback(() => {
        setPreviousScreen(screen);
        changeScreen(Screen.PROFILE);
    }, [screen, changeScreen]);
    
    const handleShowAdmin = useCallback(() => {
        if (loggedInUser?.type === 'professor') {
            setPreviousScreen(screen);
            changeScreen(Screen.ADMIN);
        }
    }, [screen, loggedInUser, changeScreen]);

    const handleShowRanking = useCallback(() => {
        setPreviousScreen(screen);
        setLastGameResult(null); // Ensure no old game result is shown
        changeScreen(Screen.END);
    }, [screen, changeScreen]);

    const handleShowAdminPlayerDetail = useCallback((userCode: string) => {
        setSelectedUserCode(userCode);
        setPreviousScreen(Screen.ADMIN);
        changeScreen(Screen.ADMIN_PLAYER_DETAIL);
    }, [changeScreen]);

    const handleBackToPreviousScreen = useCallback(() => {
        changeScreen(previousScreen);
    }, [previousScreen, changeScreen]);

    const renderScreen = () => {
        switch (screen) {
            case Screen.GAME:
                return loggedInUser ? <GameScreen user={loggedInUser} onGameEnd={handleGameEnd} /> : null;
            case Screen.END:
                return <EndScreen 
                            user={loggedInUser} 
                            gameResult={lastGameResult} 
                            onPlayAgain={handlePlayAgain}
                            onBackToLogin={handleBackToLogin}
                        />;
            case Screen.PROFILE:
                return loggedInUser ? <ProfileScreen user={loggedInUser} onBack={handleBackToPreviousScreen} /> : null;
            case Screen.ADMIN:
                return loggedInUser?.type === 'professor' ? <AdminScreen onBack={handleBackToPreviousScreen} onPlayerClick={handleShowAdminPlayerDetail} /> : null;
            case Screen.ADMIN_PLAYER_DETAIL:
                return (loggedInUser?.type === 'professor' && selectedUserCode) ? <AdminPlayerDetailScreen userCode={selectedUserCode} onBack={handleBackToPreviousScreen} /> : null;
            case Screen.LOGIN:
            default:
                return <LoginScreen onLoginSuccess={handleLoginSuccess} onShowRanking={() => changeScreen(Screen.END)} />;
        }
    };

    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-start p-4">
            {loggedInUser && screen !== Screen.LOGIN && (
                <TopBar 
                    user={loggedInUser} 
                    onProfileClick={handleShowProfile} 
                    onLogoutClick={handleBackToLogin}
                    onAdminClick={handleShowAdmin}
                    onRankingClick={handleShowRanking}
                />
            )}
            <main className={`w-full flex-grow flex items-center justify-center transition-opacity duration-300 ease-in-out ${animationClass}`}>
                {renderScreen()}
            </main>
        </div>
    );
};

export default App;