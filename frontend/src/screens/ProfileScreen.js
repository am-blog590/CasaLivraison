import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { logout } from '../redux/authSlice';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const InfoRow = ({ icon, label, value }) => (
    <View style={styles.infoRow}>
        <View style={styles.infoIconCircle}>
            <Ionicons name={icon} size={18} color={COLORS.primary} />
        </View>
        <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>{label}</Text>
            <Text style={styles.infoValue}>{value || 'N/A'}</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
    </View>
);

const ProfileScreen = () => {
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
    };

    // Generate initials for avatar
    const initials = user?.name
        ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
        : '?';

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                </View>

                {/* Avatar Section */}
                <View style={styles.avatarSection}>
                    <View style={styles.avatarCircle}>
                        <Text style={styles.avatarText}>{initials}</Text>
                    </View>
                    <Text style={styles.userName}>{user?.name}</Text>
                    <Text style={styles.userEmail}>{user?.email}</Text>
                    <View style={styles.memberBadge}>
                        <Ionicons name="shield-checkmark-outline" size={13} color={COLORS.primary} />
                        <Text style={styles.memberText}>Verified Member</Text>
                    </View>
                </View>

                {/* Info Card */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Account Details</Text>
                    <InfoRow icon="person-outline" label="Full Name" value={user?.name} />
                    <View style={styles.separator} />
                    <InfoRow icon="mail-outline" label="Email Address" value={user?.email} />
                    <View style={styles.separator} />
                    <InfoRow icon="call-outline" label="Phone Number" value={user?.phone} />
                </View>

                {/* Settings Card */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Preferences</Text>
                    <View style={styles.infoRow}>
                        <View style={styles.infoIconCircle}>
                            <Ionicons name="notifications-outline" size={18} color={COLORS.primary} />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Notifications</Text>
                            <Text style={styles.infoValue}>Enabled</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
                    </View>
                    <View style={styles.separator} />
                    <View style={styles.infoRow}>
                        <View style={styles.infoIconCircle}>
                            <Ionicons name="location-outline" size={18} color={COLORS.primary} />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Saved Addresses</Text>
                            <Text style={styles.infoValue}>Manage</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
                    </View>
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
                    <Ionicons name="log-out-outline" size={20} color={COLORS.danger} />
                    <Text style={styles.logoutText}>Sign Out</Text>
                </TouchableOpacity>

                <Text style={styles.version}>CasaLivraison v1.0.0</Text>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.gray,
    },
    header: {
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
    avatarSection: {
        alignItems: 'center',
        paddingVertical: 30,
        backgroundColor: COLORS.light,
        marginBottom: 16,
    },
    avatarCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 14,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.light,
    },
    userName: {
        fontSize: 22,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 14,
        color: COLORS.textLight,
        marginBottom: 10,
    },
    memberBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF0EB',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20,
    },
    memberText: {
        fontSize: 12,
        color: COLORS.primary,
        fontWeight: '700',
        marginLeft: 5,
    },
    card: {
        backgroundColor: COLORS.light,
        borderRadius: SIZES.radiusLarge,
        marginHorizontal: SIZES.padding,
        marginBottom: 16,
        padding: 16,
        ...SHADOWS.small,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.textLight,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        marginBottom: 14,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
    },
    infoIconCircle: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#FFF0EB',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    infoContent: {
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        color: COLORS.textLight,
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 15,
        color: COLORS.text,
        fontWeight: '600',
    },
    separator: {
        height: 1,
        backgroundColor: COLORS.gray,
        marginVertical: 10,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: SIZES.padding,
        marginBottom: 16,
        paddingVertical: 16,
        borderRadius: SIZES.radius,
        backgroundColor: '#FFF0F0',
        borderWidth: 1.5,
        borderColor: '#FFCDD2',
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.danger,
        marginLeft: 8,
    },
    version: {
        textAlign: 'center',
        fontSize: 12,
        color: COLORS.textMuted,
        marginBottom: 30,
    },
});

export default ProfileScreen;
