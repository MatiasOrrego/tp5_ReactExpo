import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../styles/style";

export default function CameraScreen({ onCancel, onSuccess }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [recognizing, setRecognizing] = useState(false);

  useEffect(() => {
    if (!permission?.granted) requestPermission();
  }, [permission]);

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.info}>Comprobando permisos…</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Necesitamos permiso para usar la cámara.</Text>
        <PrimaryButton title="Conceder permiso" onPress={requestPermission} />
        <TouchableOpacity style={styles.linkBtn} onPress={onCancel}>
          <Text style={styles.linkTxt}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const simulateRecognition = async () => {
    setRecognizing(true);
    setTimeout(() => {
      setRecognizing(false);
      onSuccess();
    }, 1500);
  };

  return (
    <View style={styles.cameraContainer}>
      <CameraView style={StyleSheet.absoluteFill} facing="front" />
      <View style={styles.overlay}>
        <Text style={styles.overlayTitle}>Apunta tu rostro</Text>

        {recognizing ? (
          <View style={styles.overlayBlock}>
            <ActivityIndicator size="large" />
            <Text style={styles.info}>Analizando rostro…</Text>
          </View>
        ) : (
          <PrimaryButton title="Iniciar reconocimiento" onPress={simulateRecognition} />
        )}

        <TouchableOpacity style={styles.linkBtn} onPress={onCancel}>
          <Text style={styles.linkTxt}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cameraContainer: { flex: 1, backgroundColor: "black" },
  overlay: {
    position: "absolute", left: 0, right: 0, bottom: 0,
    padding: 16, gap: 10, backgroundColor: "rgba(0,0,0,0.45)",
  },
  overlayTitle: {
    color: colors.text, fontSize: 18, fontWeight: "700", textAlign: "center", marginBottom: 4,
  },
  overlayBlock: { alignItems: "center", gap: 8, paddingVertical: 6 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.bg, padding: 16 },
  info: { color: colors.textMuted, textAlign: "center", marginTop: 6 },
  linkBtn: { alignItems: "center", marginTop: 10 },
  linkTxt: { color: colors.hint, textDecorationLine: "underline" },
});
