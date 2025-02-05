/**
 * User Model
 */
const users = [];

const User = {
  findById: (id) => users.find(u => u.id === id),
  findByEmail: (email) => users.find(u => u.email === email),
  findByUsername: (username) => users.find(u => u.username === username),
  create: (userData) => {
    const user = { id: users.length + 1, ...userData };
    users.push(user);
    return user;
  },
  update: (id, data) => {
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...data };
      return users[index];
    }
    return null;
  },
  delete: (id) => {
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      return users.splice(index, 1)[0];
    }
    return null;
  },
  findAll: () => users
};

module.exports = User;
