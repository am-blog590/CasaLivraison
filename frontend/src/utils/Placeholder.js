import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Placeholder = ({ name }) => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>{name} Screen</Text>
    </View>
);

export default Placeholder;
