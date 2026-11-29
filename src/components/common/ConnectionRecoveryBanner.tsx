import React from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';

interface ConnectionRecoveryBannerProps {
  isOffline: boolean;
  isReconnecting: boolean;
  onRetry: () => void;
}

export const ConnectionRecoveryBanner: React.FC<ConnectionRecoveryBannerProps> = ({
  isOffline,
  isReconnecting,
  onRetry,
}) => {
  if (!isOffline && !isReconnecting) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-[#181E2B] border border-red-500/50 shadow-2xl rounded-xl p-4 max-w-sm flex items-center space-x-3 text-white">
      <div className="w-10 h-10 rounded-lg bg-red-950 flex items-center justify-center shrink-0">
        {isReconnecting ? (
          <RefreshCw className="w-5 h-5 text-amber-400 animate-spin" />
        ) : (
          <WifiOff className="w-5 h-5 text-red-400" />
        )}
      </div>
      <div className="flex-1 text-xs">
        <div className="font-bold text-sm text-red-300">
          {isReconnecting ? 'Reconnecting to Arena...' : 'Connection Lost'}
        </div>
        <p className="text-[#969DAA] mt-0.5">
          {isReconnecting
            ? 'Restoring match state from PostgreSQL...'
            : 'Match state preserved. Click retry to reconnect.'}
        </p>
      </div>
      {!isReconnecting && (
        <button
          onClick={onRetry}
          className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-bold transition-colors"
        >
          Retry
        </button>
      )}
    </div>
  );
};
