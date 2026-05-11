import * as React from 'react';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { JSX } from 'react/jsx-runtime';
import { Colors } from '../styles/Color';
import { PanGestureHandler } from 'react-native-gesture-handler';
import { GestureEventType } from '../types/types';

export default function Game():JSX.Element {
   
    const handleGesture = (event: GestureEventType) => {
        const { translationX , translationY } = event.nativeEvent;
        console.log(translationX,translationY);

        if (Math.abs(translationX) > Math.abs(translationY)) {
            if (translationX > 0){
                //moving right
            } else {
                //moving left
            }
        } else {
            if (translationY > 0) {
                //down
            } else {
                //up
            }
        }
    };

    return (  
        <PanGestureHandler onGestureEvent={handleGesture}>
            <SafeAreaView style={styles.container}>
                <Text style={{color: 'white', fontSize: 20}}>Swipe here to see gesture data in terminal</Text>
            </SafeAreaView>
        </PanGestureHandler>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primary
    },
});