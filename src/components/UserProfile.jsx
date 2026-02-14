import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LevelsManager } from '../utils/levelsManager';
import { PointsManager } from '../utils/pointsManager';
import { StorageManager } from '../utils/storageManager';
import { AchievementsManager } from '../utils/achievementsManager';

const AVATARS = ['🧑', '👨', '👩', '🧔', '👴', '👵', '🧑‍💼', '👨‍💻', '👩‍🔬', '🧙‍♂️', '🧙‍♀️', '🦸‍♂️', '🦸‍♀️', '🧛', '🤖', '👽', '🐱', '🐶', '🦊', '🐼'];

function UserProfile() {
  const [isOpen, setIsOpen] = useState(false);
  
  // Obtener datos del perfil
  const getProfile = () => {
    return {
      username: localStorage.getItem('dailyChallenge_username') || 'Jugador Anónimo',
      avatar: localStorage.getItem('dailyChallenge_avatar') || '🧑',
      bio: localStorage.getItem('dailyChallenge_bio') || 'Amante de los retos diarios',
      joinDate: localStorage.getItem('dailyChallenge_startDate') || new Date().toISOString(),
      customTitle: localStorage.getItem('dailyChallenge_customTitle') || null
    };
  };

  const [profile, setProfile] = useState(getProfile());
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(profile);

  const stats = StorageManager.getStats();
  const level = LevelsManager.getCurrentLevel();
  const totalXP = LevelsManager.getTotalXP();
  const levelTitle = LevelsManager.getLevelTitle();
  const points = PointsManager.getTotalPoints();
  const rank = PointsManager.getRank(points);
  const progress = AchievementsManager.getProgress();

  const saveProfile = () => {
    localStorage.setItem('dailyChallenge_username', editedProfile.username);
    localStorage.setItem('dailyChallenge_avatar', editedProfile.avatar);
    localStorage.setItem('dailyChallenge_bio', editedProfile.bio);
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const daysSinceJoin = Math.floor(
    (new Date() - new Date(profile.joinDate)) / (1000 * 60 * 60 * 24)
  );

  return (
    <>
      {/* Profile Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-20 right-4 bg-dark-800 border-2 border-accent-primary text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-2xl z-40"
        title="Perfil"
      >
        {profile.avatar}
      </motion.button>

      {/* Profile Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border border-dark-700 rounded-2xl p-6 max-w-2xl w-full my-8"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-display font-bold text-accent-primary">
                  Mi Perfil
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Profile Card */}
              <div className="bg-gradient-to-br from-dark-700 to-dark-900 rounded-xl p-6 mb-6 border-2 border-accent-primary/30">
                <div className="flex items-start gap-6">
                  {/* Avatar */}
                  <div className="relative">
                    <div className="w-24 h-24 bg-dark-800 rounded-full flex items-center justify-center text-5xl border-4 border-accent-primary">
                      {isEditing ? (
                        <select
                          value={editedProfile.avatar}
                          onChange={(e) => setEditedProfile({...editedProfile, avatar: e.target.value})}
                          className="w-full h-full bg-transparent text-center cursor-pointer text-5xl"
                        >
                          {AVATARS.map(av => (
                            <option key={av} value={av}>{av}</option>
                          ))}
                        </select>
                      ) : (
                        profile.avatar
                      )}
                    </div>
                    <div 
                      className="absolute -bottom-2 -right-2 px-2 py-1 bg-accent-primary rounded-full text-dark-900 text-xs font-bold"
                      style={{ fontSize: '10px' }}
                    >
                      Nv.{level}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.username}
                        onChange={(e) => setEditedProfile({...editedProfile, username: e.target.value})}
                        className="w-full px-3 py-2 bg-dark-800 border border-dark-600 rounded-lg text-white mb-2"
                        placeholder="Tu nombre"
                      />
                    ) : (
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {profile.username}
                      </h3>
                    )}
                    
                    <div 
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm mb-3"
                      style={{ 
                        backgroundColor: levelTitle.color + '20',
                        color: levelTitle.color 
                      }}
                    >
                      <span>{levelTitle.icon}</span>
                      <span className="font-bold">{levelTitle.title}</span>
                    </div>

                    {isEditing ? (
                      <textarea
                        value={editedProfile.bio}
                        onChange={(e) => setEditedProfile({...editedProfile, bio: e.target.value})}
                        className="w-full px-3 py-2 bg-dark-800 border border-dark-600 rounded-lg text-gray-300 text-sm"
                        placeholder="Tu biografía"
                        rows="2"
                      />
                    ) : (
                      <p className="text-gray-400 text-sm">
                        {profile.bio}
                      </p>
                    )}
                  </div>
                </div>

                {/* Edit/Save Button */}
                <div className="mt-4 flex gap-2">
                  {isEditing ? (
                    <>
                      <button
                        onClick={saveProfile}
                        className="px-4 py-2 bg-success rounded-lg text-white font-medium hover:bg-success/80"
                      >
                        Guardar
                      </button>
                      <button
                        onClick={() => {
                          setEditedProfile(profile);
                          setIsEditing(false);
                        }}
                        className="px-4 py-2 bg-dark-700 rounded-lg text-white font-medium hover:bg-dark-600"
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 bg-accent-primary rounded-lg text-dark-900 font-medium hover:bg-accent-secondary"
                    >
                      Editar Perfil
                    </button>
                  )}
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div className="bg-dark-700/50 rounded-lg p-4 text-center">
                  <div className="text-2xl mb-1">💯</div>
                  <div className="text-xl font-bold text-accent-primary">{points}</div>
                  <div className="text-xs text-gray-400">Puntos</div>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-4 text-center">
                  <div className="text-2xl mb-1">⚡</div>
                  <div className="text-xl font-bold text-accent-secondary">{totalXP}</div>
                  <div className="text-xs text-gray-400">XP Total</div>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-4 text-center">
                  <div className="text-2xl mb-1">🏆</div>
                  <div className="text-xl font-bold text-success">{progress.unlocked}</div>
                  <div className="text-xs text-gray-400">Logros</div>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-4 text-center">
                  <div className="text-2xl mb-1">🔥</div>
                  <div className="text-xl font-bold text-accent-tertiary">{stats.maxStreak}</div>
                  <div className="text-xs text-gray-400">Mejor Racha</div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-dark-700/30 rounded-lg p-4 border border-dark-600">
                  <h4 className="font-display font-bold text-white mb-2 flex items-center gap-2">
                    📊 Estadísticas
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Racha Actual:</span>
                      <span className="text-white font-bold">{stats.currentStreak} días</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total Completados:</span>
                      <span className="text-white font-bold">{stats.totalCompleted}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Tasa de Éxito:</span>
                      <span className="text-white font-bold">{stats.completionRate}%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-dark-700/30 rounded-lg p-4 border border-dark-600">
                  <h4 className="font-display font-bold text-white mb-2 flex items-center gap-2">
                    ℹ️ Información
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Miembro desde:</span>
                      <span className="text-white font-bold">
                        {new Date(profile.joinDate).toLocaleDateString('es-ES', { 
                          month: 'short', 
                          year: 'numeric' 
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Días activo:</span>
                      <span className="text-white font-bold">{daysSinceJoin} días</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Rango:</span>
                      <span className="text-white font-bold flex items-center gap-1">
                        <span>{rank.icon}</span>
                        <span>{rank.name}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default UserProfile;
