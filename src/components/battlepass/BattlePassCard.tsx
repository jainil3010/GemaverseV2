import React from "react";
import { motion } from "framer-motion";
import { Lock, Check, Target, BookOpen, Trophy, Star, Zap, Award } from "lucide-react";

export type CardState = 'locked' | 'unlockable' | 'claimed';
export type CardVariant = 'free' | 'premium';

interface BattlePassCardProps {
  tier: number;
  reward?: {
    type: string;
    name: string;
    description: string;
    isPremium?: boolean;
  };
  // Legacy props for backward compatibility
  isLocked?: boolean;
  isUnlockable?: boolean;
  isClaimed?: boolean;
  isCurrentTier?: boolean;
  isPremium?: boolean;
  onHover?: () => void;
  onClick?: () => void;
  // New props matching reference
  state?: CardState;
  variant?: CardVariant;
  rewardLabel?: string;
  rewardIcon?: 'target' | 'book' | 'trophy' | 'star' | 'zap' | 'award';
  className?: string;
}

const iconMap = {
  target: Target,
  book: BookOpen,
  trophy: Trophy,
  star: Star,
  zap: Zap,
  award: Award,
};

const BattlePassCard: React.FC<BattlePassCardProps> = ({
  tier,
  reward,
  isLocked,
  isUnlockable,
  isClaimed,
  isCurrentTier,
  isPremium = false,
  onHover,
  onClick,
  state,
  variant,
  rewardLabel,
  rewardIcon = 'star',
  className,
}) => {
  // Determine state from legacy props or new props
  const cardState: CardState = state || 
    (isClaimed ? 'claimed' : isUnlockable ? 'unlockable' : 'locked');
  
  // Determine variant from legacy props or new props
  const cardVariant: CardVariant = variant || (isPremium ? 'premium' : 'free');
  
  // Get reward label
  const getRewardLabel = () => {
    if (rewardLabel) return rewardLabel;
    if (cardState === 'locked') {
      return cardVariant === 'premium' ? 'Elite Reward' : 'Basic Reward';
    }
    if (cardState === 'unlockable') {
      return cardVariant === 'premium' ? 'Premium Ready' : 'Ready to Claim';
    }
    if (cardState === 'claimed') {
      return cardVariant === 'premium' ? 'Pro Unlock' : 'Completed Goal';
    }
    return reward?.name || 'Reward';
  };

  // Get icon component
  const getIconComponent = () => {
    // Use rewardIcon if provided, otherwise determine from state
    if (rewardIcon && iconMap[rewardIcon]) {
      return iconMap[rewardIcon];
    }
    
    // Default icons based on state
    if (cardState === 'unlockable') {
      return cardVariant === 'premium' ? Star : Zap;
    }
    if (cardState === 'claimed') {
      return Trophy;
    }
    return Star; // Default for locked
  };

  const Icon = getIconComponent();
  const isPremiumVariant = cardVariant === 'premium';
  const isLockedState = cardState === 'locked';
  const isUnlockableState = cardState === 'unlockable';
  const isClaimedState = cardState === 'claimed';

  // Color definitions
  const primaryColor = isPremiumVariant ? '#FFD700' : '#3B82F6';
  const premiumColor = '#FFD700';
  const accentColor = isPremiumVariant ? '#FF4655' : '#1E40AF';

  return (
    <motion.div
      className={`
        relative w-[120px] h-[160px] rounded-lg overflow-hidden
        transition-all duration-300 ease-out cursor-pointer
        border
        ${isLockedState ? 'bg-gradient-to-b from-[#1E293B] to-[#0F1419] border-white/10' : ''}
        ${isUnlockableState ? `bg-gradient-to-b from-[#1E293B] to-[#0F1419] border-2 ${isPremiumVariant ? 'border-[#FFD700]/60' : 'border-[#3B82F6]/60'}` : ''}
        ${isClaimedState ? `bg-gradient-to-b ${isPremiumVariant ? 'from-[#FFD700]/20 to-[#FF4655]/10' : 'from-[#3B82F6]/20 to-[#1E40AF]/10'} ${isPremiumVariant ? 'border-[#FFD700]/40' : 'border-[#3B82F6]/40'}` : ''}
        shadow-lg
        hover:-translate-y-1 hover:shadow-xl
        ${isUnlockableState ? (isPremiumVariant ? 'shadow-[0_0_30px_rgba(255,215,0,0.4)]' : 'shadow-[0_0_30px_rgba(59,130,246,0.4)]') : ''}
        ${className || ''}
      `}
      onHoverStart={onHover}
      onClick={onClick}
      whileHover={{ 
        y: -4, 
        scale: 1.02,
      }}
      whileTap={{ scale: 0.98 }}
      animate={isUnlockableState ? {
        boxShadow: [
          isPremiumVariant ? '0 0 20px rgba(255,215,0,0.3)' : '0 0 20px rgba(59,130,246,0.3)',
          isPremiumVariant ? '0 0 40px rgba(255,215,0,0.5)' : '0 0 40px rgba(59,130,246,0.5)',
          isPremiumVariant ? '0 0 20px rgba(255,215,0,0.3)' : '0 0 20px rgba(59,130,246,0.3)',
        ],
      } : {}}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {/* Premium badge */}
      {isPremiumVariant && (
        <div className="absolute top-0 left-0 right-0 flex justify-center z-10">
          <span className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-white text-[9px] font-bold px-2 py-0.5 rounded-b -mt-0.5">
            PREMIUM
          </span>
        </div>
      )}

      {/* Tier number */}
      <div
        className={`
          absolute top-2 right-2 text-lg font-bold z-10
          ${isLockedState ? 'text-white/50' : ''}
          ${isUnlockableState ? (isPremiumVariant ? 'text-[#FFD700]' : 'text-[#3B82F6]') : ''}
          ${isClaimedState ? (isPremiumVariant ? 'text-[#FFD700]' : 'text-[#3B82F6]') : ''}
        `}
      >
        {tier}
      </div>

      {/* Reward icon container */}
      <div className="absolute inset-0 flex items-center justify-center pt-2">
        <div
          className={`
            relative w-14 h-14 flex items-center justify-center rounded-lg
            transition-all duration-300
            ${isLockedState ? 'bg-white/5' : ''}
            ${isUnlockableState ? (isPremiumVariant ? 'bg-[#FFD700]/20' : 'bg-[#3B82F6]/20') : ''}
            ${isClaimedState ? (isPremiumVariant ? 'bg-[#FFD700]/20' : 'bg-[#3B82F6]/20') : ''}
          `}
        >
          {/* Icon with blur for locked state */}
          <Icon
            className={`
              w-8 h-8 transition-all duration-300
              ${isLockedState ? 'text-white/30 blur-[2px]' : ''}
              ${isUnlockableState ? (isPremiumVariant ? 'text-[#FFD700]' : 'text-[#3B82F6]') : ''}
              ${isClaimedState ? (isPremiumVariant ? 'text-[#FFD700]' : 'text-[#3B82F6]') : ''}
            `}
          />

          {/* Lock overlay for locked state */}
          {isLockedState && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-[#1E293B] flex items-center justify-center border border-white/10">
                <Lock className="w-4 h-4 text-white/50" />
              </div>
            </div>
          )}

          {/* Checkmark for claimed state */}
          {isClaimedState && (
            <div
              className={`
                absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center
                ${isPremiumVariant ? 'bg-[#FFD700]' : 'bg-[#3B82F6]'}
              `}
            >
              <Check
                className={`
                  w-3 h-3
                  ${isPremiumVariant ? 'text-black' : 'text-white'}
                `}
              />
            </div>
          )}
        </div>
      </div>

      {/* Reward label */}
      <div className="absolute bottom-3 left-2 right-2 text-center">
        <p
          className={`
            text-[10px] font-medium leading-tight line-clamp-2
            ${isLockedState ? 'text-white/60' : ''}
            ${isUnlockableState ? 'text-white/90' : ''}
            ${isClaimedState ? 'text-white' : ''}
          `}
        >
          {getRewardLabel() === "Ready to Claim" ? (
            <>
              Ready to<br />Claim
            </>
          ) : getRewardLabel() === "Basic Reward" ? (
            <>
              Basic<br />Reward
            </>
          ) : (
            getRewardLabel()
          )}
        </p>
      </div>

      {/* Subtle overlay pattern for premium */}
      {isPremiumVariant && !isLockedState && (
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(255,215,0,0.1) 10px,
              rgba(255,215,0,0.1) 11px
            )`,
          }}
        />
      )}

      {/* Active/focus ring */}
      <div
        className={`
          absolute inset-0 rounded-lg ring-2 ring-inset opacity-0 transition-opacity duration-200
          focus-within:opacity-100
          ${isPremiumVariant ? 'ring-[#FFD700]/50' : 'ring-[#3B82F6]/50'}
        `}
      />
    </motion.div>
  );
};

export default BattlePassCard;
