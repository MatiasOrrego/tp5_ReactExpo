import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../styles/style";

export default function HomeScreen({ email, onLogout }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Bienvenido!</Text>
      <Text style={styles.info}>
        Has iniciado sesión {email ? `como ${email}` : "con reconocimiento facial simulado"}.
      </Text>

      <TouchableOpacity style={styles.secondaryBtn} onPress={onLogout}>
        <Text style={styles.secondaryBtnText}>Cerrar sesión</Text>
      </TouchableOpacity>

      <Text style={styles.smallNote}>
        * Esto es una demo sin reconocimiento facial real (solo práctica con la cámara).
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 22, paddingTop: 80, backgroundColor: colors.bg, gap: 14 },
  title: { fontSize: 28, fontWeight: "800", color: colors.text, marginBottom: 12 },
  info: { color: colors.textMuted, textAlign: "center", marginTop: 6 },
  smallNote: { color: colors.hint, fontSize: 12, marginTop: 8, textAlign: "center" },
  secondaryBtn: {
    backgroundColor: colors.buttonAlt, paddingVertical: 12, borderRadius: 12, alignItems: "center",
    marginTop: 12, borderWidth: 1, borderColor: colors.buttonAltBorder,
  },
  secondaryBtnText: { color: colors.text, fontWeight: "700" },
});
