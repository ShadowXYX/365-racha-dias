import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StorageManager } from '../utils/storageManager';
import { DateManager } from '../utils/dateManager';

function StatisticsChart() {
  const [isOpen, setIsOpen] = useState(false);
  const stats = StorageManager.getStats();

  // Generar datos para el gráfico de racha
  const generateStreakData = () => {
    const completedDays = stats.completedDays.sort();
    const data = [];
    let currentStreak = 0;

    // Últimos 30 días
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateString = DateManager.formatDate(date);
      
      if (completedDays.includes(dateString)) {
        currentStreak++;
      } else {
        currentStreak = 0;
      }

      data.push({
        date: `${date.getDate()}/${date.getMonth() + 1}`,
        streak: currentStreak,
        completed: completedDays.includes(dateString) ? 1 : 0
      });
    }

    return data;
  };

  const streakData = generateStreakData();

  // Calcular estadísticas adicionales
  const getDaysThisWeek = () => {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());
    
    let count = 0;
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      const dateString = DateManager.formatDate(date);
      if (stats.completedDays.includes(dateString)) count++;
    }
    return count;
  };

  const getDaysThisMonth = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    
    return stats.completedDays.filter(dateString => {
      const date = new Date(dateString);
      return date.getFullYear() === year && date.getMonth() === month;
    }).length;
  };

  return (
    <>
      {/* Stats Chart Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 px-6 py-4 bg-dark-800 border border-dark-700 rounded-xl hover:border-accent-primary transition-colors"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📊</span>
            <div className="text-left">
              <h3 className="font-display font-bold text-white">
                Estadísticas Avanzadas
              </h3>
              <p className="text-sm text-gray-400">
                Visualiza tu progreso en el tiempo
              </p>
            </div>
          </div>
          <span className="text-accent-primary">→</span>
        </div>
      </motion.button>

      {/* Stats Modal */}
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
              className="bg-dark-800 border border-dark-700 rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-accent-primary">
                    Estadísticas Detalladas
                  </h2>
                  <p className="text-gray-400 text-sm">
                    Análisis de tu progreso
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-dark-700/50 rounded-lg p-4">
                  <div className="text-2xl font-display font-bold text-accent-primary">
                    {getDaysThisWeek()}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Esta Semana</div>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-4">
                  <div className="text-2xl font-display font-bold text-accent-secondary">
                    {getDaysThisMonth()}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Este Mes</div>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-4">
                  <div className="text-2xl font-display font-bold text-success">
                    {stats.completionRate}%
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Tasa Éxito</div>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-4">
                  <div className="text-2xl font-display font-bold text-accent-tertiary">
                    {stats.daysSinceStart}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Días Totales</div>
                </div>
              </div>

              {/* Streak Chart */}
              <div className="mb-6">
                <h3 className="font-display font-bold text-white mb-4">
                  Evolución de Racha (Últimos 30 Días)
                </h3>
                <div className="bg-dark-900/50 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={streakData}>
                      <defs>
                        <linearGradient id="colorStreak" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ffd60a" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#ffd60a" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis 
                        dataKey="date" 
                        stroke="#9ca3af"
                        style={{ fontSize: '12px' }}
                      />
                      <YAxis 
                        stroke="#9ca3af"
                        style={{ fontSize: '12px' }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1c1c26',
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#fff'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="streak" 
                        stroke="#ffd60a" 
                        fillOpacity={1} 
                        fill="url(#colorStreak)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Activity Chart */}
              <div>
                <h3 className="font-display font-bold text-white mb-4">
                  Actividad Diaria
                </h3>
                <div className="bg-dark-900/50 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height={150}>
                    <LineChart data={streakData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis 
                        dataKey="date" 
                        stroke="#9ca3af"
                        style={{ fontSize: '12px' }}
                      />
                      <YAxis 
                        stroke="#9ca3af"
                        style={{ fontSize: '12px' }}
                        domain={[0, 1]}
                        ticks={[0, 1]}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1c1c26',
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#fff'
                        }}
                        formatter={(value) => [value === 1 ? 'Completado' : 'No completado', 'Estado']}
                      />
                      <Line 
                        type="stepAfter" 
                        dataKey="completed" 
                        stroke="#10b981" 
                        strokeWidth={2}
                        dot={{ fill: '#10b981', r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Additional Insights */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-dark-700/30 rounded-lg p-4 border border-dark-600">
                  <h4 className="font-display font-bold text-white mb-2 flex items-center gap-2">
                    🔥 Mejor Racha
                  </h4>
                  <p className="text-3xl font-bold text-accent-primary">
                    {stats.maxStreak} días
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    Tu récord personal
                  </p>
                </div>
                <div className="bg-dark-700/30 rounded-lg p-4 border border-dark-600">
                  <h4 className="font-display font-bold text-white mb-2 flex items-center gap-2">
                    📈 Promedio Semanal
                  </h4>
                  <p className="text-3xl font-bold text-accent-secondary">
                    {(stats.totalCompleted / Math.max(stats.daysSinceStart / 7, 1)).toFixed(1)}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    Retos por semana
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default StatisticsChart;
