import React from 'react'
import { StyleSheet, View } from 'react-native'

export const PositionAbsoluteScreen = () => {
  return (
    <View style={styles.container}>
            <View style={styles.boxblu}></View>
            <View style={styles.boxorange}></View>
        </View>
  )
}

const styles= StyleSheet.create({
    container:{
        //flex:1,
        width:300,
        height:300,
        backgroundColor:'#4f9715',
        //justifyContent:'center',
        //alignItems:'center'
    },
    boxblu:{
        width:100,
        height:100,
        backgroundColor:'#1a54f3',
        borderWidth:10,
        borderColor:'silver',
        position:'absolute',
        //top:0
        right:0
    },
    boxorange:{
        width:100,
        height:100,
        backgroundColor:'#f3571a',
        borderWidth:10,
        borderColor:'silver',
        position:'absolute',
        bottom:0,
        right:0
    }
})
