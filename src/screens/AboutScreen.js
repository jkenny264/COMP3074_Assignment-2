import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
    Pressable
} from 'react-native';


export default function HomeScreen({ navigation }) {
    return (
        <Pressable>
            <Text> {"Student Name: John Kenny"}</Text>
            <Text> {"Student Number: 101577733"}</Text>
        </Pressable>
    );
}


const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    message: {
        marginTop: 12,
    },
    error: {
        color: '#b00020',
        textAlign: 'center',
    },
});