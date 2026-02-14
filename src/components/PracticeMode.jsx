import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CHALLENGES, checkAnswer } from '../data/challenges';

function PracticeMode() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [answer, setAnswer] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChallenges = CHALLENGES.filter(challenge => {
    const matchesDifficulty = filterDifficulty === 'all' || challenge.difficulty === filterDifficulty;
    const matchesType = filterType === 'all' || challenge.type === filterType;
    const matchesSearch = challenge.question.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDifficulty && matchesType && matchesSearch;
  });

  const types = [...new Set(CHALLENGES.map(c => c.type))];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!answer.trim() || !selectedChallenge) return;

    const isCorrect = checkAnswer(answer, selectedChallenge.answer);
    if (isCorrect) {
      setShowExplanation(true);
    }
  };

  const resetChallenge = () => {
    setSelectedChallenge(null);
    setAnswer('');
    setShowExplanation(false);
  };

  return (
    <>
      {/* Practice Mode Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 px-6 py-4 bg-dark-800 border border-dark-700 rounded-xl hover:border-accent-primary transition-colors"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📚</span>
            <div className="text-left">
              <h3 className="font-display font-bold text-white">
                Modo Práctica
              </h3>
              <p className="text-sm text-gray-400">
                {CHALLENGES.length} retos disponibles
              </p>
            </div>
          </div>
          <span className="text-accent-primary">→</span>
        </div>
      </motion.button>

      {/* Practice Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !selectedChallenge && setIsOpen(false)}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border border-dark-700 rounded-2xl p-6 max-w-4xl w-full my-8"
            >
              {!selectedChallenge ? (
                <>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-display font-bold text-accent-primary">
                        Modo Práctica
                      </h2>
                      <p className="text-gray-400 text-sm">
                        Practica con cualquier reto sin afectar tu racha
                      </p>
                    </div>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="text-gray-500 hover:text-white transition-colors text-2xl"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Filters */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                    <input
                      type="text"
                      placeholder="Buscar reto..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white"
                    />
                    
                    <select
                      value={filterDifficulty}
                      onChange={(e) => setFilterDifficulty(e.target.value)}
                      className="px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white"
                    >
                      <option value="all">Todas las dificultades</option>
                      <option value="easy">Fácil</option>
                      <option value="medium">Media</option>
                      <option value="hard">Difícil</option>
                    </select>

                    <select
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                      className="px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white"
                    >
                      <option value="all">Todos los tipos</option>
                      {types.map(type => (
                        <option key={type} value={type}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Challenges Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                    {filteredChallenges.map((challenge, index) => (
                      <motion.button
                        key={challenge.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.02 }}
                        onClick={() => setSelectedChallenge(challenge)}
                        className="text-left p-4 bg-dark-700 border border-dark-600 rounded-lg hover:border-accent-primary transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs px-2 py-1 bg-dark-800 rounded text-accent-primary">
                            #{challenge.id}
                          </span>
                          <div className="flex gap-1">
                            {[...Array(3)].map((_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i < (challenge.difficulty === 'easy' ? 1 : challenge.difficulty === 'medium' ? 2 : 3)
                                    ? 'bg-accent-primary'
                                    : 'bg-dark-600'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-white text-sm line-clamp-2">
                          {challenge.question}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                          {challenge.type}
                        </p>
                      </motion.button>
                    ))}
                  </div>

                  {filteredChallenges.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      No se encontraron retos con estos filtros
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* Challenge View */}
                  <div className="mb-4">
                    <button
                      onClick={resetChallenge}
                      className="text-accent-primary hover:text-accent-secondary flex items-center gap-2"
                    >
                      ← Volver a la lista
                    </button>
                  </div>

                  <div className="bg-dark-700/50 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-dark-800 rounded-full text-xs text-accent-primary">
                        {selectedChallenge.type} - #{selectedChallenge.id}
                      </span>
                      <div className="flex gap-1">
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                              i < (selectedChallenge.difficulty === 'easy' ? 1 : selectedChallenge.difficulty === 'medium' ? 2 : 3)
                                ? 'bg-accent-primary'
                                : 'bg-dark-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="text-2xl font-light leading-relaxed mb-6 text-gray-100">
                      {selectedChallenge.question}
                    </h3>

                    {!showExplanation ? (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                          type="text"
                          value={answer}
                          onChange={(e) => setAnswer(e.target.value)}
                          placeholder="Tu respuesta..."
                          className="w-full px-6 py-4 bg-dark-800 border-2 border-dark-600 rounded-xl text-lg focus:outline-none focus:border-accent-primary transition-all"
                          autoFocus
                        />
                        <button
                          type="submit"
                          className="w-full px-8 py-4 bg-gradient-to-r from-accent-primary to-accent-secondary text-dark-900 font-display font-bold rounded-xl hover:shadow-lg transition-all"
                        >
                          Verificar
                        </button>
                      </form>
                    ) : (
                      <div className="space-y-4">
                        <div className="p-4 bg-success/10 border border-success/30 rounded-xl">
                          <h4 className="text-success font-bold mb-2">✓ ¡Correcto!</h4>
                          <p className="text-white">
                            Respuesta: <span className="font-bold">{selectedChallenge.answer}</span>
                          </p>
                        </div>

                        <div className="p-4 bg-dark-800/50 rounded-xl">
                          <h5 className="font-display text-accent-primary mb-2 text-sm">
                            EXPLICACIÓN
                          </h5>
                          <p className="text-gray-300">
                            {selectedChallenge.explanation}
                          </p>
                        </div>

                        <button
                          onClick={resetChallenge}
                          className="w-full px-8 py-4 bg-dark-700 text-white font-bold rounded-xl hover:bg-dark-600 transition-colors"
                        >
                          Volver a la lista
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default PracticeMode;
