import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const CustomButton = ({ title, onPress, isLoading, type = 'primary', icon }) => {
    const isPrimary = type === 'primary';

    return (
        <TouchableOpacity
            style={[
                styles.container,
                isPrimary ? styles.primaryButton : styles.secondaryButton,
                isLoading && styles.disabled,
            ]}
            onPress={onPress}
            disabled={isLoading}
            activeOpacity={0.85}
        >
            {isLoading ? (
                <ActivityIndicator color={isPrimary ? COLORS.light : COLORS.primary} size="small" />
            ) : (
                <View style={styles.content}>
                    {icon && <View style={styles.iconWrapper}>{icon}</View>}
                    <Text style={[styles.text, { color: isPrimary ? COLORS.light : COLORS.primary }]}>
                        {title}
                    </Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 54,
        borderRadius: SIZES.radius,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 8,
    },
    primaryButton: {
        backgroundColor: COLORS.primary,
        ...SHADOWS.large,
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: COLORS.primary,
    },
    disabled: {
        opacity: 0.6,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconWrapper: {
        marginRight: 8,
    },
    text: {
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
});

export default CustomButton;
