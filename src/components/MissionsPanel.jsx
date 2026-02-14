import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MissionsManager } from '../utils/missionsManager';
import { SoundManager } from '../utils/soundManager';

function MissionsPanel({ onMissionComplete }) {
  const [missions, setMissions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const loadMissions = () => {
      setMissions(MissionsManager.getTodayMissions());
    };
    loadMissions();
  }, []);

  const progress = MissionsManager.getProgress();

  return (
    <>
      {/* Missions Indicator */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-20 left-4 bg-dark-800 border-2 border-accent-secondary text-white rounded-xl px-4 py-2 shadow-lg z-40 flex items-center gap-2"
        title="Misiones Diarias"
      >
        <span className="text-2xl">🎯</span>
        <div className="text-left">
          <div className="text-xs text-gray-400">Misiones</div>
          <div className="text-sm font-bold text-accent-secondary">
            {progress.completed}/{progress.total}
          </div>
        </div>
      </motion.button>

      {/* Missions Modal */}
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
              initial={{ scale: 0.9, x: -100 }}
              animate={{ scale: 1, x: 0 }}
              exit={{ scale: 0.9, x: -100 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border border-dark-700 rounded-2xl p-6 max-w-lg w-full"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-accent-secondary">
                    Misiones Diarias
                  </h2>
                  <p className="text-gray-400 text-sm">
                    {progress.completed === progress.total 
                      ? '¡Todas completadas! 🎉' 
                      : `${progress.completed}/${progress.total} completadas`}
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Progress Bar */}
              <div className="mb-6 bg-dark-700 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress.percentage}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-accent-secondary to-accent-tertiary"
                />
              </div>

              {/* Missions List */}
              <div className="space-y-3">
                {missions.map((mission, index) => {
                  const isCompleted = mission.current >= mission.requirement;
                  const progressPercent = (mission.current / mission.requirement) * 100;

                  return (
                    <motion.div
                      key={mission.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-4 rounded-xl border-2 ${
                        isCompleted
                          ? 'bg-success/10 border-success/30'
                          : 'bg-dark-700/50 border-dark-600'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Icon */}
                        <div className={`text-3xl ${isCompleted ? '' : 'opacity-50'}`}>
                          {isCompleted ? '✓' : mission.icon}
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <h3 className={`font-display font-bold mb-1 ${
                            isCompleted ? 'text-success' : 'text-white'
                          }`}>
                            {mission.name}
                          </h3>
                          <p className="text-sm text-gray-400 mb-2">
                            {mission.description}
                          </p>

                          {/* Progress */}
                          {!isCompleted && (
                            <div className="mb-2">
                              <div className="bg-dark-900 rounded-full h-2 overflow-hidden">
                                <div
                                  className="h-full bg-accent-secondary transition-all"
                                  style={{ width: `${progressPercent}%` }}
                                />
                              </div>
                              <p className="text-xs text-gray-500 mt-1">
                                {mission.current}/{mission.requirement}
                              </p>
                            </div>
                          )}

                          {/* Rewards */}
                          <div className="flex items-center gap-3 text-xs">
                            <div className="flex items-center gap-1 text-accent-primary">
                              <span>⚡</span>
                              <span>+{mission.reward.xp} XP</span>
                            </div>
                            <div className="flex items-center gap-1 text-success">
                              <span>💯</span>
                              <span>+{mission.reward.points} pts</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* All Complete Message */}
              {progress.completed === progress.total && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 p-4 bg-gradient-to-r from-success/20 to-accent-primary/20 border border-success/30 rounded-xl text-center"
                >
                  <div className="text-4xl mb-2">🎉</div>
                  <h3 className="font-display font-bold text-success mb-1">
                    ¡Todas las Misiones Completadas!
                  </h3>
                  <p className="text-sm text-gray-300">
                    Vuelve mañana para nuevas misiones
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default MissionsPanel;
