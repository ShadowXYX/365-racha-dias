import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ACHIEVEMENTS, AchievementsManager } from '../utils/achievementsManager';

function AchievementsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const unlockedAchievements = AchievementsManager.getUnlocked();
  const progress = AchievementsManager.getProgress();

  const isUnlocked = (achievementId) => {
    return unlockedAchievements.some(a => a.id === achievementId);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-4 right-4 bg-gradient-to-r from-accent-primary to-accent-secondary text-dark-900 w-14 h-14 rounded-full shadow-lg flex items-center justify-center font-display font-bold z-40"
      >
        🏆
        {unlockedAchievements.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-accent-tertiary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {unlockedAchievements.length}
          </span>
        )}
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border border-dark-700 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-accent-primary">
                    Logros
                  </h2>
                  <p className="text-gray-400 text-sm">
                    {progress.unlocked} de {progress.total} desbloqueados ({progress.percentage}%)
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Progress bar */}
              <div className="mb-6 bg-dark-700 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress.percentage}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-accent-primary to-accent-tertiary"
                />
              </div>

              {/* Achievements Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ACHIEVEMENTS.map((achievement, index) => {
                  const unlocked = isUnlocked(achievement.id);
                  const rarityColor = AchievementsManager.getRarityColor(achievement.rarity);

                  return (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`p-4 rounded-xl border-2 ${
                        unlocked 
                          ? 'bg-dark-700/50' 
                          : 'bg-dark-900/50 opacity-50'
                      }`}
                      style={{ borderColor: unlocked ? rarityColor : '#374151' }}
                    >
                      <div className="flex items-start gap-3">
                        {/* Icon */}
                        <div className={`text-4xl ${!unlocked && 'grayscale opacity-30'}`}>
                          {unlocked ? achievement.icon : '🔒'}
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={`font-display font-bold ${
                              unlocked ? 'text-white' : 'text-gray-600'
                            }`}>
                              {unlocked ? achievement.name : '???'}
                            </h3>
                          </div>
                          <p className="text-sm text-gray-400 mb-2">
                            {unlocked ? achievement.description : 'Logro bloqueado'}
                          </p>
                          
                          {/* Rarity badge */}
                          <span
                            className="text-xs px-2 py-1 rounded uppercase font-bold inline-block"
                            style={{ 
                              backgroundColor: rarityColor + '20',
                              color: unlocked ? rarityColor : '#6b7280'
                            }}
                          >
                            {achievement.rarity}
                          </span>

                          {/* Unlock date */}
                          {unlocked && (
                            <p className="text-xs text-gray-500 mt-2">
                              Desbloqueado: {new Date(
                                unlockedAchievements.find(a => a.id === achievement.id).unlockedAt
                              ).toLocaleDateString('es-ES')}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default AchievementsPanel;
