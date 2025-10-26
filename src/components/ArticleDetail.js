// src/components/ArticleDetail.js
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet, Linking } from 'react-native';
import { COLORS } from '../utils/constants';

/**
 * Article detail modal.
 * @param {Object} props
 * @param {Object} props.article - Article data
 * @param {Function} props.onClose - Close callback
 * @returns {JSX.Element}
 */
const ArticleDetail = ({ article, onClose }) => (
    <View style={styles.container}>
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeText}>×</Text>
            </TouchableOpacity>
            <Text style={styles.title}>{article.title}</Text>
            <Text style={styles.source}>
                {article.source?.name} • {new Date(article.publishedAt).toLocaleDateString()}
            </Text>
            {article.urlToImage && <Image source={{ uri: article.urlToImage }} style={styles.image} />}
            <Text style={styles.description}>{article.description}</Text>
            <TouchableOpacity style={styles.linkButton} onPress={() => Linking.openURL(article.url)}>
                <Text style={styles.linkText}>Read Full Article</Text>
            </TouchableOpacity>
        </ScrollView>
    </View>
);

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    scrollView: { flex: 1 },
    content: { padding: 16 },
    closeButton: { alignSelf: 'flex-end', padding: 8 },
    closeText: { fontSize: 24, color: COLORS.text, fontWeight: 'bold' },
    title: { fontSize: 24, fontWeight: 'bold', color: COLORS.text, marginBottom: 8 },
    source: { fontSize: 14, color: COLORS.accent, marginBottom: 12 },
    image: { width: '100%', height: 200, borderRadius: 8, marginBottom: 12 },
    description: { fontSize: 16, lineHeight: 24, color: COLORS.text, marginBottom: 16 },
    linkButton: { backgroundColor: COLORS.primary, padding: 12, borderRadius: 8, alignItems: 'center' },
    linkText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});

export default ArticleDetail;