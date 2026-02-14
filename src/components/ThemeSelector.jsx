import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeManager, THEMES } from '../utils/themeManager';

function ThemeSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(ThemeManager.getCurrentTheme());

  const handleThemeChange = (themeName) => {
    ThemeManager.setTheme(themeName);
    setCurrentTheme(themeName);
    setIsOpen(false);
  };

  return (
    <>
      {/* Theme Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-4 left-4 bg-dark-800 border border-dark-700 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl z-40 hover:border-accent-primary transition-colors"
        title="Cambiar tema"
      >
        🎨
      </motion.button>

      {/* Theme Picker Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -20, y: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: -20, y: 20 }}
            className="fixed bottom-20 left-4 bg-dark-800 border border-dark-700 rounded-xl p-4 shadow-2xl z-50 w-64"
          >
            <h3 className="font-display font-bold text-white mb-3">
              Selecciona un Tema
            </h3>
            
            <div className="space-y-2">
              {Object.entries(THEMES).map(([key, theme]) => (
                <motion.button
                  key={key}
                  onClick={() => handleThemeChange(key)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full p-3 rounded-lg border-2 transition-all ${
                    currentTheme === key
                      ? 'border-accent-primary bg-dark-700'
                      : 'border-dark-600 bg-dark-900 hover:border-dark-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">{theme.name}</span>
                    {currentTheme === key && (
                      <span className="text-accent-primary">✓</span>
                    )}
                  </div>
                  
                  {/* Color preview */}
                  <div className="flex gap-1 mt-2">
                    <div
                      className="w-6 h-6 rounded"
                      style={{ backgroundColor: theme.colors.accent }}
                    />
                    <div
                      className="w-6 h-6 rounded"
                      style={{ backgroundColor: theme.colors.accentSecondary }}
                    />
                    <div
                      className="w-6 h-6 rounded"
                      style={{ backgroundColor: theme.colors.accentTertiary }}
                    />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ThemeSelector;
