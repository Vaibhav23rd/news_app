// src/api/news.js
import { BASE_URL, API_KEY } from './config';

/**
 * Fetches top headlines.
 * @async
 * @function fetchHeadlines
 * @param {Object} params
 * @param {string} [params.category='general']
 * @param {string} [params.country='us']
 * @param {number} [params.pageSize=5]
 * @param {number} [params.page=1]
 * @returns {Promise<Object>} { articles }
 * @throws {Error} API/network errors
 */
export const fetchHeadlines = async ({
    category = 'general',
    country = 'us',
    pageSize = 5,
    page = 1,
} = {}) => {
    try {
        const url = new URL(`${BASE_URL}/top-headlines`);
        url.searchParams.append('country', country);
        url.searchParams.append('category', category);
        url.searchParams.append('pageSize', pageSize.toString());
        url.searchParams.append('page', page.toString());
        url.searchParams.append('apiKey', API_KEY);

        const response = await fetch(url.toString());
        if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        const data = await response.json();
        if (data.status !== 'ok') throw new Error(data.message || 'API failed');

        return {
            articles: data.articles.map(article => ({
                title: article.title,
                description: article.description,
                url: article.url,
                urlToImage: article.urlToImage,
                publishedAt: article.publishedAt,
                source: { name: article.source.name },
            })),
        };
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
};