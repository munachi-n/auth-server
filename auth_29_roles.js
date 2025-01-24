/**
 * Role Management
 */
const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  GUEST: 'guest',
  MODERATOR: 'moderator'
};

const PERMISSIONS = {
  admin: ['read', 'write', 'delete', 'manage'],
  moderator: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read']
};

const hasPermission = (role, permission) => {
  return PERMISSIONS[role]?.includes(permission) || false;
};

const getPermissions = (role) => {
  return PERMISSIONS[role] || [];
};

module.exports = { ROLES, PERMISSIONS, hasPermission, getPermissions };
