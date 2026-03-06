import { StyleSheet } from "react-native";
import { PRYMARY_COLOR } from "../commons/constans";

export const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor:PRYMARY_COLOR,
    },

    title: {
        fontSize: 25,
        fontWeight: 'bold',
        marginBottom: 40,
        borderBottomWidth: 3,
        textAlign:`center`,
    },

    button: {
        backgroundColor: '#383e41',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        width: 200,
        alignItems: 'center'
    },

    buttonText: {
        color: PRYMARY_COLOR,
        fontSize: 16,
        fontWeight: 'bold'
    },

    input: {
        borderWidth: 1,
        borderColor: '#22a146',
        borderRadius: 10,
        padding: 10,
        marginTop: 20,
        width: '100%'
    },

    productCard: {
        padding: 15,
        borderBottomWidth: 2,
        borderColor: '#36ddbb'
    },

    totalText: {
        fontSize: 20,
        marginTop: 20,
        fontWeight: 'bold',
        padding:50,
    },
    ButtonFormulario: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 1,
        marginTop: 20,
    },
    botonWrapper: {
        width: 200,

    },

});