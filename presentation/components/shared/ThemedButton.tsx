import { Pressable, PressableProps, StyleSheet, Text } from 'react-native'

interface Props extends PressableProps {
    children: string
}

export default function ThemedButton({ children, ...rest }: Props) {
    return (
        <Pressable
            style={({ pressed }) => [
                styles.btnPrimary,
                pressed && styles.btnPressed
            ]}
            {...rest}
        >
            <Text style={styles.btnText}>{children}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    btnPrimary: {
        backgroundColor: '#1E1E1E', // negro elegante
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12, // menos exagerado que 100, más moderno
        margin: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5, // sombra en Android
    },
    btnPressed: {
        backgroundColor: '#333', // efecto al presionar
        transform: [{ scale: 0.97 }], // pequeño "tap feedback"
    },
    btnText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
        letterSpacing: 0.5,
    },
})
