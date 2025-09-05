import { View, Text, Image } from 'react-native';
import { styles, colors } from './theme';
import { useLocalSearchParams, router } from 'expo-router';

export default function Dashboard() {
    const { cuil } = useLocalSearchParams();
    
    // In a real app, you would fetch user data based on the CUIL
    const userData = {
        name: 'Usuario Ejemplo',
        cuil: cuil || 'Sin CUIL',
        role: 'Administrador',
        lastLogin: new Date().toLocaleDateString(),
        // Add more user data as needed
    };

    return (
        <View style={styles.container}>
            <View style={[styles.card, { alignItems: 'center', marginTop: 40, marginBottom: 30 }]}> 
                <View style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: colors.card, justifyContent: 'center', alignItems: 'center', marginBottom: 15, overflow: 'hidden', borderWidth: 2, borderColor: colors.accent }}>
                    <Image 
                        source={{ uri: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(userData.name) }}
                        style={{ width: '100%', height: '100%' }}
                    />
                </View>
                <Text style={styles.text}>¡Bienvenido de vuelta!</Text>
                <Text style={[styles.text, styles.accentText, { fontSize: 24 }]}>{userData.name}</Text>
                <Text style={styles.text}>CUIL: {userData.cuil}</Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 }}>
                <View style={[styles.card, { width: '48%', alignItems: 'center' }]}> 
                    <Text style={[styles.text, styles.accentText, { fontSize: 28 }]}>12</Text>
                    <Text style={styles.text}>Tareas pendientes</Text>
                </View>
                <View style={[styles.card, { width: '48%', alignItems: 'center' }]}> 
                    <Text style={[styles.text, styles.accentText, { fontSize: 28 }]}>5</Text>
                    <Text style={styles.text}>Mensajes nuevos</Text>
                </View>
            </View>

            <View style={styles.card}>
                <Text style={[styles.text, styles.accentText, { fontSize: 18, marginBottom: 15 }]}>Acciones rápidas</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                    <View style={{ width: '48%', padding: 15, backgroundColor: colors.background, borderRadius: 10, alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: colors.accent }}>
                        <Text style={{ fontSize: 24, marginBottom: 8 }}>�</Text>
                        <Text style={styles.text}>Mis tareas</Text>
                    </View>
                    <View style={{ width: '48%', padding: 15, backgroundColor: colors.background, borderRadius: 10, alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: colors.accent }}>
                        <Text style={{ fontSize: 24, marginBottom: 8 }}>�</Text>
                        <Text style={styles.text}>Estadísticas</Text>
                    </View>
                    <View style={{ width: '48%', padding: 15, backgroundColor: colors.background, borderRadius: 10, alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: colors.accent }}>
                        <Text style={{ fontSize: 24, marginBottom: 8 }}>⚙️</Text>
                        <Text style={styles.text}>Configuración</Text>
                    </View>
                    <View style={{ width: '48%', padding: 15, backgroundColor: colors.background, borderRadius: 10, alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: colors.accent }}>
                        <Text style={{ fontSize: 24, marginBottom: 8 }}>👥</Text>
                        <Text style={styles.text}>Equipo</Text>
                    </View>
                </View>
            </View>

            <View style={{ alignItems: 'center', marginTop: 'auto', padding: 10 }}>
                <Text style={[styles.text, { color: colors.accent, fontSize: 12 }]}>Último inicio: {userData.lastLogin}</Text>
            </View>
        </View>
    );
}

// ...estilos ahora importados desde theme.js
