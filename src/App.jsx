import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { DateManager } from './utils/dateManager';
import { StorageManager } from './utils/storageManager';
import { AchievementsManager } from './utils/achievementsManager';
import { ThemeManager } from './utils/themeManager';
import { PointsManager } from './utils/pointsManager';
import { getTodayChallenge } from './data/challenges';
import ChallengeCard from './components/ChallengeCard';
import SuccessModal from './components/SuccessModal';
import StatsPanel from './components/StatsPanel';
import Header from './components/Header';
import AchievementNotification from './components/AchievementNotification';
import AchievementsPanel from './components/AchievementsPanel';
import ThemeSelector from './components/ThemeSelector';
import Calendar from './components/Calendar';
import StatisticsChart from './components/StatisticsChart';
import ShareButton from './components/ShareButton';
import './App.css';

function App() {
  const [stats, setStats] = useState(null);
  const [challenge, setChallenge] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [streakStatus, setStreakStatus] = useState(null);
  const [newAchievements, setNewAchievements] = useState([]);
  const [currentAchievementIndex, setCurrentAchievementIndex] = useState(0);

  // Inicializar tema
  useEffect(() => {
    ThemeManager.init();
  }, []);

  // Inicializar app
  useEffect(() => {
    // Actualizar racha si se rompió
    StorageManager.updateStreakIfBroken();
    
    // Cargar estado
    const currentStats = StorageManager.getStats();
    setStats(currentStats);
    
    // Cargar reto del día
    const dayNumber = DateManager.getDayNumber();
    const todayChallenge = getTodayChallenge(dayNumber);
    setChallenge(todayChallenge);
    
    // Verificar si ya está completado
    const completed = StorageManager.isTodayComplete();
    setIsCompleted(completed);
    
    // Verificar estado de racha
    const status = DateManager.getStreakStatus(currentStats.lastCompleted);
    setStreakStatus(status);
  }, []);

  // Manejar respuesta correcta
  const handleSuccess = (challengeData) => {
    const success = StorageManager.markTodayComplete();
    
    if (success) {
      setIsCompleted(true);
      setShowSuccess(true);
      
      // Actualizar stats
      const newStats = StorageManager.getStats();
      setStats(newStats);
      
      // 💯 Calcular y agregar puntos
      const points = PointsManager.calculatePoints(
        challenge,
        challengeData.attempts,
        challengeData.usedHint,
        challengeData.timeSpent
      );
      PointsManager.addPoints(points, {
        challengeId: challenge.id,
        date: DateManager.getTodayUTC(),
        attempts: challengeData.attempts,
        usedHint: challengeData.usedHint,
        timeSpent: challengeData.timeSpent
      });
      
      // 🎊 CONFETTI CELEBRATION!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ffd60a', '#ffc300', '#ff6b35']
      });
      
      // Segundo confetti después de 300ms
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#ffd60a', '#ffc300', '#ff6b35']
        });
      }, 300);
      
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#ffd60a', '#ffc300', '#ff6b35']
        });
      }, 600);
      
      // 🏆 Verificar nuevos logros
      const unlockedAchievements = AchievementsManager.checkAndUnlock(newStats);
      if (unlockedAchievements.length > 0) {
        setNewAchievements(unlockedAchievements);
        setCurrentAchievementIndex(0);
        
        // Confetti extra por logro
        setTimeout(() => {
          confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.5 },
            colors: ['#a855f7', '#f59e0b', '#10b981']
          });
        }, 1000);
      }
      
      // Cerrar modal después de 3 segundos
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };
  
  // Manejar cierre de notificación de logro
  const handleCloseAchievement = () => {
    if (currentAchievementIndex < newAchievements.length - 1) {
      setCurrentAchievementIndex(currentAchievementIndex + 1);
    } else {
      setNewAchievements([]);
      setCurrentAchievementIndex(0);
    }
  };

  if (!stats || !challenge) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-accent-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 text-white font-body">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-tertiary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header 
          currentStreak={stats.currentStreak} 
          maxStreak={stats.maxStreak}
        />

        <main className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Date & Status */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <p className="text-accent-primary font-display text-sm tracking-wider uppercase mb-2">
              {DateManager.getDayOfWeek()}
            </p>
            <h2 className="text-2xl md:text-3xl font-light text-gray-300">
              {DateManager.getReadableDate()}
            </h2>
            
            {/* Streak Status Indicator */}
            {streakStatus && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-700/50 border border-dark-600"
              >
                {streakStatus.status === 'completed' && (
                  <>
                    <span className="text-success">✓</span>
                    <span className="text-sm text-gray-400">Completado hoy</span>
                  </>
                )}
                {streakStatus.status === 'active' && (
                  <>
                    <span className="text-accent-primary animate-pulse">🔥</span>
                    <span className="text-sm text-gray-400">¡Mantén tu racha!</span>
                  </>
                )}
                {streakStatus.status === 'broken' && stats.currentStreak === 0 && (
                  <>
                    <span className="text-gray-500">○</span>
                    <span className="text-sm text-gray-400">Comienza tu racha</span>
                  </>
                )}
              </motion.div>
            )}
          </motion.div>

          {/* Main Challenge Card */}
          <ChallengeCard
            challenge={challenge}
            isCompleted={isCompleted}
            onSuccess={handleSuccess}
          />

          {/* Stats Panel */}
          <StatsPanel stats={stats} />

          {/* Calendar */}
          <Calendar completedDays={stats.completedDays} />

          {/* Statistics Chart */}
          <StatisticsChart />
        </main>

        {/* Footer */}
        <footer className="text-center py-8 text-gray-500 text-sm">
          <p>365 Challenge • Un enigma cada día</p>
          <p className="mt-2 text-xs">
            Día #{DateManager.getDayNumber()} desde el inicio
          </p>
          <p className="mt-1 text-xs text-accent-primary">
            💯 Puntos: {PointsManager.getTotalPoints()} • {PointsManager.getRank(PointsManager.getTotalPoints()).icon} {PointsManager.getRank(PointsManager.getTotalPoints()).name}
          </p>
        </footer>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <SuccessModal 
            streak={stats.currentStreak}
            onClose={() => setShowSuccess(false)}
          />
        )}
      </AnimatePresence>

      {/* Achievement Notifications */}
      <AnimatePresence>
        {newAchievements.length > 0 && (
          <AchievementNotification
            achievement={newAchievements[currentAchievementIndex]}
            onClose={handleCloseAchievement}
          />
        )}
      </AnimatePresence>

      {/* Achievements Panel */}
      <AchievementsPanel />

      {/* Theme Selector */}
      <ThemeSelector />

      {/* Share Button */}
      <ShareButton stats={stats} />
    </div>
  );
}

export default App;
