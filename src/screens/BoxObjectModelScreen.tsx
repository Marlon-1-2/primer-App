import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export const BoxObjectModelScreen = () => {
  return (
    <View style={styles.container}>
        <Text style={styles.title}>Box Object Model</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'red'
  },
  title:{
    fontSize:20,
    //width:150,
    borderWidth:5,
    padding:10,
    textAlign:'center',
    //marginRight:20,
    //marginLeft:20
    marginHorizontal:20
  }
})
