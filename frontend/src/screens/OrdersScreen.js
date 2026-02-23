import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    SafeAreaView,
    RefreshControl,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import client from '../api/client';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const STATUS_CONFIG = {
    Pending: { color: COLORS.warning, bg: '#FFF8E1', icon: 'time-outline' },
    Confirmed: { color: '#2196F3', bg: '#E3F2FD', icon: 'checkmark-circle-outline' },
    Preparing: { color: COLORS.secondary, bg: '#FFF3E0', icon: 'flame-outline' },
    OnTheWay: { color: COLORS.primary, bg: '#FFF0EB', icon: 'bicycle-outline' },
    Delivered: { color: COLORS.success, bg: '#E8F5E9', icon: 'checkmark-done-outline' },
};

const OrdersScreen = () => {
    const [orders, setOrders] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await client.get('/orders');
            setOrders(response.data.data.orders);
        } catch (error) {
            console.error(error);
        }
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchOrders();
        setRefreshing(false);
    };

    const renderItem = ({ item }) => {
        const statusCfg = STATUS_CONFIG[item.status] || {
            color: COLORS.textLight,
            bg: COLORS.gray,
            icon: 'ellipse-outline',
        };

        return (
            <View style={styles.card}>
                {/* Card Header */}
                <View style={styles.cardHeader}>
                    <View style={styles.restaurantRow}>
                        <View style={styles.restaurantIconCircle}>
                            <Ionicons name="restaurant-outline" size={18} color={COLORS.primary} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.restaurantName}>{item.restaurant.name}</Text>
                            <Text style={styles.date}>
                                {new Date(item.createdAt).toLocaleDateString('en-US', {
                                    weekday: 'short',
                                    month: 'short',
                                    day: 'numeric',
                                })}
                            </Text>
                        </View>
                    </View>

                    {/* Status Badge */}
                    <View style={[styles.statusBadge, { backgroundColor: statusCfg.bg }]}>
                        <Ionicons name={statusCfg.icon} size={13} color={statusCfg.color} />
                        <Text style={[styles.statusText, { color: statusCfg.color }]}>
                            {item.status}
                        </Text>
                    </View>
                </View>

                <View style={styles.divider} />

                {/* Footer */}
                <View style={styles.cardFooter}>
                    <View style={styles.footerLeft}>
                        <Ionicons name="receipt-outline" size={14} color={COLORS.textLight} />
                        <Text style={styles.orderId} numberOfLines={1}>
                            #{String(item.id).slice(-8).toUpperCase()}
                        </Text>
                    </View>
                    <Text style={styles.totalValue}>
                        {parseFloat(item.totalAmount).toFixed(2)} DH
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>My Orders</Text>
                <TouchableOpacity onPress={onRefresh} style={styles.refreshBtn}>
                    <Ionicons name="refresh-outline" size={20} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={orders}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={COLORS.primary}
                        colors={[COLORS.primary]}
                    />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <View style={styles.emptyIconCircle}>
                            <Ionicons name="receipt-outline" size={48} color={COLORS.textMuted} />
                        </View>
                        <Text style={styles.emptyTitle}>No orders yet</Text>
                        <Text style={styles.emptySubtitle}>Your order history will appear here</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.gray,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SIZES.padding,
        paddingVertical: 16,
        backgroundColor: COLORS.light,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: COLORS.text,
    },
    refreshBtn: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#FFF0EB',
        justifyContent: 'center',
        alignItems: 'center',
    },
    list: {
        padding: SIZES.padding,
        paddingBottom: 30,
    },
    card: {
        backgroundColor: COLORS.light,
        borderRadius: SIZES.radiusLarge,
        padding: 16,
        marginBottom: 14,
        ...SHADOWS.small,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    restaurantRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 10,
    },
    restaurantIconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFF0EB',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    restaurantName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 2,
    },
    date: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '700',
        marginLeft: 4,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.gray,
        marginBottom: 12,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    footerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 12,
    },
    orderId: {
        fontSize: 12,
        color: COLORS.textLight,
        marginLeft: 5,
        flex: 1,
    },
    totalValue: {
        fontSize: 17,
        fontWeight: '800',
        color: COLORS.primary,
    },
    emptyContainer: {
        alignItems: 'center',
        paddingTop: 60,
    },
    emptyIconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.grayDark,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        color: COLORS.textLight,
        textAlign: 'center',
    },
});

export default OrdersScreen;
