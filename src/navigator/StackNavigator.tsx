import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Pantalla1Screens } from '../screens/Pantalla1Screens'

import { Pantalla3Screens } from '../screens/Pantalla3Screens'
import { Pantalla2Screens } from '../screens/Pantalla2Screens '

const Stack = createStackNavigator()

export const StackNavigator = () => {

return(

<Stack.Navigator>

<Stack.Screen
name="Screen1"
component={Pantalla1Screens}
options={{title:'Inicio'}}
/>

<Stack.Screen
name="Screen2"
component={Pantalla2Screens}
options={{title:'Productos'}}
/>

<Stack.Screen
name="Screen3"
component={Pantalla3Screens}
options={{title:'Formulario'}}
/>

</Stack.Navigator>

)

}