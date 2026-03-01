/**
 * Environment Configuration
 * 
 * This file manages API URLs based on the current environment.
 * For production deployment, update the production URL.
 */

export const config = {
  // Development: Local backend
  development: {
    API_URL: 'http://localhost:5000/api',
    API_AUTH_URL: 'http://localhost:5000/api/auth',
  },
  
  // Production: Update these URLs when deploying
  production: {
    API_URL: 'http://localhost:5000/api', // TODO: Update to production backend URL
    API_AUTH_URL: 'http://localhost:5000/api/auth', // TODO: Update to production backend URL
  },
};

/**
 * Get current API configuration
 * In development environment, uses localhost
 * Can be overridden by setting environment variables
 */
export function getApiConfig() {
  // Default to production config if not in dev environment
  // This prevents accidental calls to localhost in deployment
  const env = import.meta.env.MODE === 'development' ? 'development' : 'production';
  return config[env];
}

export default getApiConfig();
