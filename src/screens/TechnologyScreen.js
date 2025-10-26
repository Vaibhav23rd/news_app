// src/screens/TechnologyScreen.js
import React, { useState } from 'react';
import { View, FlatList, Text, Modal, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { COLORS } from '../utils/constants';
import { useNews } from '../hooks/useNews';
import ArticleItem from '../components/ArticleItem';
import ArticleDetail from '../components/ArticleDetail';

/**
 * Technology news screen: Fetches and displays tech headlines.
 * @returns {JSX.Element}
 */
const TechnologyScreen = () => {
    const { articles, loading, error, refresh } = useNews({ category: 'technology' });
    const [selectedArticle, setSelectedArticle] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    const handleArticlePress = (article) => {
        setSelectedArticle(article);
        setModalVisible(true);
    };

    const renderItem = ({ item }) => (
        <ArticleItem article={item} onPress={handleArticlePress} />
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Loading Technology News...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error}</Text>
                <TouchableOpacity style={styles.retryButton} onPress={refresh}>
                    <Text style={styles.retryText}>Retry</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Technology News</Text>
            <FlatList
                data={articles}
                renderItem={renderItem}
                keyExtractor={(item) => item.url}
                contentContainerStyle={styles.list}
                refreshing={loading}
                onRefresh={refresh}
            />
            <Modal
                visible={modalVisible}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={() => setModalVisible(false)}
            >
                {selectedArticle && (
                    <ArticleDetail
                        article={selectedArticle}
                        onClose={() => setModalVisible(false)}
                    />
                )}
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        padding: 16,
        marginBottom: 8,
    },
    list: {
        paddingHorizontal: 16,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    loadingText: {
        marginTop: 8,
        fontSize: 16,
        color: COLORS.text,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: COLORS.background,
    },
    errorText: {
        fontSize: 16,
        color: 'red',
        textAlign: 'center',
        marginBottom: 16,
    },
    retryButton: {
        backgroundColor: COLORS.primary,
        padding: 12,
        borderRadius: 8,
    },
    retryText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
});

export default TechnologyScreen;