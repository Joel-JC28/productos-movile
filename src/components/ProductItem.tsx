import React from 'react'
import { View, Text } from 'react-native'
import { styles } from '../theme/appTheme'

interface Props {
    name: string
    price: number
}

export const ProductItem = ({ name, price }: Props) => {

    return (

        <View style={styles.productCard}>
            <Text>Producto: {name}</Text>
            <Text>Precio: ${price}</Text>
        </View>

    )

}