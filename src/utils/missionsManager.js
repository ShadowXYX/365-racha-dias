/**
 * MissionsManager - Sistema de misiones diarias
 * ==============================================
 */

import { DateManager } from './dateManager';

export const MISSION_TYPES = {
  COMPLETE_CHALLENGE: 'complete_challenge',
  PERFECT_ANSWER: 'perfect_answer',
  SPEED_RUN: 'speed_run',
  NO_HINTS: 'no_hints',
  STREAK_MAINTAIN: 'streak_maintain',
  POINTS_EARN: 'points_earn'
};

export class MissionsManager {
  static STORAGE_KEY = 'dailyChallenge_missions';
  static LAST_DATE_KEY = 'dailyChallenge_missionsDate';

  /**
   * Genera misiones del día
   */
  static generateDailyMissions() {
    const missions = [
      {
        id: 1,
        type: MISSION_TYPES.COMPLETE_CHALLENGE,
        name: 'Reto Completado',
        description: 'Completa el reto del día',
        requirement: 1,
        current: 0,
        reward: { xp: 100, points: 50 },
        icon: '✓'
      },
      {
        id: 2,
        type: MISSION_TYPES.PERFECT_ANSWER,
        name: 'Perfección',
        description: 'Completa el reto en el primer intento',
        requirement: 1,
        current: 0,
        reward: { xp: 150, points: 100 },
        icon: '⭐'
      },
      {
        id: 3,
        type: MISSION_TYPES.SPEED_RUN,
        name: 'Velocista',
        description: 'Completa el reto en menos de 30 segundos',
        requirement: 1,
        current: 0,
        reward: { xp: 200, points: 150 },
        icon: '⚡'
      }
    ];

    return missions;
  }

  /**
   * Obtiene misiones actuales (genera nuevas si es un nuevo día)
   */
  static getTodayMissions() {
    const today = DateManager.getTodayUTC();
    const lastDate = localStorage.getItem(this.LAST_DATE_KEY);

    // Si es un nuevo día, generar nuevas misiones
    if (lastDate !== today) {
      const newMissions = this.generateDailyMissions();
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(newMissions));
      localStorage.setItem(this.LAST_DATE_KEY, today);
      return newMissions;
    }

    // Cargar misiones del día
    const missions = localStorage.getItem(this.STORAGE_KEY);
    return missions ? JSON.parse(missions) : this.generateDailyMissions();
  }

  /**
   * Actualiza progreso de una misión
   */
  static updateMission(missionId, increment = 1) {
    const missions = this.getTodayMissions();
    const mission = missions.find(m => m.id === missionId);

    if (mission && mission.current < mission.requirement) {
      mission.current = Math.min(mission.current + increment, mission.requirement);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(missions));

      // Retornar si se completó
      return mission.current === mission.requirement;
    }

    return false;
  }

  /**
   * Verifica condiciones de misiones después de completar un reto
   */
  static checkMissions(challengeData) {
    const completedMissions = [];
    const missions = this.getTodayMissions();

    missions.forEach(mission => {
      if (mission.current >= mission.requirement) return; // Ya completada

      let shouldUpdate = false;

      switch (mission.type) {
        case MISSION_TYPES.COMPLETE_CHALLENGE:
          shouldUpdate = true;
          break;
        
        case MISSION_TYPES.PERFECT_ANSWER:
          shouldUpdate = challengeData.attempts === 1;
          break;
        
        case MISSION_TYPES.SPEED_RUN:
          shouldUpdate = challengeData.timeSpent < 30;
          break;
        
        case MISSION_TYPES.NO_HINTS:
          shouldUpdate = !challengeData.usedHint;
          break;
      }

      if (shouldUpdate) {
        const completed = this.updateMission(mission.id);
        if (completed) {
          completedMissions.push(mission);
        }
      }
    });

    return completedMissions;
  }

  /**
   * Obtiene progreso total de misiones
   */
  static getProgress() {
    const missions = this.getTodayMissions();
    const completed = missions.filter(m => m.current >= m.requirement).length;
    return {
      total: missions.length,
      completed,
      percentage: Math.round((completed / missions.length) * 100)
    };
  }

  /**
   * Reset (para testing)
   */
  static reset() {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.LAST_DATE_KEY);
  }
}
