import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SettingsManager } from '../utils/settingsManager';
import { ThemeManager } from '../utils/themeManager';

function SettingsPanel({ onSettingsChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState(SettingsManager.getAll());

  const handleChange = (key, value) => {
    SettingsManager.set(key, value);
    const newSettings = SettingsManager.getAll();
    setSettings(newSettings);
    if (onSettingsChange) onSettingsChange(newSettings);
  };

  const handleReset = () => {
    if (confirm('¿Resetear todas las configuraciones a valores por defecto?')) {
      SettingsManager.reset();
      setSettings(SettingsManager.getAll());
    }
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        handleChange('notificationsEnabled', true);
        new Notification('¡Notificaciones activadas!', {
          body: 'Te recordaremos completar tu reto diario',
          icon: '/flame.svg'
        });
      }
    }
  };

  return (
    <>
      {/* Settings Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-36 left-4 bg-dark-800 border border-dark-700 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center z-40 text-2xl hover:border-accent-primary transition-colors"
        title="Configuración"
      >
        ⚙️
      </motion.button>

      {/* Settings Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, x: -100 }}
              animate={{ scale: 1, x: 0 }}
              exit={{ scale: 0.9, x: -100 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border border-dark-700 rounded-2xl p-6 max-w-2xl w-full my-8"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-display font-bold text-accent-primary">
                  Configuración
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* Sonido */}
                <div className="bg-dark-700/50 rounded-xl p-4">
                  <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
                    <span>🔊</span>
                    <span>Sonido</span>
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Efectos de sonido</span>
                      <button
                        onClick={() => handleChange('soundEnabled', !settings.soundEnabled)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.soundEnabled ? 'bg-success' : 'bg-dark-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.soundEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>

                    {settings.soundEnabled && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-300 text-sm">Volumen</span>
                          <span className="text-accent-primary text-sm">{Math.round(settings.soundVolume * 100)}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.1"
                          value={settings.soundVolume}
                          onChange={(e) => handleChange('soundVolume', parseFloat(e.target.value))}
                          className="w-full"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Visual */}
                <div className="bg-dark-700/50 rounded-xl p-4">
                  <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
                    <span>🎨</span>
                    <span>Visual</span>
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Animaciones</span>
                      <button
                        onClick={() => handleChange('animationsEnabled', !settings.animationsEnabled)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.animationsEnabled ? 'bg-success' : 'bg-dark-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.animationsEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>

                    <div>
                      <label className="text-gray-300 text-sm block mb-2">Fondo animado</label>
                      <select
                        value={settings.backgroundEffect}
                        onChange={(e) => handleChange('backgroundEffect', e.target.value)}
                        className="w-full px-4 py-2 bg-dark-800 border border-dark-600 rounded-lg text-white"
                      >
                        <option value="none">Ninguno</option>
                        <option value="particles">Partículas</option>
                        <option value="matrix">Matrix</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-gray-300 text-sm block mb-2">Tamaño de fuente</label>
                      <select
                        value={settings.fontSize}
                        onChange={(e) => handleChange('fontSize', e.target.value)}
                        className="w-full px-4 py-2 bg-dark-800 border border-dark-600 rounded-lg text-white"
                      >
                        <option value="small">Pequeña</option>
                        <option value="medium">Media</option>
                        <option value="large">Grande</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Notificaciones */}
                <div className="bg-dark-700/50 rounded-xl p-4">
                  <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
                    <span>🔔</span>
                    <span>Notificaciones</span>
                  </h3>
                  
                  <div className="space-y-3">
                    {!settings.notificationsEnabled ? (
                      <button
                        onClick={requestNotificationPermission}
                        className="w-full px-4 py-3 bg-accent-primary text-dark-900 rounded-lg font-bold hover:bg-accent-secondary transition-colors"
                      >
                        Activar Notificaciones
                      </button>
                    ) : (
                      <div>
                        <label className="text-gray-300 text-sm block mb-2">Hora de recordatorio</label>
                        <input
                          type="time"
                          value={settings.notificationTime}
                          onChange={(e) => handleChange('notificationTime', e.target.value)}
                          className="w-full px-4 py-2 bg-dark-800 border border-dark-600 rounded-lg text-white"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Gameplay */}
                <div className="bg-dark-700/50 rounded-xl p-4">
                  <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
                    <span>🎮</span>
                    <span>Juego</span>
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Mostrar pistas</span>
                      <button
                        onClick={() => handleChange('showHints', !settings.showHints)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.showHints ? 'bg-success' : 'bg-dark-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.showHints ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Mostrar cronómetro</span>
                      <button
                        onClick={() => handleChange('showTimer', !settings.showTimer)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          settings.showTimer ? 'bg-success' : 'bg-dark-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          settings.showTimer ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={handleReset}
                    className="flex-1 px-4 py-3 bg-dark-700 text-white rounded-lg font-bold hover:bg-dark-600 transition-colors"
                  >
                    Restaurar Defaults
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default SettingsPanel;
