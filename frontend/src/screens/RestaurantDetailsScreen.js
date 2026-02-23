import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    StatusBar,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import client from '../api/client';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { addToCart } from '../redux/cartSlice';

const RestaurantDetailsScreen = ({ route, navigation }) => {
    const { id } = route.params;
    const [restaurant, setRestaurant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [addedItems, setAddedItems] = useState({});
    const dispatch = useDispatch();
    const cartCount = useSelector((state) => state.cart.items.length);

    useEffect(() => {
        fetchDetails();
    }, [id]);

    const fetchDetails = async () => {
        try {
            const response = await client.get(`/restaurants/${id}`);
            setRestaurant(response.data.data.restaurant);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = (item) => {
        dispatch(addToCart({ menuItem: item, quantity: 1, restaurantId: restaurant.id }));
        setAddedItems((prev) => ({ ...prev, [item.id]: true }));
        setTimeout(() => {
            setAddedItems((prev) => ({ ...prev, [item.id]: false }));
        }, 1500);
    };

    if (loading || !restaurant) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Loading menu...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Hero Image */}
                <View style={styles.heroWrapper}>
                    <Image source={{ uri: restaurant.imageUrl }} style={styles.heroImage} />
                    <View style={styles.heroOverlay} />

                    {/* Back Button */}
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="arrow-back" size={22} color={COLORS.text} />
                    </TouchableOpacity>

                    {/* Cart Button */}
                    <TouchableOpacity
                        style={styles.cartButton}
                        onPress={() => navigation.navigate('Cart')}
                    >
                        <Ionicons name="cart-outline" size={22} color={COLORS.text} />
                        {cartCount > 0 && (
                            <View style={styles.cartBadge}>
                                <Text style={styles.cartBadgeText}>{cartCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Content Card */}
                <View style={styles.content}>
                    {/* Restaurant Info */}
                    <Text style={styles.name}>{restaurant.name}</Text>
                    <Text style={styles.description}>{restaurant.description}</Text>

                    {/* Stats Row */}
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Ionicons name="star" size={16} color={COLORS.warning} />
                            <Text style={styles.statText}>{restaurant.rating}</Text>
                            <Text style={styles.statLabel}>Rating</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Ionicons name="time-outline" size={16} color={COLORS.primary} />
                            <Text style={styles.statText}>{restaurant.deliveryTimeMinutes}</Text>
                            <Text style={styles.statLabel}>Min</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Ionicons name="bicycle-outline" size={16} color={COLORS.success} />
                            <Text style={[styles.statText, { color: COLORS.success }]}>Free</Text>
                            <Text style={styles.statLabel}>Delivery</Text>
                        </View>
                    </View>

                    {/* Menu Section */}
                    <Text style={styles.menuTitle}>Menu</Text>

                    {restaurant.menuItems?.map((item) => (
                        <View key={item.id} style={styles.menuItem}>
                            <View style={styles.itemInfo}>
                                <Text style={styles.itemName}>{item.name}</Text>
                                <Text style={styles.itemDesc} numberOfLines={2}>
                                    {item.description}
                                </Text>
                                <Text style={styles.itemPrice}>{item.price} DH</Text>
                            </View>

                            <View style={styles.itemRight}>
                                {item.imageUrl && (
                                    <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />
                                )}
                                <TouchableOpacity
                                    style={[
                                        styles.addButton,
                                        addedItems[item.id] && styles.addButtonSuccess,
                                    ]}
                                    onPress={() => handleAddToCart(item)}
                                    activeOpacity={0.85}
                                >
                                    <Ionicons
                                        name={addedItems[item.id] ? 'checkmark' : 'add'}
                                        size={20}
                                        color={COLORS.light}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}

                    <View style={{ height: 30 }} />
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.light,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.light,
    },
    loadingText: {
        marginTop: 12,
        color: COLORS.textLight,
        fontSize: 14,
    },
    heroWrapper: {
        position: 'relative',
    },
    heroImage: {
        width: '100%',
        height: 280,
        resizeMode: 'cover',
    },
    heroOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 100,
        backgroundColor: 'rgba(0,0,0,0.15)',
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        width: 42,
        height: 42,
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: 21,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.small,
    },
    cartButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        width: 42,
        height: 42,
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: 21,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.small,
    },
    cartBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cartBadgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: COLORS.light,
    },
    content: {
        backgroundColor: COLORS.light,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        marginTop: -28,
        padding: SIZES.padding,
    },
    name: {
        fontSize: 26,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 6,
        letterSpacing: -0.3,
    },
    description: {
        fontSize: 14,
        color: COLORS.textLight,
        lineHeight: 20,
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: COLORS.gray,
        borderRadius: SIZES.radius,
        padding: 14,
        marginBottom: 24,
        alignItems: 'center',
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statText: {
        fontSize: 16,
        fontWeight: '800',
        color: COLORS.text,
        marginTop: 4,
    },
    statLabel: {
        fontSize: 11,
        color: COLORS.textLight,
        marginTop: 2,
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: COLORS.border,
    },
    menuTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 16,
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray,
    },
    itemInfo: {
        flex: 1,
        paddingRight: 12,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 4,
    },
    itemDesc: {
        fontSize: 13,
        color: COLORS.textLight,
        lineHeight: 18,
        marginBottom: 8,
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: '800',
        color: COLORS.primary,
    },
    itemRight: {
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    itemImage: {
        width: 85,
        height: 85,
        borderRadius: SIZES.radius,
        marginBottom: 10,
    },
    addButton: {
        width: 36,
        height: 36,
        backgroundColor: COLORS.primary,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.large,
    },
    addButtonSuccess: {
        backgroundColor: COLORS.success,
    },
});

export default RestaurantDetailsScreen;
