/**
 * OAuth Service
 */
const config = require('./config');

class OAuthService {
  constructor() {
    this.providers = {
      google: {
        authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
        tokenUrl: 'https://oauth2.googleapis.com/token',
        userInfoUrl: 'https://www.googleapis.com/oauth2/v2/userinfo'
      },
      github: {
        authUrl: 'https://github.com/login/oauth/authorize',
        tokenUrl: 'https://github.com/login/oauth/access_token',
        userInfoUrl: 'https://api.github.com/user'
      }
    };
  }
  
  getAuthUrl(provider) {
    const clientId = config.oauth[provider]?.clientId;
    if (!clientId) throw new Error('Provider not configured');
    return `${this.providers[provider].authUrl}?client_id=${clientId}`;
  }
  
  async getAccessToken(provider, code) {
    return { access_token: 'mock_token' };
  }
  
  async getUserInfo(provider, accessToken) {
    return { id: '123', email: 'user@example.com' };
  }
}

module.exports = new OAuthService();
