import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DateManager } from '../utils/dateManager';

function Calendar({ completedDays }) {
  const [isOpen, setIsOpen] = useState(false);

  // Generar últimos 365 días
  const generateCalendar = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 364; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = DateManager.formatDate(date);
      
      days.push({
        date: dateString,
        completed: completedDays.includes(dateString),
        dayOfWeek: date.getDay(),
        month: date.getMonth()
      });
    }
    
    return days;
  };

  const calendarDays = generateCalendar();

  // Calcular semanas
  const weeks = [];
  let currentWeek = [];
  
  calendarDays.forEach((day, index) => {
    if (day.dayOfWeek === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(day);
  });
  if (currentWeek.length > 0) weeks.push(currentWeek);

  // Calcular racha más larga
  const getLongestStreak = () => {
    let longest = 0;
    let current = 0;
    
    calendarDays.forEach(day => {
      if (day.completed) {
        current++;
        longest = Math.max(longest, current);
      } else {
        current = 0;
      }
    });
    
    return longest;
  };

  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

  return (
    <>
      {/* Calendar Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 px-6 py-4 bg-dark-800 border border-dark-700 rounded-xl hover:border-accent-primary transition-colors"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📅</span>
            <div className="text-left">
              <h3 className="font-display font-bold text-white">
                Calendario de Progreso
              </h3>
              <p className="text-sm text-gray-400">
                {completedDays.length} días completados
              </p>
            </div>
          </div>
          <span className="text-accent-primary">→</span>
        </div>
      </motion.button>

      {/* Calendar Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border border-dark-700 rounded-2xl p-6 max-w-5xl w-full my-8"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-accent-primary">
                    Tu Calendario de Retos
                  </h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Últimos 365 días • {completedDays.length} completados • Racha más larga: {getLongestStreak()} días
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-4 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-dark-700 rounded"></div>
                  <span className="text-gray-400">Sin completar</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-accent-primary/30 rounded"></div>
                  <span className="text-gray-400">Completado</span>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="overflow-x-auto">
                <div className="inline-block min-w-full">
                  {/* Month labels */}
                  <div className="flex gap-1 mb-2 ml-8">
                    {months.map((month, i) => (
                      <div key={i} className="text-xs text-gray-500 w-12">
                        {month}
                      </div>
                    ))}
                  </div>

                  {/* Days grid */}
                  <div className="flex gap-1">
                    {/* Day labels */}
                    <div className="flex flex-col gap-1 mr-2">
                      {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map((day, i) => (
                        <div key={i} className="text-xs text-gray-500 h-3 leading-3">
                          {i % 2 === 0 ? day : ''}
                        </div>
                      ))}
                    </div>

                    {/* Weeks */}
                    <div className="flex gap-1">
                      {weeks.map((week, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col gap-1">
                          {[0, 1, 2, 3, 4, 5, 6].map(dayOfWeek => {
                            const day = week.find(d => d.dayOfWeek === dayOfWeek);
                            
                            if (!day) {
                              return <div key={dayOfWeek} className="w-3 h-3" />;
                            }

                            return (
                              <motion.div
                                key={day.date}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: weekIndex * 0.01 }}
                                whileHover={{ scale: 1.5 }}
                                className={`w-3 h-3 rounded-sm cursor-pointer transition-all ${
                                  day.completed
                                    ? 'bg-accent-primary hover:bg-accent-secondary'
                                    : 'bg-dark-700 hover:bg-dark-600'
                                }`}
                                title={`${day.date}${day.completed ? ' ✓' : ''}`}
                              />
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-dark-700/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-display font-bold text-accent-primary">
                    {completedDays.length}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Total Días</div>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-display font-bold text-accent-secondary">
                    {getLongestStreak()}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Racha Máxima</div>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-display font-bold text-success">
                    {Math.round((completedDays.length / 365) * 100)}%
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Completitud Anual</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Calendar;
