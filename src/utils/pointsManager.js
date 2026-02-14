/**
 * PointsManager - Sistema de puntos y scoring
 * ============================================
 */

export class PointsManager {
  static STORAGE_KEY = 'dailyChallenge_points';
  static HISTORY_KEY = 'dailyChallenge_pointsHistory';

  /**
   * Calcula puntos por completar un reto
   */
  static calculatePoints(challenge, attempts, usedHint, timeSpent) {
    let points = 100;

    // Bonus por dificultad
    const difficultyBonus = {
      easy: 0,
      medium: 50,
      hard: 100
    };
    points += difficultyBonus[challenge.difficulty] || 0;

    // Penalización por intentos (máximo 3 intentos penalizados)
    const attemptPenalty = Math.min(attempts - 1, 3) * 10;
    points -= attemptPenalty;

    // Penalización por usar pista
    if (usedHint) {
      points -= 20;
    }

    // Bonus por velocidad (si se resuelve en menos de 60 segundos)
    if (timeSpent && timeSpent < 60) {
      points += 50;
    } else if (timeSpent && timeSpent < 120) {
      points += 25;
    }

    // Mínimo 10 puntos
    return Math.max(points, 10);
  }

  /**
   * Obtiene puntos totales
   */
  static getTotalPoints() {
    return parseInt(localStorage.getItem(this.STORAGE_KEY)) || 0;
  }

  /**
   * Agrega puntos
   */
  static addPoints(points, details) {
    const currentPoints = this.getTotalPoints();
    const newPoints = currentPoints + points;
    
    localStorage.setItem(this.STORAGE_KEY, newPoints.toString());

    // Guardar en historial
    this.saveToHistory(points, details);

    return newPoints;
  }

  /**
   * Guarda en el historial
   */
  static saveToHistory(points, details) {
    const history = this.getHistory();
    history.push({
      points,
      details,
      timestamp: new Date().toISOString()
    });

    // Mantener solo últimos 100 registros
    const recentHistory = history.slice(-100);
    localStorage.setItem(this.HISTORY_KEY, JSON.stringify(recentHistory));
  }

  /**
   * Obtiene historial de puntos
   */
  static getHistory() {
    const history = localStorage.getItem(this.HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  }

  /**
   * Obtiene ranking basado en puntos
   */
  static getRank(points) {
    if (points >= 10000) return { name: 'Legendario', icon: '👑', color: '#f59e0b' };
    if (points >= 5000) return { name: 'Épico', icon: '💎', color: '#a855f7' };
    if (points >= 2500) return { name: 'Experto', icon: '🌟', color: '#3b82f6' };
    if (points >= 1000) return { name: 'Avanzado', icon: '⚡', color: '#10b981' };
    if (points >= 500) return { name: 'Intermedio', icon: '🔥', color: '#f59e0b' };
    if (points >= 100) return { name: 'Novato', icon: '🌱', color: '#6b7280' };
    return { name: 'Principiante', icon: '🆕', color: '#9ca3af' };
  }

  /**
   * Reset puntos (para testing)
   */
  static reset() {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.HISTORY_KEY);
  }
}
