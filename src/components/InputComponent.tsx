import React from 'react'
import { TextInput } from 'react-native'
import { styles } from '../theme/appTheme'

interface Props {
    placeholder: string
    value: string
    onChangeText: (text: string) => void
    keyboardType?: any
}

export const InputComponent = ({
    placeholder,
    value,
    onChangeText,
    keyboardType
}: Props) => {

    return (

        <TextInput
            placeholder={placeholder}
            style={styles.input}
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
        />

    )

}