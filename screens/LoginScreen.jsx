import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../styles/style";

export default function LoginScreen({ onStartFaceLogin, onChangeEmail }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const handleStart = () => {
    onChangeEmail(email);
    onStartFaceLogin();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor={colors.hint}
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        placeholderTextColor={colors.hint}
        secureTextEntry
        value={pass}
        onChangeText={setPass}
      />

      <PrimaryButton title="Usar reconocimiento facial" onPress={handleStart} />

      <Text style={styles.helper}>
        * No hay backend ni validación real. La sesión se simula con la cámara (ejercicio práctico).
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, paddingHorizontal: 22, paddingTop: 80, backgroundColor: colors.bg, gap: 14,
  },
  title: { fontSize: 28, fontWeight: "800", color: colors.text, marginBottom: 12 },
  input: {
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12, color: colors.text,
  },
  helper: { color: colors.hint, fontSize: 12, marginTop: 8 },
});
