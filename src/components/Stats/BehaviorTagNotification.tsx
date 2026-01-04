import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { apiFetch } from "@/lib/api";
import { Clock, Tag, X, AlertCircle } from "lucide-react";

interface TaggableStatus {
  taggable: boolean;
  matchId: string | null;
  timeRemaining: number;
  minutesRemaining: number;
  secondsRemaining: number;
}

const BehaviorTagNotification = ({ userId }: { userId: string | null }) => {
  const router = useRouter();
  const [status, setStatus] = useState<TaggableStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const checkTaggable = async () => {
      try {
        const data = await apiFetch<TaggableStatus>(`/valorant-behavior/check-taggable?userId=${encodeURIComponent(userId)}`);
        setStatus(data);
      } catch (error) {
        console.error("Error checking taggable status:", error);
      } finally {
        setLoading(false);
      }
    };

    checkTaggable();
    const interval = setInterval(checkTaggable, 1000); // Update every second

    return () => clearInterval(interval);
  }, [userId]);

  const handleTagNow = () => {
    if (status?.matchId) {
      router.push(`/valorant/behavior?matchId=${encodeURIComponent(status.matchId)}`);
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    // Store dismissal in localStorage to prevent showing again for this match
    if (status?.matchId) {
      localStorage.setItem(`tag-notification-dismissed-${status.matchId}`, Date.now().toString());
    }
  };

  // Check if notification was dismissed for this match
  useEffect(() => {
    if (status?.matchId) {
      const dismissedKey = localStorage.getItem(`tag-notification-dismissed-${status.matchId}`);
      if (dismissedKey) {
        setDismissed(true);
      }
    }
  }, [status?.matchId]);

  if (loading || !status || !status.taggable || dismissed) {
    return null;
  }

  const formatTime = () => {
    if (status.minutesRemaining > 0) {
      return `${status.minutesRemaining}m ${status.secondsRemaining}s`;
    }
    return `${status.secondsRemaining}s`;
  };

  return (
    <div className="glass-card p-4 mb-6 border-yellow-500/30 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 via-purple-500/10 to-cyan-500/10 animate-pulse opacity-50"></div>
      
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center border border-yellow-500/30">
            <Tag className="w-5 h-5 text-yellow-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-semibold text-sm mb-1 flex items-center gap-2">
              Tag Players from Your Last Match
              <span className="text-xs px-2 py-0.5 bg-yellow-500/20 text-yellow-400 rounded-full border border-yellow-500/30">
                {formatTime()} left
              </span>
            </h3>
            <p className="text-gray-400 text-xs">
              Tag both teammates and enemies with behavior tags. This window closes in <span className="text-yellow-400 font-medium">{formatTime()}</span>.
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleTagNow}
            className="btn-modern-primary px-4 py-2 text-sm font-medium flex items-center gap-2 whitespace-nowrap"
          >
            <Tag className="w-4 h-4" />
            Tag Now
          </button>
          <button
            onClick={handleDismiss}
            className="glass-card-subtle p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 transition-all duration-1000"
          style={{
            width: `${Math.max(0, Math.min(100, (status.timeRemaining / (15 * 60 * 1000)) * 100))}%`
          }}
        />
      </div>
    </div>
  );
};

export default BehaviorTagNotification;
