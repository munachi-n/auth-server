/**
 * Session Management
 */
const sessions = {};

const SessionManager = {
  create: (userId) => {
    const sessionId = Math.random().toString(36).substr(2);
    sessions[sessionId] = { userId, createdAt: new Date() };
    return sessionId;
  },
  
  get: (sessionId) => {
    return sessions[sessionId] || null;
  },
  
  destroy: (sessionId) => {
    delete sessions[sessionId];
  },
  
  refresh: (sessionId) => {
    if (sessions[sessionId]) {
      sessions[sessionId].createdAt = new Date();
      return true;
    }
    return false;
  },
  
  cleanup: () => {
    const now = new Date();
    Object.keys(sessions).forEach(id => {
      const age = (now - sessions[id].createdAt) / 1000 / 60;
      if (age > 30) delete sessions[id];
    });
  }
};

module.exports = SessionManager;
