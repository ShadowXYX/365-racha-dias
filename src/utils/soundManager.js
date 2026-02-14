/**
 * SoundManager - Sistema de efectos de sonido
 * ============================================
 */

import { SettingsManager } from './settingsManager';

export class SoundManager {
  static sounds = {};
  static initialized = false;

  /**
   * Inicializa los sonidos usando Web Audio API
   */
  static init() {
    if (this.initialized) return;

    // Frecuencias para diferentes sonidos
    this.soundConfigs = {
      success: { frequency: 800, duration: 0.2, type: 'sine' },
      error: { frequency: 200, duration: 0.3, type: 'sawtooth' },
      click: { frequency: 400, duration: 0.05, type: 'sine' },
      levelUp: { frequency: 600, duration: 0.4, type: 'square' },
      achievement: { frequency: 1000, duration: 0.5, type: 'sine' },
      mission: { frequency: 700, duration: 0.3, type: 'triangle' },
      notification: { frequency: 500, duration: 0.2, type: 'sine' }
    };

    this.initialized = true;
  }

  /**
   * Reproduce un sonido
   */
  static play(soundName) {
    if (!SettingsManager.get('soundEnabled')) return;
    
    this.init();

    const config = this.soundConfigs[soundName];
    if (!config) return;

    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.type = config.type;
      oscillator.frequency.value = config.frequency;

      const volume = SettingsManager.get('soundVolume') || 0.5;
      gainNode.gain.setValueAtTime(volume * 0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + config.duration);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + config.duration);
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  }

  /**
   * Reproduce secuencia de éxito
   */
  static playSuccessSequence() {
    this.play('success');
    setTimeout(() => this.play('success'), 100);
    setTimeout(() => this.play('success'), 200);
  }

  /**
   * Reproduce secuencia de level up
   */
  static playLevelUpSequence() {
    this.play('levelUp');
    setTimeout(() => this.play('achievement'), 200);
  }
}
