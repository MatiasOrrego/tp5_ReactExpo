export const colors = {
  background: '#181818', // fondo oscuro
  text: '#fff',         // texto blanco
  accent: '#b71c1c',    // rojo/bordó
  card: '#222',         // tarjetas y elementos
  border: '#b71c1c',    // bordes
};

export const styles = {
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    borderColor: colors.border,
    borderWidth: 1,
  },
  text: {
    color: colors.text,
    fontSize: 16,
  },
  accentText: {
    color: colors.accent,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: colors.accent,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonText: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 16,
  },
};
