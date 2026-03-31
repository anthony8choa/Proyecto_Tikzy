import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ResultadosBusqueda: React.FC = () => {

  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>

        <TouchableOpacity
          onPress={() => router.back()}
        >
          <Feather
            name="chevron-left"
            size={28}
            color="#1E3A8A"
          />
        </TouchableOpacity>

        <Text style={styles.title}>
          Resultados de búsqueda
        </Text>

      </View>

      <ScrollView style={styles.content}>

        <Text style={styles.text}>
          Aquí aparecerán las rutas disponibles.
        </Text>

      </ScrollView>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#E8F0FE"
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0"
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 20
  },

  content: {
    padding: 20
  },

  text: {
    fontSize: 16
  }

});

export default ResultadosBusqueda;