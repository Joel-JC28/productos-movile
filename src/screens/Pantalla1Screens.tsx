import React from 'react'
import { View, Text } from 'react-native'
import { styles } from '../theme/appTheme'
import { StackScreenProps } from '@react-navigation/stack'
import { ButtonComponent } from '../components/ButtonComponent'

interface Props extends StackScreenProps<any, any> { }

export const Pantalla1Screens = ({ navigation }: Props) => {

    return (

        <View style={styles.container}>

            <Text style={styles.title}>
                MENÚ PRINCIPAL
            </Text>

            <ButtonComponent
                title="Ver Productos"
                onPress={() => navigation.navigate('Screen2')}
            />

            <ButtonComponent
                title="Formulario Compra"
                onPress={() => navigation.navigate('Screen3')}
            />

        </View>

    )

}