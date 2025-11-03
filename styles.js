import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5DC', // Bege, igual ao fundo do Mapa
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 20
  },
  botao: {
    backgroundColor: '#8B4513', // Marrom (SaddleBrown)
    borderColor: '#5C2E00', // Marrom escuro
    borderWidth: 2,
    borderRadius: 10,
    padding: 10
  }, 
  botaoTexto: {
    fontSize: 15,
    color: '#fff',
    fontWeight: 700
  },
  input: {
    padding: 10,
    width: '80%',
    backgroundColor: '#FFFFFF',
    borderColor: '#000',
    borderWidth: 1,
    marginBottom: 20,
    borderRadius: 10
  }
});
