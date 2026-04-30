import * as React from 'react';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { JSX } from 'react/jsx-runtime';
import { Colors } from '../styles/Color';
import { PanGestureHandler } from 'react-native-gesture-handler';

export default function Game():JSX.Element {
   
    const handleGesture = (event: any) => {
        const { translationX , translationY } = event.nativeEvent;
        console.log(translationX,translationY);
    };

    return (  
        <PanGestureHandler onGestureEvent={handleGesture}>
            <SafeAreaView style={styles.container}></SafeAreaView>
        </PanGestureHandler>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primary
    },
});