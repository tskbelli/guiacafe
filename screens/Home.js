import { View, Text, StyleSheet, Image } from 'react-native';
import styles from '../styles';


export default function Home() {
  return (
    <View style={localStyles.container}>
      <View style={localStyles.logoContainer}>
        <Image source={require('../assets/logo.png')} style={localStyles.logo} />
      </View>
      <Text style={localStyles.descricao}>
        Descubra cafeterias autênticas, histórias locais e sabores únicos em cada canto da cidade!
      </Text>
    </View>
  );
}

const localStyles = StyleSheet.create({
  container: { ...styles.container, paddingHorizontal: 20 },
  logoContainer: {
    height: 250,
    width: '100%',
    marginBottom: 20,
    // backgroundColor: '#ccc', // Apenas para visualização
  },
  logo: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  descricao: {
    fontSize: 18,
    textAlign: 'center',
    color: '#5C2E00', // Marrom escuro
    marginHorizontal: 10,
  },
});