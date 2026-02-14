/**
 * AchievementsManager - Sistema de logros y badges
 * ==================================================
 */

export const ACHIEVEMENTS = [
  {
    id: 'first_blood',
    name: 'Primera Sangre',
    description: 'Completa tu primer reto',
    icon: '🎯',
    condition: (stats) => stats.totalCompleted >= 1,
    rarity: 'common'
  },
  {
    id: 'week_warrior',
    name: 'Guerrero Semanal',
    description: 'Mantén una racha de 7 días',
    icon: '📅',
    condition: (stats) => stats.currentStreak >= 7,
    rarity: 'uncommon'
  },
  {
    id: 'monthly_master',
    name: 'Maestro Mensual',
    description: 'Mantén una racha de 30 días',
    icon: '🌙',
    condition: (stats) => stats.currentStreak >= 30,
    rarity: 'rare'
  },
  {
    id: 'centurion',
    name: 'Centurión',
    description: 'Completa 100 retos',
    icon: '💯',
    condition: (stats) => stats.totalCompleted >= 100,
    rarity: 'rare'
  },
  {
    id: 'hundred_streak',
    name: 'Racha del Siglo',
    description: 'Mantén una racha de 100 días',
    icon: '🔥',
    condition: (stats) => stats.currentStreak >= 100,
    rarity: 'epic'
  },
  {
    id: 'perfectionist',
    name: 'Perfeccionista',
    description: 'Mantén una tasa de éxito del 100%',
    icon: '⭐',
    condition: (stats) => stats.completionRate === 100 && stats.totalCompleted >= 10,
    rarity: 'epic'
  },
  {
    id: 'year_legend',
    name: 'Leyenda del Año',
    description: 'Completa la racha de 365 días',
    icon: '👑',
    condition: (stats) => stats.currentStreak >= 365,
    rarity: 'legendary'
  },
  {
    id: 'speed_demon',
    name: 'Demonio Veloz',
    description: 'Completa 10 retos en un día',
    icon: '⚡',
    condition: (stats) => false, // Se activará con sistema de puntos
    rarity: 'rare'
  },
  {
    id: 'night_owl',
    name: 'Búho Nocturno',
    description: 'Completa un reto después de medianoche',
    icon: '🦉',
    condition: (stats) => false, // Se activará con tracking de tiempo
    rarity: 'uncommon'
  },
  {
    id: 'comeback_king',
    name: 'Rey del Retorno',
    description: 'Recupera una racha después de romperla',
    icon: '♻️',
    condition: (stats) => stats.maxStreak > 0 && stats.currentStreak >= stats.maxStreak,
    rarity: 'rare'
  }
];

export class AchievementsManager {
  static STORAGE_KEY = 'dailyChallenge_achievements';

  /**
   * Obtiene los logros desbloqueados
   */
  static getUnlocked() {
    const unlocked = localStorage.getItem(this.STORAGE_KEY);
    return unlocked ? JSON.parse(unlocked) : [];
  }

  /**
   * Verifica y desbloquea nuevos logros
   * @param {object} stats - Estadísticas actuales del usuario
   * @returns {array} Nuevos logros desbloqueados
   */
  static checkAndUnlock(stats) {
    const unlocked = this.getUnlocked();
    const newAchievements = [];

    ACHIEVEMENTS.forEach(achievement => {
      // Si ya está desbloqueado, ignorar
      if (unlocked.find(a => a.id === achievement.id)) {
        return;
      }

      // Verificar si cumple la condición
      if (achievement.condition(stats)) {
        const unlockedAchievement = {
          ...achievement,
          unlockedAt: new Date().toISOString()
        };
        unlocked.push(unlockedAchievement);
        newAchievements.push(unlockedAchievement);
      }
    });

    // Guardar logros actualizados
    if (newAchievements.length > 0) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(unlocked));
    }

    return newAchievements;
  }

  /**
   * Obtiene el progreso de logros
   */
  static getProgress() {
    const unlocked = this.getUnlocked();
    return {
      total: ACHIEVEMENTS.length,
      unlocked: unlocked.length,
      percentage: Math.round((unlocked.length / ACHIEVEMENTS.length) * 100)
    };
  }

  /**
   * Resetea todos los logros (para testing)
   */
  static reset() {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  /**
   * Obtiene color según rareza
   */
  static getRarityColor(rarity) {
    const colors = {
      common: '#9ca3af',
      uncommon: '#10b981',
      rare: '#3b82f6',
      epic: '#a855f7',
      legendary: '#f59e0b'
    };
    return colors[rarity] || colors.common;
  }
}
