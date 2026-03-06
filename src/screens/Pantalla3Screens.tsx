import React, { useState } from 'react'
import { View, Text } from 'react-native'
import { styles } from '../theme/appTheme';
import { InputComponent } from '../components/InputComponent'
import { ButtonComponent } from '../components/ButtonComponent'
import { PRYMARY_COLOR } from '../commons/constans';

export const Pantalla3Screens = () => {

  const [producto, setProducto] = useState('')
  const [precio, setPrecio] = useState('')
  const [cantidad, setCantidad] = useState('')
  const [total, setTotal] = useState(0)

  const calcularTotal = () => {

    const car = [

      {
        name: producto,
        price: Number(precio),
        totalQuantity: Number(cantidad)
      }

    ]

    let totalPago = 0

    car.forEach(item => {
      totalPago += item.price * item.totalQuantity
    })

    setTotal(totalPago)

  }

  const eliminarDatos = () => {

    setProducto('')
    setPrecio('')
    setCantidad('')
    setTotal(0)

  }

  return (

    <View style={{ flex: 1, padding: 20, backgroundColor:PRYMARY_COLOR }}>

      <Text style={styles.title}>
        Formulario de Compra
      </Text>

      <InputComponent
        placeholder="Nombre del producto"
        value={producto}
        onChangeText={setProducto}
      />

      <InputComponent
        placeholder="Precio Unitario"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
      />

      <InputComponent
        placeholder="Cantidad"
        value={cantidad}
        onChangeText={setCantidad}
        keyboardType="numeric"
      />
      
        <View style={styles.ButtonFormulario}>
  <View style={styles.botonWrapper}>
    <ButtonComponent title="Calcular Total" onPress={calcularTotal} />
  </View>
  <View style={styles.botonWrapper}>
    <ButtonComponent title="Limpiar" onPress={eliminarDatos} />
  </View>
</View>
      
      <Text style={styles.totalText}> Total a cancelar: ${total}</Text>

    </View>

  )

}