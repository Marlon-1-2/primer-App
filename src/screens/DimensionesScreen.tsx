import React from 'react'
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

export const DimensionesScreen = () => {

    //hook usewindowDimensions: hook que me permite capturar la dimensio del dispositivo
    const {width,height}= useWindowDimensions();
  return (
    <View>
        <View style={styles.container}>
            <View style={{
                ...styles.boxAzul,
                width:width*0.20}}></View>
            <View style={styles.boxNaranja}></View>
        </View>
        <Text style={styles.text}>W: {width}  -  H:{height}</Text>
    </View>
  )
}

const styles=StyleSheet.create({
    container:{
        width:'100%',
        height:600,
        backgroundColor:'red'
    },
    boxAzul:{
        backgroundColor:'blue',
        //width:'50%',
        height:300
    },
    boxNaranja:{
        backgroundColor:'orange'
    },
    text:{
        fontSize:30,
        fontWeight:'bold'
    }
})
