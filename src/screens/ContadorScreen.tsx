import React, { useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export const ContadorScreen = () => {
    //hook usestate:permite manejar el estado del contador
    const [contador, setContador] = useState<number>(10);
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Contador: {contador}</Text>

            {/* <Button
                title='Enviar'
                color='red'
                onPress={()=>setContador(contador+1)}/>
            <Button
                title='Enviar'
                onPress={()=>setContador(contador-1)}/> */}
            
            <TouchableOpacity 
            onPress={()=>setContador(contador+1)}>
                <Text style={[styles.boton,styles.butonL]}>+1</Text>
            </TouchableOpacity>
            <TouchableOpacity 
            onPress={()=>setContador(contador-1)}
            disabled={contador==0}>
                <Text style={[styles.boton,styles.butonR]}>-1</Text>
            </TouchableOpacity>
            
        </View>
    )
}
//stylessheet: manejar correctamente los estilos en reac native
const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center'
    },
    text:{
        textAlign: 'center',
        fontSize: 30,
        top: -100
    },
    boton:{
        height:60,
        width:60,
        fontSize:40,
        backgroundColor:'silver',
        textAlign:'center',
        borderRadius:50,
        padding:5,
        position:'absolute',
        top:350
        
    },
    butonL:{
        left:15
    },
    butonR:{
        right:15
    }
})
