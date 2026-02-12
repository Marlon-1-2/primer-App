import React from 'react'
//import { HomeMundoScreen } from './src/screens/HomeMundoScreen';
//import { ContadorScreen } from './src/screens/ContadorScreen';
//import { BoxObjectModelScreen } from './src/screens/BoxObjectModelScreen';

import { SafeAreaView } from 'react-native-safe-area-context';
//import { BoxObjectModelScreen } from './src/screens/BoxObjectModelScreen';
//import { DimensionesScreen } from './src/screens/DimensionesScreen';
import { PositionRelativeScreen } from './src/screens/PositionRelativeScreen';
import { PositionAbsoluteScreen } from './src/screens/PositionAbsoluteScreen';
import { FlexScreen } from './src/screens/FlexScreen';


export const App = () => {
  return (
  <SafeAreaView style={{flex:1}}>
   {/* <HomeMundoScreen/> */}
   {/* <ContadorScreen/> */}
    {/* <BoxObjectModelScreen /> */}
    {/* <DimensionesScreen/> */}
    {/* <PositionRelativeScreen/> */}
    {/* <PositionAbsoluteScreen/> */}
    <FlexScreen/>
   </SafeAreaView>
  )
}
export default App;
