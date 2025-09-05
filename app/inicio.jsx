import { View, Text, Pressable } from 'react-native';
import { styles } from './theme';
import { useRouter } from 'expo-router';
import { getData } from '../utils/storage';
import { useEffect, useState } from 'react';

export default function Inicio() {
    const router = useRouter();
    const [hasRegisteredFace, setHasRegisteredFace] = useState(false);

    useEffect(() => {
        checkFaceRegistration();
    }, []);

    const checkFaceRegistration = async () => {
        const registered = await getData('hasRegisteredFace');
        setHasRegisteredFace(registered === 'true');
    };

    return (
        <View style={styles.container}>
            <Text style={[styles.text, styles.accentText, { fontSize: 24, marginBottom: 30 }]}>Bienvenido</Text>
            <View style={{ width: '100%', maxWidth: 300, gap: 15 }}>
                <Pressable 
                    style={styles.button}
                    onPress={() => router.push('/cuil')}
                >
                    <Text style={styles.buttonText}>Registrarme</Text>
                </Pressable>
                <Pressable 
                    style={styles.button}
                    onPress={() => router.push('/login-cuil')}
                >
                    <Text style={styles.buttonText}>Reconocerme</Text>
                </Pressable>
            </View>
        </View>
    );
}

// ...estilos ahora importados desde theme.js