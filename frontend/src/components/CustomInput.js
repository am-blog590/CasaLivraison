import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

const CustomInput = ({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry,
    keyboardType,
    icon,
    autoCapitalize = 'none',
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View style={[styles.inputContainer, isFocused && styles.inputFocused]}>
                {icon && (
                    <View style={styles.iconLeft}>
                        <Ionicons name={icon} size={18} color={isFocused ? COLORS.primary : COLORS.textLight} />
                    </View>
                )}
                <TextInput
                    style={[styles.input, icon && styles.inputWithIcon]}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    secureTextEntry={secureTextEntry && !showPassword}
                    keyboardType={keyboardType}
                    placeholderTextColor={COLORS.textMuted}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    autoCapitalize={autoCapitalize}
                />
                {secureTextEntry && (
                    <TouchableOpacity
                        style={styles.iconRight}
                        onPress={() => setShowPassword(!showPassword)}
                    >
                        <Ionicons
                            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                            size={18}
                            color={COLORS.textLight}
                        />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontSize: 13,
        color: COLORS.text,
        marginBottom: 8,
        fontWeight: '600',
        letterSpacing: 0.3,
    },
    inputContainer: {
        height: 52,
        backgroundColor: COLORS.gray,
        borderRadius: SIZES.radius,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: 'transparent',
    },
    inputFocused: {
        borderColor: COLORS.primary,
        backgroundColor: '#FFF5F2',
    },
    iconLeft: {
        marginRight: 10,
    },
    iconRight: {
        marginLeft: 10,
        padding: 2,
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: COLORS.text,
    },
    inputWithIcon: {
        paddingLeft: 0,
    },
});

export default CustomInput;
