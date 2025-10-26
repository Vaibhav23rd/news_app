// src/hooks/useNews.js
import { useState, useEffect } from 'react';
import { fetchHeadlines } from '../api/news';

/**
 * Hook for news data by category.
 * @param {Object} props
 * @param {string} props.category - Category key
 * @returns {Object} { articles, loading, error, refresh }
 */
export const useNews = ({ category }) => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchNews = async (cat) => {
        setLoading(true);
        setError(null);
        try {
            const { articles: fetchedArticles } = await fetchHeadlines({ category: cat });
            setArticles(fetchedArticles || []);
        } catch (err) {
            setError('Failed to load articles. Check connection/API key.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (category) fetchNews(category);
    }, [category]);

    const refresh = () => fetchNews(category);

    return { articles, loading, error, refresh };
};