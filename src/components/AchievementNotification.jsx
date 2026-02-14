import { motion, AnimatePresence } from 'framer-motion';
import { AchievementsManager } from '../utils/achievementsManager';

function AchievementNotification({ achievement, onClose }) {
  if (!achievement) return null;

  const rarityColor = AchievementsManager.getRarityColor(achievement.rarity);

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      className="fixed top-4 right-4 z-50 max-w-sm"
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="bg-dark-800 border-2 rounded-xl p-4 shadow-2xl"
        style={{ borderColor: rarityColor }}
      >
        <div className="flex items-start gap-4">
          {/* Icon */}
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.5, repeat: 2 }}
            className="text-5xl"
          >
            {achievement.icon}
          </motion.div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display font-bold text-white">
                ¡Logro Desbloqueado!
              </h3>
              <span
                className="text-xs px-2 py-0.5 rounded uppercase font-bold"
                style={{ 
                  backgroundColor: rarityColor + '20',
                  color: rarityColor 
                }}
              >
                {achievement.rarity}
              </span>
            </div>
            <h4 className="font-bold text-lg mb-1" style={{ color: rarityColor }}>
              {achievement.name}
            </h4>
            <p className="text-sm text-gray-400">
              {achievement.description}
            </p>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Progress bar animation */}
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 5, ease: 'linear' }}
          className="h-1 mt-4 rounded-full"
          style={{ backgroundColor: rarityColor }}
          onAnimationComplete={onClose}
        />
      </motion.div>
    </motion.div>
  );
}

export default AchievementNotification;
