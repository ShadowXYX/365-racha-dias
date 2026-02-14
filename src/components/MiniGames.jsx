import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SoundManager } from '../utils/soundManager';

function MiniGames() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);

  // Memory Game State
  const [memoryCards, setMemoryCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [memoryMoves, setMemoryMoves] = useState(0);

  // Simon Says State
  const [simonSequence, setSimonSequence] = useState([]);
  const [simonUserSeq, setSimonUserSeq] = useState([]);
  const [simonLevel, setSimonLevel] = useState(1);
  const [simonPlaying, setSimonPlaying] = useState(false);

  // Number Guesser State
  const [targetNumber, setTargetNumber] = useState(0);
  const [guessAttempts, setGuessAttempts] = useState([]);
  const [guessInput, setGuessInput] = useState('');

  const games = [
    {
      id: 'memory',
      name: 'Memory Match',
      icon: '🧠',
      description: 'Encuentra las parejas'
    },
    {
      id: 'simon',
      name: 'Simon Dice',
      icon: '🎵',
      description: 'Repite la secuencia'
    },
    {
      id: 'guess',
      name: 'Adivina el Número',
      icon: '🎲',
      description: 'Del 1 al 100'
    }
  ];

  // MEMORY GAME
  const initMemoryGame = () => {
    const emojis = ['🎯', '🎨', '🎭', '🎪', '🎸', '🎺', '🎮', '🎲'];
    const cards = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, flipped: false }));
    
    setMemoryCards(cards);
    setFlippedCards([]);
    setMatchedCards([]);
    setMemoryMoves(0);
  };

  const handleMemoryCardClick = (cardId) => {
    if (flippedCards.length === 2 || flippedCards.includes(cardId) || matchedCards.includes(cardId)) return;

    const newFlipped = [...flippedCards, cardId];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMemoryMoves(memoryMoves + 1);
      const [first, second] = newFlipped;
      const firstCard = memoryCards.find(c => c.id === first);
      const secondCard = memoryCards.find(c => c.id === second);

      if (firstCard.emoji === secondCard.emoji) {
        setMatchedCards([...matchedCards, first, second]);
        setFlippedCards([]);
        SoundManager.play('success');
        
        if (matchedCards.length + 2 === memoryCards.length) {
          setTimeout(() => alert(`¡Ganaste en ${memoryMoves + 1} movimientos!`), 500);
        }
      } else {
        SoundManager.play('error');
        setTimeout(() => setFlippedCards([]), 1000);
      }
    }
  };

  // SIMON SAYS GAME
  const initSimonGame = () => {
    setSimonSequence([]);
    setSimonUserSeq([]);
    setSimonLevel(1);
    setSimonPlaying(false);
    nextSimonLevel([]);
  };

  const nextSimonLevel = (currentSeq) => {
    const newColor = Math.floor(Math.random() * 4);
    const newSequence = [...currentSeq, newColor];
    setSimonSequence(newSequence);
    setSimonUserSeq([]);
    playSimonSequence(newSequence);
  };

  const playSimonSequence = async (sequence) => {
    setSimonPlaying(true);
    for (let color of sequence) {
      await new Promise(resolve => setTimeout(resolve, 600));
      SoundManager.play('click');
    }
    setSimonPlaying(false);
  };

  const handleSimonClick = (color) => {
    if (simonPlaying) return;

    const newUserSeq = [...simonUserSeq, color];
    setSimonUserSeq(newUserSeq);
    SoundManager.play('click');

    // Check if correct
    if (newUserSeq[newUserSeq.length - 1] !== simonSequence[newUserSeq.length - 1]) {
      SoundManager.play('error');
      alert(`Game Over! Nivel alcanzado: ${simonLevel}`);
      initSimonGame();
      return;
    }

    // Check if sequence complete
    if (newUserSeq.length === simonSequence.length) {
      SoundManager.play('success');
      setSimonLevel(simonLevel + 1);
      setTimeout(() => nextSimonLevel(simonSequence), 1000);
    }
  };

  // NUMBER GUESSER GAME
  const initGuessGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setGuessAttempts([]);
    setGuessInput('');
  };

  const handleGuess = () => {
    const guess = parseInt(guessInput);
    if (isNaN(guess) || guess < 1 || guess > 100) return;

    const newAttempts = [...guessAttempts, guess];
    setGuessAttempts(newAttempts);
    setGuessInput('');

    if (guess === targetNumber) {
      SoundManager.playSuccessSequence();
      setTimeout(() => {
        alert(`¡Ganaste en ${newAttempts.length} intentos!`);
        initGuessGame();
      }, 500);
    } else {
      SoundManager.play('click');
    }
  };

  const selectGame = (gameId) => {
    setSelectedGame(gameId);
    if (gameId === 'memory') initMemoryGame();
    if (gameId === 'simon') initSimonGame();
    if (gameId === 'guess') initGuessGame();
  };

  return (
    <>
      {/* Mini Games Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-36 right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center z-40 text-2xl"
        title="Mini-Juegos"
      >
        🎮
      </motion.button>

      {/* Mini Games Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setIsOpen(false); setSelectedGame(null); }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border border-dark-700 rounded-2xl p-6 max-w-2xl w-full"
            >
              {!selectedGame ? (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-display font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      Mini-Juegos
                    </h2>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="text-gray-500 hover:text-white transition-colors text-2xl"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {games.map((game, index) => (
                      <motion.button
                        key={game.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => selectGame(game.id)}
                        className="p-6 bg-gradient-to-br from-purple-900/50 to-pink-900/50 border-2 border-purple-500/30 rounded-xl hover:border-purple-400 transition-all"
                      >
                        <div className="text-5xl mb-3">{game.icon}</div>
                        <h3 className="font-display font-bold text-white mb-1">
                          {game.name}
                        </h3>
                        <p className="text-sm text-gray-400">
                          {game.description}
                        </p>
                      </motion.button>
                    ))}
                  </div>
                </>
              ) : (
                <div>
                  <button
                    onClick={() => setSelectedGame(null)}
                    className="text-purple-400 hover:text-purple-300 mb-4"
                  >
                    ← Volver
                  </button>

                  {/* MEMORY GAME */}
                  {selectedGame === 'memory' && (
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-white">Memory Match</h3>
                        <div className="text-sm text-gray-400">Movimientos: {memoryMoves}</div>
                      </div>
                      <div className="grid grid-cols-4 gap-3">
                        {memoryCards.map(card => (
                          <button
                            key={card.id}
                            onClick={() => handleMemoryCardClick(card.id)}
                            className={`aspect-square text-4xl rounded-lg transition-all ${
                              flippedCards.includes(card.id) || matchedCards.includes(card.id)
                                ? 'bg-purple-600'
                                : 'bg-dark-700'
                            }`}
                          >
                            {(flippedCards.includes(card.id) || matchedCards.includes(card.id)) ? card.emoji : '?'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SIMON SAYS GAME */}
                  {selectedGame === 'simon' && (
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-white">Simon Dice</h3>
                        <div className="text-sm text-gray-400">Nivel: {simonLevel}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        {['🟥', '🟦', '🟩', '🟨'].map((color, index) => (
                          <button
                            key={index}
                            onClick={() => handleSimonClick(index)}
                            disabled={simonPlaying}
                            className="aspect-square text-6xl rounded-lg bg-dark-700 hover:opacity-80 transition-all disabled:opacity-50"
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* NUMBER GUESSER GAME */}
                  {selectedGame === 'guess' && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-4">Adivina el Número (1-100)</h3>
                      <div className="space-y-4">
                        <div className="flex gap-2">
                          <input
                            type="number"
                            value={guessInput}
                            onChange={(e) => setGuessInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleGuess()}
                            placeholder="Tu número..."
                            className="flex-1 px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white"
                            min="1"
                            max="100"
                          />
                          <button
                            onClick={handleGuess}
                            className="px-6 py-3 bg-purple-600 rounded-lg font-bold hover:bg-purple-500"
                          >
                            Probar
                          </button>
                        </div>

                        <div className="space-y-2">
                          {guessAttempts.map((attempt, index) => {
                            const diff = attempt - targetNumber;
                            return (
                              <div key={index} className="flex items-center justify-between px-4 py-2 bg-dark-700 rounded-lg">
                                <span className="text-white font-bold">{attempt}</span>
                                <span className={diff === 0 ? 'text-success' : diff > 0 ? 'text-red-400' : 'text-blue-400'}>
                                  {diff === 0 ? '¡Correcto! 🎉' : diff > 0 ? 'Muy alto ↓' : 'Muy bajo ↑'}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default MiniGames;
