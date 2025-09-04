import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { colors } from "../styles/style";

export default function PrimaryButton({ title, onPress, disabled }) {
  return (
    <TouchableOpacity style={[styles.btn, disabled && { opacity: 0.7 }]} onPress={onPress} disabled={disabled}>
      <Text style={styles.txt}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  txt: {
    color: colors.primaryText,
    fontWeight: "800",
    fontSize: 16,
  },
});
