import { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { styles, colors } from '../theme/theme';
import { useRouter } from 'expo-router';

export default function CuilScreen() {
    const [cuil, setCuil] = useState('');
    const router = useRouter();

    const handleContinue = () => {
        if (!cuil || cuil.length < 8) {
            Alert.alert('Error', 'Por favor ingrese un CUIL válido');
            return;
        }
        router.push(`/camara?mode=register&cuil=${encodeURIComponent(cuil)}`);
    };

    return (
        <View style={styles.container}>
            <Text style={[styles.text, styles.accentText, { fontSize: 24, marginBottom: 10, textAlign: 'center' }]}>Registro de Usuario</Text>
            <Text style={[styles.text, { fontSize: 16, marginBottom: 20, textAlign: 'center', color: colors.text }]}>Ingrese su CUIL</Text>
            <TextInput
                style={{ backgroundColor: colors.card, color: colors.text, padding: 15, borderRadius: 8, marginBottom: 20, borderWidth: 1, borderColor: colors.border }}
                placeholder="Ej: 20123456789"
                placeholderTextColor={colors.text}
                value={cuil}
                onChangeText={setCuil}
                keyboardType="numeric"
                maxLength={11}
            />
            <Pressable 
                style={[styles.button, (!cuil || cuil.length < 8) && { opacity: 0.5 }]}
                onPress={handleContinue}
                disabled={!cuil || cuil.length < 8}
            >
                <Text style={styles.buttonText}>Continuar</Text>
            </Pressable>
        </View>
    );
}

// ...estilos ahora importados desde theme.js