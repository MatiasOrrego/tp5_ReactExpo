import React, {useState} from "react";
import {View, Text, FlatList, Pressable, Alert, ActivityIndicator, TextInput} from "react-native";
import { BarCodeScanner } from 'expo-barcode-scanner';
import { styles } from '../theme/theme';


export default function Productos() {
  const [hasPermission, setHasPermission] = useState(null);
  const [productos, setProductos] = useState([]);
  const [scanning, setScanning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [editNombre, setEditNombre] = useState('');

  //Solicita permisos de camara
  React.useEffect(() => {
    BarCodeScanner.requestPermissionsAsync().then(({status}) => {
      setHasPermission(status === 'granted');
    });
  }, []);

  // Maneja el escaneo del codigo de barras
  const handleBarCodeScanned = ({type, data}) => {
    setScanning(false);
    setLoading(true);
    //Simula agregar un producto
    setTimeout(() => {
      setProductos([...productos, {codigo: data, nombre: `Producto ${data}`}]);
      setLoading(false);
      Alert.alert('Producto agregado', `Se agregó el producto con ID: ${data}`);
    }, 1000);
  };

  // Modificar producto
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditNombre(productos[index].nombre);
  };

  const handleSaveEdit = () => {
    const nuevos = [...productos];
    nuevos[editIndex].nombre = editNombre;
    setProductos(nuevos);
    setEditIndex(null);
    setEditNombre('');
    Alert.alert('Éxito', 'Producto modificado');
  };

  //Eliminar producto
  const handleDelete = (index) => {
    Alert.alert('Confirmar', '¿Eliminar este producto?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => {
        const nuevos = productos.filter((_, i) => i !== index);
        setProductos(nuevos);
        Alert.alert('Éxito', 'Producto eliminado');
      } }
    ]);
  };

  if (hasPermission === null) {
    return <ActivityIndicator style={styles.container} color="#b71c1c" />;
  }
  if (hasPermission === false) {
    return <View style={styles.container}><Text style={styles.text}>Sin permiso de cámara</Text></View>;
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.text, styles.accentText, { fontSize: 22, marginBottom: 10 }]}>Gestión de Productos</Text>
      {scanning ? (
        <BarCodeScanner
          onBarCodeScanned={handleBarCodeScanned}
          style={{ flex: 1, width: '100%' }}
        />
      ) : (
        <>
          <Pressable style={styles.button} onPress={() => setScanning(true)}>
            <Text style={styles.buttonText}>Agregar producto por escaneo</Text>
          </Pressable>
          {loading && <ActivityIndicator color="#b71c1c" style={{ marginVertical: 10 }} />}
          <FlatList
            data={productos}
            keyExtractor={(item, idx) => item.codigo + idx}
            renderItem={({ item, index }) => (
              <View style={styles.card}>
                {editIndex === index ? (
                  <>
                    <TextInput
                      value={editNombre}
                      onChangeText={setEditNombre}
                      style={[styles.text, { backgroundColor: '#222', color: '#fff', marginBottom: 8, padding: 8, borderRadius: 6 }]}
                    />
                    <Pressable style={styles.button} onPress={handleSaveEdit}>
                      <Text style={styles.buttonText}>Guardar</Text>
                    </Pressable>
                  </>
                ) : (
                  <>
                    <Text style={styles.text}>Código: {item.codigo}</Text>
                    <Text style={styles.text}>Nombre: {item.nombre}</Text>
                    <View style={{ flexDirection: 'row', marginTop: 8 }}>
                      <Pressable style={[styles.button, { marginRight: 8 }]} onPress={() => handleEdit(index)}>
                        <Text style={styles.buttonText}>Modificar</Text>
                      </Pressable>
                      <Pressable style={styles.button} onPress={() => handleDelete(index)}>
                        <Text style={styles.buttonText}>Eliminar</Text>
                      </Pressable>
                    </View>
                  </>
                )}
              </View>
            )}
            ListEmptyComponent={<Text style={styles.text}>No hay productos cargados.</Text>}
          />
        </>
      )}
    </View>
  );
}