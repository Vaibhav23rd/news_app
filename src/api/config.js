// src/api/config.js
/**
 * NewsAPI configuration.
 * @module api/config
 * @description Loads key from EXPO_PUBLIC_NEWS_API_KEY in .env (dev/prod).
 */

export const BASE_URL = 'https://newsapi.org/v2';

/**
 * API key: Inlined from process.env (Expo auto-loads EXPO_PUBLIC_ vars).
 * @type {string}
 */
export const API_KEY = process.env.EXPO_PUBLIC_NEWS_API_KEY || '';

// Debug log (remove in prod)
console.log('🔑 API Key loaded:', API_KEY ? API_KEY.substring(0, 10) + '...' : 'EMPTY');