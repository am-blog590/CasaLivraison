import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    SafeAreaView,
    Alert,
    TouchableOpacity,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { removeFromCart, clearCart } from '../redux/cartSlice';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import client from '../api/client';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const CartScreen = ({ navigation }) => {
    const { items, totalAmount, restaurantId } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(false);

    const handlePlaceOrder = async () => {
        if (items.length === 0) return;
        if (!address) {
            Alert.alert('Missing Info', 'Please enter a delivery address');
            return;
        }

        setLoading(true);
        try {
            const orderItems = items.map((item) => ({
                menuItemId: item.menuItem.id,
                quantity: item.quantity,
            }));

            const response = await client.post('/orders', {
                restaurantId,
                items: orderItems,
                deliveryAddress: address,
            });

            Alert.alert('Order Placed! 🎉', 'Your order is on its way!', [
                {
                    text: 'Track Order',
                    onPress: () => {
                        dispatch(clearCart());
                        navigation.navigate('Orders');
                    },
                },
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to place order. Please try again.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.itemRow}>
            <View style={styles.quantityBadge}>
                <Text style={styles.quantityText}>{item.quantity}x</Text>
            </View>
            <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.menuItem.name}</Text>
                <Text style={styles.itemPrice}>{(item.price * item.quantity).toFixed(2)} DH</Text>
            </View>
            <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => dispatch(removeFromCart({ menuItemId: item.menuItem.id }))}
            >
                <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Cart</Text>
                {items.length > 0 && (
                    <TouchableOpacity onPress={() => dispatch(clearCart())}>
                        <Text style={styles.clearText}>Clear all</Text>
                    </TouchableOpacity>
                )}
            </View>

            {items.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <View style={styles.emptyIconCircle}>
                        <Ionicons name="cart-outline" size={48} color={COLORS.textMuted} />
                    </View>
                    <Text style={styles.emptyTitle}>Your cart is empty</Text>
                    <Text style={styles.emptySubtitle}>Add items from a restaurant to get started</Text>
                    <TouchableOpacity
                        style={styles.browseBtn}
                        onPress={() => navigation.navigate('Home')}
                    >
                        <Text style={styles.browseBtnText}>Browse Restaurants</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.content}>
                    <FlatList
                        data={items}
                        keyExtractor={(item) => item.menuItem.id.toString()}
                        renderItem={renderItem}
                        contentContainerStyle={styles.list}
                        showsVerticalScrollIndicator={false}
                    />

                    <View style={styles.footer}>
                        <View style={styles.summaryCard}>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Subtotal</Text>
                                <Text style={styles.summaryValue}>{totalAmount.toFixed(2)} DH</Text>
                            </View>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Delivery Fee</Text>
                                <Text style={styles.summaryValue}>15.00 DH</Text>
                            </View>
                            <View style={styles.divider} />
                            <View style={styles.summaryRow}>
                                <Text style={styles.totalLabel}>Total</Text>
                                <Text style={styles.totalValue}>{(totalAmount + 15).toFixed(2)} DH</Text>
                            </View>
                        </View>

                        <CustomInput
                            placeholder="📍 Enter delivery address..."
                            value={address}
                            onChangeText={setAddress}
                            icon="location-outline"
                        />

                        <CustomButton
                            title={`Place Order • ${(totalAmount + 15).toFixed(2)} DH`}
                            onPress={handlePlaceOrder}
                            isLoading={loading}
                        />
                    </View>
                </View>
            )}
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
    headerTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: COLORS.text,
    },
    clearText: {
        fontSize: 13,
        color: COLORS.danger,
        fontWeight: '600',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SIZES.padding,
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
        marginBottom: 24,
    },
    browseBtn: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 28,
        paddingVertical: 14,
        borderRadius: SIZES.radius,
        ...SHADOWS.large,
    },
    browseBtnText: {
        color: COLORS.light,
        fontWeight: '700',
        fontSize: 15,
    },
    content: {
        flex: 1,
    },
    list: {
        padding: SIZES.padding,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.light,
        padding: 14,
        borderRadius: SIZES.radius,
        marginBottom: 10,
        ...SHADOWS.small,
    },
    quantityBadge: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFF0EB',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    quantityText: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.primary,
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.text,
    },
    itemPrice: {
        fontSize: 13,
        color: COLORS.textLight,
        marginTop: 3,
    },
    removeBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFF0F0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    footer: {
        backgroundColor: COLORS.light,
        padding: SIZES.padding,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        ...SHADOWS.medium,
    },
    summaryCard: {
        backgroundColor: COLORS.gray,
        borderRadius: SIZES.radius,
        padding: 14,
        marginBottom: 14,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    summaryLabel: {
        fontSize: 14,
        color: COLORS.textLight,
    },
    summaryValue: {
        fontSize: 14,
        color: COLORS.text,
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 8,
    },
    totalLabel: {
        fontSize: 17,
        fontWeight: '800',
        color: COLORS.text,
    },
    totalValue: {
        fontSize: 17,
        fontWeight: '800',
        color: COLORS.primary,
    },
});

export default CartScreen;
