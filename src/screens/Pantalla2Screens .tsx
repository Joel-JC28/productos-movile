import React from 'react'
import { View, Text, FlatList } from 'react-native'
import { styles } from '../theme/appTheme'
import { ProductItem } from '../components/ProductItem'
import { PRYMARY_COLOR } from '../commons/constans';

const products = [

  { name: 'mouse', price: 50, totalQuantity: 1, },
  { name: 'laptop', price: 1500, totalQuantity: 1 },
  { name: 'teclado', price: 80, totalQuantity: 1 },
  { name: 'monitor', price: 120, totalQuantity: 1 }

]

export const Pantalla2Screens = () => {

  const totalPago = () => {

    let total = 0

    products.forEach(item => {
      total += item.price * item.totalQuantity
    })

    return total

  }

  return (

    <View style={{ flex: 1, padding: 20, backgroundColor:PRYMARY_COLOR }}>

      <Text style={styles.title}>
        Lista de Productos
      </Text>

      <FlatList
        data={products}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <ProductItem
            name={item.name}
            price={item.price}
          />
        )}
      />

      <Text style={styles.totalText}>
        TOTAL A PAGAR: ${totalPago()}
      </Text>

    </View>

  )

}