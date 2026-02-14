import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StorageManager } from '../utils/storageManager';
import { PointsManager } from '../utils/pointsManager';
import { LevelsManager } from '../utils/levelsManager';
import { AchievementsManager } from '../utils/achievementsManager';
import { DateManager } from '../utils/dateManager';

function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const stats = StorageManager.getStats();
  const level = LevelsManager.getCurrentLevel();
  const levelProgress = LevelsManager.getLevelProgress();
  const totalXP = LevelsManager.getTotalXP();
  const xpForNext = LevelsManager.getXPForNextLevel();
  const points = PointsManager.getTotalPoints();
  const rank = PointsManager.getRank(points);
  const achievementProgress = AchievementsManager.getProgress();

  // Calcular heatmap de actividad por hora
  const getHourlyActivity = () => {
    const history = PointsManager.getHistory();
    const hourlyData = Array(24).fill(0);

    history.forEach(entry => {
      const hour = new Date(entry.timestamp).getHours();
      hourlyData[hour]++;
    });

    const max = Math.max(...hourlyData, 1);
    return hourlyData.map((count, hour) => ({
      hour,
      count,
      intensity: count / max
    }));
  };

  const hourlyActivity = getHourlyActivity();
  const bestHour = hourlyActivity.reduce((best, curr) => 
    curr.count > best.count ? curr : best
  , { hour: 9, count: 0 });

  // Predicción de próximo récord
  const predictNextRecord = () => {
    if (stats.totalCompleted < 7) return null;
    
    const recentDays = Math.min(stats.daysSinceStart, 30);
    const avgPerDay = stats.totalCompleted / recentDays;
    
    if (stats.currentStreak >= stats.maxStreak) {
      const daysToNewRecord = Math.ceil(1 / avgPerDay);
      return `En ${daysToNewRecord} días aproximadamente`;
    }
    
    const daysNeeded = Math.ceil((stats.maxStreak - stats.currentStreak + 1) / avgPerDay);
    return `En ${daysNeeded} días si mantienes el ritmo`;
  };

  const exportData = () => {
    const data = {
      stats: StorageManager.exportData(),
      level: level,
      xp: totalXP,
      points: points,
      achievements: AchievementsManager.getUnlocked(),
      exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `365-challenge-backup-${Date.now()}.json`;
    a.click();
  };

  return (
    <>
      {/* Dashboard Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 px-6 py-4 bg-gradient-to-r from-accent-primary to-accent-secondary text-dark-900 rounded-xl font-display font-bold hover:shadow-lg transition-all"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📊</span>
            <span>Dashboard Completo</span>
          </div>
          <span>→</span>
        </div>
      </motion.button>

      {/* Dashboard Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border border-dark-700 rounded-2xl p-6 max-w-6xl w-full my-8 max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-display font-bold text-accent-primary">
                    Dashboard Completo
                  </h2>
                  <p className="text-gray-400 text-sm">
                    Análisis profundo de tu progreso
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gradient-to-br from-accent-primary/20 to-accent-primary/5 rounded-xl p-4 border border-accent-primary/30">
                  <div className="text-3xl mb-2">⚡</div>
                  <div className="text-3xl font-display font-bold text-accent-primary">
                    {level}
                  </div>
                  <div className="text-xs text-gray-400">Nivel</div>
                  <div className="mt-2 bg-dark-900/50 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-accent-primary transition-all"
                      style={{ width: `${levelProgress}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {totalXP} / {xpForNext} XP
                  </div>
                </div>

                <div className="bg-gradient-to-br from-success/20 to-success/5 rounded-xl p-4 border border-success/30">
                  <div className="text-3xl mb-2">💯</div>
                  <div className="text-3xl font-display font-bold text-success">
                    {points}
                  </div>
                  <div className="text-xs text-gray-400">Puntos</div>
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-lg">{rank.icon}</span>
                    <span className="text-xs font-bold" style={{ color: rank.color }}>
                      {rank.name}
                    </span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-accent-tertiary/20 to-accent-tertiary/5 rounded-xl p-4 border border-accent-tertiary/30">
                  <div className="text-3xl mb-2">🔥</div>
                  <div className="text-3xl font-display font-bold text-accent-tertiary">
                    {stats.currentStreak}
                  </div>
                  <div className="text-xs text-gray-400">Racha Actual</div>
                  <div className="text-xs text-gray-500 mt-2">
                    Récord: {stats.maxStreak} días
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 rounded-xl p-4 border border-purple-500/30">
                  <div className="text-3xl mb-2">🏆</div>
                  <div className="text-3xl font-display font-bold text-purple-400">
                    {achievementProgress.unlocked}
                  </div>
                  <div className="text-xs text-gray-400">Logros</div>
                  <div className="text-xs text-gray-500 mt-2">
                    {achievementProgress.percentage}% completado
                  </div>
                </div>
              </div>

              {/* Heatmap de Actividad */}
              <div className="mb-6 bg-dark-900/50 rounded-xl p-6">
                <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
                  <span>🕐</span>
                  <span>Heatmap de Actividad</span>
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Tu mejor hora: {bestHour.hour}:00 - {bestHour.hour + 1}:00 ({bestHour.count} retos)
                </p>
                <div className="flex items-end gap-1 h-32">
                  {hourlyActivity.map((data, index) => (
                    <div
                      key={index}
                      className="flex-1 flex flex-col justify-end"
                      title={`${data.hour}:00 - ${data.count} retos`}
                    >
                      <div
                        className="w-full rounded-t transition-all hover:opacity-80 cursor-pointer"
                        style={{
                          height: `${data.intensity * 100}%`,
                          backgroundColor: `rgba(255, 214, 10, ${Math.max(data.intensity, 0.2)})`
                        }}
                      />
                      {index % 3 === 0 && (
                        <div className="text-xs text-gray-600 text-center mt-1">
                          {data.hour}h
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Análisis y Predicciones */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-dark-700/50 rounded-xl p-4 border border-dark-600">
                  <h4 className="font-display font-bold text-white mb-3">📈 Análisis</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Tasa de éxito:</span>
                      <span className="text-white font-bold">{stats.completionRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Días activo:</span>
                      <span className="text-white font-bold">{stats.daysSinceStart}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Promedio semanal:</span>
                      <span className="text-white font-bold">
                        {(stats.totalCompleted / Math.max(stats.daysSinceStart / 7, 1)).toFixed(1)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">XP por reto:</span>
                      <span className="text-white font-bold">
                        {stats.totalCompleted > 0 ? Math.round(totalXP / stats.totalCompleted) : 0}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-dark-700/50 rounded-xl p-4 border border-dark-600">
                  <h4 className="font-display font-bold text-white mb-3">🔮 Predicciones</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-gray-400 mb-1">Próximo récord:</p>
                      <p className="text-white font-bold">
                        {predictNextRecord() || 'Sigue completando retos'}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 mb-1">Días para nivel {level + 1}:</p>
                      <p className="text-white font-bold">
                        ~{Math.ceil((xpForNext - totalXP) / 75)} retos
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 mb-1">Llegarás a 365 días:</p>
                      <p className="text-white font-bold">
                        {stats.currentStreak > 0 
                          ? new Date(Date.now() + (365 - stats.currentStreak) * 24 * 60 * 60 * 1000).toLocaleDateString('es-ES')
                          : 'Comienza tu racha'
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Acciones */}
              <div className="flex gap-3">
                <button
                  onClick={exportData}
                  className="flex-1 px-4 py-3 bg-accent-primary text-dark-900 rounded-lg font-bold hover:bg-accent-secondary transition-colors"
                >
                  📥 Exportar Datos
                </button>
                <button
                  onClick={() => {
                    if (confirm('¿Seguro que quieres resetear todas las estadísticas?')) {
                      StorageManager.reset();
                      PointsManager.reset();
                      LevelsManager.reset();
                      AchievementsManager.reset();
                      window.location.reload();
                    }
                  }}
                  className="px-4 py-3 bg-failure text-white rounded-lg font-bold hover:bg-failure/80 transition-colors"
                >
                  🔄 Reset
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Dashboard;
