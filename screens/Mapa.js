import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function Mapa() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cafeterias em Veneza</Text>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 45.4340,
          longitude: 12.3382,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
        mapType="hybrid"
      >
        <Marker
          title="Caffè Florian"
          description="Uma das cafeterias mais antigas do mundo."
          coordinate={{
            latitude: 45.4340,
            longitude: 12.3382,
          }}
        />
        <Marker
          title="Caffè Quadri"
          description="Cafeteria histórica na Praça de São Marcos."
          coordinate={{
            latitude: 45.4346,
            longitude: 12.3383,
          }}
        />
        <Marker
          title="Torrefazione Cannaregio"
          description="Famosa pela torrefação de café local."
          coordinate={{
            latitude: 45.4443,
            longitude: 12.3276,
          }}
        />
        <Marker
          title="Pasticceria Tonolo"
          description="Uma das pastelarias mais amadas de Veneza."
          coordinate={{
            latitude: 45.4363,
            longitude: 12.3211,
          }}
        />
        <Marker
          title="Caffè del Doge"
          description="Conhecido por seus blends de café de alta qualidade."
          coordinate={{
            latitude: 45.4379,
            longitude: 12.3331,
          }}
        />
        <Marker
          title="Rosa Salva"
          description="Pastelaria histórica com doces tradicionais."
          coordinate={{
            latitude: 45.4369,
            longitude: 12.3364,
          }}
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5DC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: { fontSize: 20, fontWeight: '700', marginBottom: 20 },
  map: { width: '90%', height: '70%' },
});