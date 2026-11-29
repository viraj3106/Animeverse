import React, { useState, useEffect } from 'react';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { ConfigBanner } from '@/components/common/ConfigBanner';
import { ConnectionRecoveryBanner } from '@/components/common/ConnectionRecoveryBanner';
import { LandingPage } from '@/features/landing/LandingPage';
import { AuthModal } from '@/features/auth/AuthModal';
import { Dashboard } from '@/features/dashboard/Dashboard';
import { CreateRoomModal } from '@/features/rooms/CreateRoomModal';
import { JoinRoomModal } from '@/features/rooms/JoinRoomModal';
import { WaitingLobby } from '@/features/lobby/WaitingLobby';
import { BattleArena } from '@/features/battle/BattleArena';
import { ProfileView } from '@/features/profile/ProfileView';
import { MatchHistoryView } from '@/features/history/MatchHistoryView';
import { SettingsModal } from '@/features/settings/SettingsModal';
import { ScreenState, Profile, Room, GameMode } from '@/types/game';
import { AuthService } from '@/services/authService';
import { MatchService, CompleteMatchState } from '@/services/matchService';

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('landing');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [activeMatchState, setActiveMatchState] = useState<CompleteMatchState | null>(null);

  // Modals
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [createMode, setCreateMode] = useState<GameMode>('best_of_10');
  const [joinInitialCode, setJoinInitialCode] = useState<string>('');

  // Network connection state
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [isReconnecting, setIsReconnecting] = useState(false);

  // Initialize player profile & check URL invite param
  useEffect(() => {
    async function init() {
      try {
        const p = await AuthService.getCurrentProfile();
        if (p) {
          setProfile(p);
        }

        // Check for direct join parameter in URL e.g. /?join=7F9A2B
        const urlParams = new URLSearchParams(window.location.search);
        const joinCode = urlParams.get('join');
        if (joinCode) {
          setJoinInitialCode(joinCode.toUpperCase());
          setIsJoinOpen(true);
        }
      } catch {
        // ignore init failure
      }
    }
    init();

    const handleOnline = () => {
      setIsOffline(false);
      setIsReconnecting(true);
      setTimeout(async () => {
        // Rehydrate match state from database if in battle
        if (activeMatchState?.match.id) {
          try {
            const rehydrated = await MatchService.getMatchState(activeMatchState.match.id);
            setActiveMatchState(rehydrated);
          } catch {
            // ignore
          }
        }
        setIsReconnecting(false);
      }, 1000);
    };

    const handleOffline = () => {
      setIsOffline(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [activeMatchState?.match.id]);

  const handleCreateRoom = (mode: GameMode) => {
    if (!profile) {
      setIsAuthOpen(true);
      return;
    }
    setCreateMode(mode);
    setIsCreateOpen(true);
  };

  const handleJoinRoom = () => {
    if (!profile) {
      setIsAuthOpen(true);
      return;
    }
    setIsJoinOpen(true);
  };

  const onRoomCreatedOrJoined = (room: Room) => {
    setActiveRoom(room);
    setIsCreateOpen(false);
    setIsJoinOpen(false);
    setCurrentScreen('lobby');
  };

  const onMatchStarted = async (matchId: string) => {
    try {
      const matchState = await MatchService.getMatchState(matchId);
      setActiveMatchState(matchState);
      setCurrentScreen('battle');
    } catch {
      // ignore
    }
  };

  const handleRetryConnection = async () => {
    setIsReconnecting(true);
    if (activeMatchState?.match.id) {
      try {
        const rehydrated = await MatchService.getMatchState(activeMatchState.match.id);
        setActiveMatchState(rehydrated);
      } catch {
        // ignore
      }
    }
    setTimeout(() => {
      setIsReconnecting(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#090B10] text-[#F5F5F5] flex flex-col font-body selection:bg-[#45A7FF] selection:text-black">
      {/* Top Banner for Supabase Configuration */}
      <ConfigBanner />

      {/* Global Header */}
      <Header
        currentScreen={currentScreen}
        onNavigate={(screen) => setCurrentScreen(screen)}
        profile={profile}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Screen Router */}
      <main className="flex-1">
        {currentScreen === 'landing' && (
          <LandingPage
            onCreateBattle={() => handleCreateRoom('best_of_10')}
            onJoinBattle={handleJoinRoom}
            onExploreRoster={() => {
              if (profile) setCurrentScreen('dashboard');
              else setIsAuthOpen(true);
            }}
          />
        )}

        {currentScreen === 'dashboard' && profile && (
          <Dashboard
            profile={profile}
            onCreateRoom={handleCreateRoom}
            onJoinRoom={handleJoinRoom}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
          />
        )}

        {currentScreen === 'lobby' && activeRoom && profile && (
          <WaitingLobby
            room={activeRoom}
            currentProfile={profile}
            onMatchStarted={onMatchStarted}
            onLeaveRoom={() => {
              setActiveRoom(null);
              setCurrentScreen('dashboard');
            }}
          />
        )}

        {currentScreen === 'battle' && activeMatchState && profile && (
          <BattleArena
            initialMatchState={activeMatchState}
            currentProfile={profile}
            onReturnToDashboard={() => {
              setActiveMatchState(null);
              setActiveRoom(null);
              setCurrentScreen('dashboard');
            }}
          />
        )}

        {currentScreen === 'profile' && profile && (
          <ProfileView
            profile={profile}
            onProfileUpdated={(updated) => setProfile(updated)}
            onBack={() => setCurrentScreen('dashboard')}
          />
        )}

        {currentScreen === 'history' && profile && (
          <MatchHistoryView
            profile={profile}
            onBack={() => setCurrentScreen('dashboard')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={(p) => {
          setProfile(p);
          setCurrentScreen('dashboard');
        }}
      />

      <CreateRoomModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        initialMode={createMode}
        onRoomCreated={onRoomCreatedOrJoined}
      />

      <JoinRoomModal
        isOpen={isJoinOpen}
        onClose={() => setIsJoinOpen(false)}
        initialCode={joinInitialCode}
        onRoomJoined={onRoomCreatedOrJoined}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* Disconnect and Recovery Banner */}
      <ConnectionRecoveryBanner
        isOffline={isOffline}
        isReconnecting={isReconnecting}
        onRetry={handleRetryConnection}
      />
    </div>
  );
};
