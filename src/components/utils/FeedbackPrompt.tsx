import React, { useState, useEffect } from 'react';
import { X, MessageSquare, ExternalLink } from 'lucide-react';

const FEEDBACK_STORAGE_KEY = 'gemaverse_feedback_prompt';
const FEEDBACK_DISMISSED_KEY = 'gemaverse_feedback_dismissed';
const DAYS_BEFORE_PROMPT = 3; // Show after 3 days
const DAYS_AFTER_DISMISS = 7; // Don't show again for 7 days after dismiss

const FeedbackPrompt: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Check if user has dismissed recently
    const dismissedUntil = localStorage.getItem(FEEDBACK_DISMISSED_KEY);
    if (dismissedUntil) {
      const dismissedDate = new Date(dismissedUntil);
      if (dismissedDate > new Date()) {
        return; // Still in dismiss period
      }
    }

    // Check first visit date
    const firstVisit = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!firstVisit) {
      // First time visiting, set the date
      localStorage.setItem(FEEDBACK_STORAGE_KEY, new Date().toISOString());
      return;
    }

    // Check if enough time has passed
    const firstVisitDate = new Date(firstVisit);
    const daysSinceFirstVisit = Math.floor(
      (Date.now() - firstVisitDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysSinceFirstVisit >= DAYS_BEFORE_PROMPT) {
      // Show the prompt
      setShow(true);
    }
  }, []);

  const handleDismiss = () => {
    setShow(false);
    // Set dismiss date to 7 days from now
    const dismissUntil = new Date();
    dismissUntil.setDate(dismissUntil.getDate() + DAYS_AFTER_DISMISS);
    localStorage.setItem(FEEDBACK_DISMISSED_KEY, dismissUntil.toISOString());
  };

  const handleGiveFeedback = () => {
    window.open('https://gemaverse.userjot.com/', '_blank', 'noopener,noreferrer');
    handleDismiss();
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-5 duration-300 max-w-sm">
      <div className="glass-card p-4 border-purple-500/30 shadow-lg">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-purple-400" />
            <h3 className="text-white font-semibold text-sm">Help Us Improve</h3>
          </div>
          <button
            onClick={handleDismiss}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-gray-300 text-xs mb-4">
          You&apos;ve been using Gemaverse for a while now. We&apos;d love to hear your feedback to make the platform even better!
        </p>
        <div className="flex gap-2">
          <button
            onClick={handleGiveFeedback}
            className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white text-xs font-medium px-4 py-2 rounded-lg transition-all flex items-center justify-center gap-2"
          >
            Give Feedback
            <ExternalLink className="w-3 h-3" />
          </button>
          <button
            onClick={handleDismiss}
            className="glass-card-subtle text-gray-400 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackPrompt;
