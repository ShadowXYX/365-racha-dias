/**
 * SettingsManager - Gestión centralizada de configuración
 * ========================================================
 */

export class SettingsManager {
  static STORAGE_KEY = 'dailyChallenge_settings';

  static DEFAULT_SETTINGS = {
    // Sonido
    soundEnabled: true,
    soundVolume: 0.5,
    
    // Visual
    animationsEnabled: true,
    backgroundEffect: 'none', // 'none', 'particles', 'matrix'
    reducedMotion: false,
    
    // Notificaciones
    notificationsEnabled: false,
    notificationTime: '09:00',
    
    // Gameplay
    showHints: true,
    showTimer: true,
    autoShowExplanation: true,
    
    // Privacidad
    trackAnalytics: true,
    
    // Accesibilidad
    highContrast: false,
    fontSize: 'medium', // 'small', 'medium', 'large'
    
    // Avanzado
    devMode: false,
    showFPS: false
  };

  /**
   * Obtiene todas las configuraciones
   */
  static getAll() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (!saved) {
      this.saveAll(this.DEFAULT_SETTINGS);
      return this.DEFAULT_SETTINGS;
    }
    
    // Merge con defaults para nuevas configuraciones
    const settings = JSON.parse(saved);
    return { ...this.DEFAULT_SETTINGS, ...settings };
  }

  /**
   * Obtiene una configuración específica
   */
  static get(key) {
    const settings = this.getAll();
    return settings[key];
  }

  /**
   * Guarda una configuración
   */
  static set(key, value) {
    const settings = this.getAll();
    settings[key] = value;
    this.saveAll(settings);
  }

  /**
   * Guarda todas las configuraciones
   */
  static saveAll(settings) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(settings));
  }

  /**
   * Reset a valores por defecto
   */
  static reset() {
    this.saveAll(this.DEFAULT_SETTINGS);
  }

  /**
   * Exportar configuración
   */
  static export() {
    return JSON.stringify(this.getAll(), null, 2);
  }

  /**
   * Importar configuración
   */
  static import(jsonString) {
    try {
      const settings = JSON.parse(jsonString);
      this.saveAll({ ...this.DEFAULT_SETTINGS, ...settings });
      return true;
    } catch (error) {
      console.error('Error importing settings:', error);
      return false;
    }
  }
}
