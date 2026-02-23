import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RestaurantCard = ({ restaurant, onPress }) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
            <View style={styles.imageWrapper}>
                <Image source={{ uri: restaurant.imageUrl }} style={styles.image} />
                <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={12} color="#FFB300" />
                    <Text style={styles.ratingText}>{restaurant.rating}</Text>
                </View>
            </View>

            <View style={styles.details}>
                <Text style={styles.name}>{restaurant.name}</Text>
                <Text style={styles.description} numberOfLines={1}>
                    {restaurant.description}
                </Text>

                <View style={styles.footer}>
                    <View style={styles.badge}>
                        <Ionicons name="time-outline" size={13} color={COLORS.primary} />
                        <Text style={styles.badgeText}>{restaurant.deliveryTimeMinutes} min</Text>
                    </View>

                    <View style={styles.dot} />

                    <View style={styles.badge}>
                        <Ionicons name="bicycle-outline" size={13} color={COLORS.success} />
                        <Text style={[styles.badgeText, { color: COLORS.success }]}>Free Delivery</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.card,
        borderRadius: SIZES.radiusLarge,
        marginBottom: 20,
        ...SHADOWS.medium,
        overflow: 'hidden',
    },
    imageWrapper: {
        position: 'relative',
    },
    image: {
        width: '100%',
        height: 190,
        resizeMode: 'cover',
    },
    ratingBadge: {
        position: 'absolute',
        top: 12,
        right: 12,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.95)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        ...SHADOWS.small,
    },
    ratingText: {
        marginLeft: 4,
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.text,
    },
    details: {
        padding: SIZES.padding,
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 4,
    },
    description: {
        fontSize: 13,
        color: COLORS.textLight,
        marginBottom: 12,
        lineHeight: 18,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    badgeText: {
        fontSize: 12,
        color: COLORS.primary,
        marginLeft: 4,
        fontWeight: '600',
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.textMuted,
        marginHorizontal: 10,
    },
});

export default RestaurantCard;
