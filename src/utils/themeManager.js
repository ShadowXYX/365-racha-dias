/**
 * ThemeManager - Sistema de temas personalizables
 * ================================================
 */

export const THEMES = {
  dark: {
    name: 'Oscuro (Original)',
    colors: {
      background: '#0a0a0f',
      backgroundSecondary: '#13131a',
      backgroundTertiary: '#1c1c26',
      text: '#ffffff',
      textSecondary: '#9ca3af',
      accent: '#ffd60a',
      accentSecondary: '#ffc300',
      accentTertiary: '#ff6b35',
      success: '#06d6a0',
      failure: '#ef476f',
    }
  },
  light: {
    name: 'Claro',
    colors: {
      background: '#ffffff',
      backgroundSecondary: '#f3f4f6',
      backgroundTertiary: '#e5e7eb',
      text: '#111827',
      textSecondary: '#6b7280',
      accent: '#f59e0b',
      accentSecondary: '#d97706',
      accentTertiary: '#dc2626',
      success: '#10b981',
      failure: '#ef4444',
    }
  },
  blue: {
    name: 'Azul Nocturno',
    colors: {
      background: '#0f172a',
      backgroundSecondary: '#1e293b',
      backgroundTertiary: '#334155',
      text: '#f1f5f9',
      textSecondary: '#94a3b8',
      accent: '#3b82f6',
      accentSecondary: '#2563eb',
      accentTertiary: '#06b6d4',
      success: '#10b981',
      failure: '#ef4444',
    }
  },
  purple: {
    name: 'Púrpura Místico',
    colors: {
      background: '#1a0b2e',
      backgroundSecondary: '#2d1b4e',
      backgroundTertiary: '#3f2c5f',
      text: '#f3e8ff',
      textSecondary: '#c4b5fd',
      accent: '#a855f7',
      accentSecondary: '#9333ea',
      accentTertiary: '#ec4899',
      success: '#10b981',
      failure: '#f43f5e',
    }
  },
  green: {
    name: 'Verde Matrix',
    colors: {
      background: '#0a1f0a',
      backgroundSecondary: '#14331a',
      backgroundTertiary: '#1e4620',
      text: '#a7f3d0',
      textSecondary: '#6ee7b7',
      accent: '#10b981',
      accentSecondary: '#059669',
      accentTertiary: '#34d399',
      success: '#22c55e',
      failure: '#ef4444',
    }
  },
  sunset: {
    name: 'Atardecer',
    colors: {
      background: '#1e1b2e',
      backgroundSecondary: '#2d2640',
      backgroundTertiary: '#3d3152',
      text: '#fef3c7',
      textSecondary: '#fbbf24',
      accent: '#f97316',
      accentSecondary: '#ea580c',
      accentTertiary: '#dc2626',
      success: '#10b981',
      failure: '#ef4444',
    }
  }
};

export class ThemeManager {
  static STORAGE_KEY = 'dailyChallenge_theme';

  /**
   * Obtiene el tema actual
   */
  static getCurrentTheme() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    return saved || 'dark';
  }

  /**
   * Aplica un tema
   */
  static applyTheme(themeName) {
    const theme = THEMES[themeName];
    if (!theme) return;

    const root = document.documentElement;
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });

    localStorage.setItem(this.STORAGE_KEY, themeName);
  }

  /**
   * Inicializa el tema al cargar la app
   */
  static init() {
    const currentTheme = this.getCurrentTheme();
    this.applyTheme(currentTheme);
  }

  /**
   * Cambia el tema
   */
  static setTheme(themeName) {
    this.applyTheme(themeName);
  }

  /**
   * Obtiene todos los temas disponibles
   */
  static getAvailableThemes() {
    return Object.keys(THEMES).map(key => ({
      id: key,
      name: THEMES[key].name,
      colors: THEMES[key].colors
    }));
  }
}
