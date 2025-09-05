import { View, Text, Image, Pressable } from 'react-native';
import { styles, colors } from '../theme/theme';
import { useLocalSearchParams, router } from 'expo-router';


export default function Dashboard() {
    const { cuil } = useLocalSearchParams();
    const userData = {
        name: 'Usuario Ejemplo',
        cuil: cuil || 'Sin CUIL',
        role: 'Administrador',
        lastLogin: new Date().toLocaleDateString(),
    };

    return (
        <View style={[styles.container, { padding: 18 }]}>
            {/* Avatar y bienvenida minimalista */}
            <View style={{ alignItems: 'center', marginTop: 30, marginBottom: 18 }}>
                <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: colors.card, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderWidth: 2, borderColor: colors.accent }}>
                    <Image 
                        source={{ uri: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(userData.name) }}
                        style={{ width: '100%', height: '100%' }}
                    />
                </View>
                <Text style={[styles.text, { fontSize: 18, marginTop: 8 }]}>¡Bienvenido!</Text>
                <Text style={[styles.text, styles.accentText, { fontSize: 22 }]}>{userData.name}</Text>
                <Text style={[styles.text, { fontSize: 14, marginTop: 2 }]}>CUIL: {userData.cuil}</Text>
            </View>

            {/* Botones en 2 columnas, minimalistas */}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 18 }}>
                <Pressable style={{ width: '48%', padding: 18, backgroundColor: colors.card, borderRadius: 14, alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: colors.accent }} onPress={() => router.push('/productos')}>
                    <Text style={{ fontSize: 28, marginBottom: 6, color: colors.accent }}>�</Text>
                    <Text style={[styles.text, styles.accentText, { fontSize: 16 }]}>Productos</Text>
                </Pressable>
                <Pressable style={{ width: '48%', padding: 18, backgroundColor: colors.card, borderRadius: 14, alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: colors.accent }}>
                    <Text style={{ fontSize: 28, marginBottom: 6, color: colors.accent }}>�</Text>
                    <Text style={[styles.text, { fontSize: 16 }]}>Tareas</Text>
                </Pressable>
                <Pressable style={{ width: '48%', padding: 18, backgroundColor: colors.card, borderRadius: 14, alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: colors.accent }}>
                    <Text style={{ fontSize: 28, marginBottom: 6, color: colors.accent }}>📊</Text>
                    <Text style={[styles.text, { fontSize: 16 }]}>Estadísticas</Text>
                </Pressable>
                <Pressable style={{ width: '48%', padding: 18, backgroundColor: colors.card, borderRadius: 14, alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: colors.accent }}>
                    <Text style={{ fontSize: 28, marginBottom: 6, color: colors.accent }}>⚙️</Text>
                    <Text style={[styles.text, { fontSize: 16 }]}>Configuración</Text>
                </Pressable>
            </View>

            {/* Último inicio */}
            <View style={{ alignItems: 'center', marginTop: 10 }}>
                <Text style={[styles.text, { color: colors.accent, fontSize: 12 }]}>Último inicio: {userData.lastLogin}</Text>
            </View>
        </View>
    );
}
