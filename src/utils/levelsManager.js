/**
 * LevelsManager - Sistema de niveles y experiencia
 * =================================================
 */

export class LevelsManager {
  static STORAGE_KEY = 'dailyChallenge_level';
  static XP_KEY = 'dailyChallenge_xp';
  
  // XP requerida para cada nivel (crece exponencialmente)
  static XP_PER_LEVEL = [
    0, 100, 250, 450, 700, 1000, 1350, 1750, 2200, 2700, // 1-10
    3250, 3850, 4500, 5200, 5950, 6750, 7600, 8500, 9450, 10450, // 11-20
    11500, 12600, 13750, 14950, 16200, 17500, 18850, 20250, 21700, 23200, // 21-30
    24750, 26350, 28000, 29700, 31450, 33250, 35100, 37000, 38950, 40950, // 31-40
    43000, 45100, 47250, 49450, 51700, 54000, 56350, 58750, 61200, 63700 // 41-50
  ];

  /**
   * Obtiene XP total del usuario
   */
  static getTotalXP() {
    return parseInt(localStorage.getItem(this.XP_KEY)) || 0;
  }

  /**
   * Obtiene nivel actual basado en XP
   */
  static getCurrentLevel() {
    const xp = this.getTotalXP();
    let level = 1;
    
    for (let i = 0; i < this.XP_PER_LEVEL.length; i++) {
      if (xp >= this.XP_PER_LEVEL[i]) {
        level = i + 1;
      } else {
        break;
      }
    }
    
    return Math.min(level, 50); // Máximo nivel 50
  }

  /**
   * Obtiene XP necesaria para el próximo nivel
   */
  static getXPForNextLevel() {
    const currentLevel = this.getCurrentLevel();
    if (currentLevel >= 50) return 0;
    
    return this.XP_PER_LEVEL[currentLevel];
  }

  /**
   * Obtiene progreso hacia el próximo nivel (%)
   */
  static getLevelProgress() {
    const currentLevel = this.getCurrentLevel();
    if (currentLevel >= 50) return 100;
    
    const currentLevelXP = this.XP_PER_LEVEL[currentLevel - 1];
    const nextLevelXP = this.XP_PER_LEVEL[currentLevel];
    const totalXP = this.getTotalXP();
    
    const xpInCurrentLevel = totalXP - currentLevelXP;
    const xpNeededForLevel = nextLevelXP - currentLevelXP;
    
    return Math.round((xpInCurrentLevel / xpNeededForLevel) * 100);
  }

  /**
   * Agrega XP y retorna si subió de nivel
   */
  static addXP(amount) {
    const oldLevel = this.getCurrentLevel();
    const oldXP = this.getTotalXP();
    const newXP = oldXP + amount;
    
    localStorage.setItem(this.XP_KEY, newXP.toString());
    
    const newLevel = this.getCurrentLevel();
    const leveledUp = newLevel > oldLevel;
    
    return {
      leveledUp,
      oldLevel,
      newLevel,
      xpGained: amount,
      totalXP: newXP
    };
  }

  /**
   * Calcula XP ganada por completar un reto
   */
  static calculateXP(challenge, points, streak) {
    let xp = 50; // Base XP
    
    // Bonus por dificultad
    const difficultyBonus = {
      easy: 0,
      medium: 25,
      hard: 50
    };
    xp += difficultyBonus[challenge.difficulty] || 0;
    
    // Bonus por puntos (1 XP cada 10 puntos)
    xp += Math.floor(points / 10);
    
    // Bonus por racha (1% más XP por cada día de racha)
    const streakBonus = Math.floor(xp * (streak / 100));
    xp += streakBonus;
    
    return xp;
  }

  /**
   * Obtiene título basado en nivel
   */
  static getLevelTitle(level = null) {
    const currentLevel = level || this.getCurrentLevel();
    
    if (currentLevel >= 50) return { title: 'Gran Maestro', icon: '👑', color: '#f59e0b' };
    if (currentLevel >= 45) return { title: 'Leyenda Viviente', icon: '⭐', color: '#a855f7' };
    if (currentLevel >= 40) return { title: 'Sabio Anciano', icon: '🧙', color: '#8b5cf6' };
    if (currentLevel >= 35) return { title: 'Maestro Supremo', icon: '🎖️', color: '#3b82f6' };
    if (currentLevel >= 30) return { title: 'Virtuoso', icon: '🏆', color: '#10b981' };
    if (currentLevel >= 25) return { title: 'Experto Avanzado', icon: '💎', color: '#14b8a6' };
    if (currentLevel >= 20) return { title: 'Profesional', icon: '⚡', color: '#06b6d4' };
    if (currentLevel >= 15) return { title: 'Veterano', icon: '🌟', color: '#6366f1' };
    if (currentLevel >= 10) return { title: 'Competente', icon: '🔥', color: '#8b5cf6' };
    if (currentLevel >= 5) return { title: 'Aprendiz', icon: '📚', color: '#a855f7' };
    return { title: 'Novato', icon: '🌱', color: '#9ca3af' };
  }

  /**
   * Reset niveles (para testing)
   */
  static reset() {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.XP_KEY);
  }
}
