import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function ShareButton({ stats }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareText = `🔥 ¡Llevo ${stats.currentStreak} días seguidos resolviendo retos en 365 Challenge!\n\n📊 Total completados: ${stats.totalCompleted}\n🏆 Mejor racha: ${stats.maxStreak} días\n\n¿Puedes superarme?`;

  const shareUrl = window.location.href;

  const handleShare = (platform) => {
    const encodedText = encodeURIComponent(shareText);
    const encodedUrl = encodeURIComponent(shareUrl);

    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`
    };

    window.open(urls[platform], '_blank', 'width=600,height=400');
    setIsOpen(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`${shareText}\n\n${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Share Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-20 right-4 bg-gradient-to-r from-accent-secondary to-accent-tertiary text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center z-40"
        title="Compartir"
      >
        <span className="text-2xl">📤</span>
      </motion.button>

      {/* Share Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border border-dark-700 rounded-2xl p-6 max-w-md w-full"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-display font-bold text-accent-primary">
                  Compartir Progreso
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Preview */}
              <div className="bg-dark-900/50 rounded-lg p-4 mb-6 border border-dark-600">
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-body">
                  {shareText}
                </pre>
              </div>

              {/* Social Media Buttons */}
              <div className="space-y-3 mb-4">
                <motion.button
                  onClick={() => handleShare('twitter')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-[#1DA1F2] hover:bg-[#1a8cd8] rounded-lg transition-colors"
                >
                  <span className="text-2xl">𝕏</span>
                  <span className="font-medium">Compartir en Twitter / X</span>
                </motion.button>

                <motion.button
                  onClick={() => handleShare('whatsapp')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-[#25D366] hover:bg-[#20bd5a] rounded-lg transition-colors"
                >
                  <span className="text-2xl">💬</span>
                  <span className="font-medium">Compartir en WhatsApp</span>
                </motion.button>

                <motion.button
                  onClick={() => handleShare('facebook')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-[#1877F2] hover:bg-[#166fe5] rounded-lg transition-colors"
                >
                  <span className="text-2xl">📘</span>
                  <span className="font-medium">Compartir en Facebook</span>
                </motion.button>

                <motion.button
                  onClick={() => handleShare('telegram')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-[#0088cc] hover:bg-[#0077b5] rounded-lg transition-colors"
                >
                  <span className="text-2xl">✈️</span>
                  <span className="font-medium">Compartir en Telegram</span>
                </motion.button>

                <motion.button
                  onClick={() => handleShare('linkedin')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-[#0A66C2] hover:bg-[#095196] rounded-lg transition-colors"
                >
                  <span className="text-2xl">💼</span>
                  <span className="font-medium">Compartir en LinkedIn</span>
                </motion.button>
              </div>

              {/* Copy to Clipboard */}
              <motion.button
                onClick={copyToClipboard}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-dark-700 hover:bg-dark-600 border border-dark-600 rounded-lg transition-colors"
              >
                <span className="text-xl">{copied ? '✓' : '📋'}</span>
                <span className="font-medium">
                  {copied ? '¡Copiado!' : 'Copiar al portapapeles'}
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ShareButton;
