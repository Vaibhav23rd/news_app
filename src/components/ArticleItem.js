// src/components/ArticleItem.js
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../utils/constants';

/**
 * Article list row.
 * @param {Object} props
 * @param {Object} props.article - Article data
 * @param {Function} props.onPress - On tap callback
 * @returns {JSX.Element}
 */
const ArticleItem = ({ article, onPress }) => (
    <TouchableOpacity style={styles.container} onPress={() => onPress(article)}>
        {article.urlToImage ? (
            <Image source={{ uri: article.urlToImage }} style={styles.image} />
        ) : (
            <View style={[styles.image, styles.placeholder]} />
        )}
        <View style={styles.content}>
            <Text style={styles.title} numberOfLines={2}>{article.title}</Text>
            <Text style={styles.description} numberOfLines={3}>{article.description}</Text>
            <Text style={styles.source}>
                {article.source?.name} • {new Date(article.publishedAt).toLocaleDateString()}
            </Text>
        </View>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: COLORS.card,
        borderRadius: 8,
        padding: 12,
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    image: { width: 80, height: 80, borderRadius: 6, marginRight: 12 },
    placeholder: { backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
    content: { flex: 1, justifyContent: 'space-between' },
    title: { fontSize: 16, fontWeight: 'bold', color: COLORS.text, marginBottom: 4 },
    description: { fontSize: 14, color: '#666', marginBottom: 4 },
    source: { fontSize: 12, color: COLORS.accent },
});

export default ArticleItem;