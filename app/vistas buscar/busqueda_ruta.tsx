import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Image,
  StatusBar,
} from 'react-native';
import { Feather, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

const SearchRoutesScreen: React.FC = () => {

  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      
      <StatusBar barStyle="dark-content" />

      {/* Header Bar */}
      <View style={styles.headerBar}>
        <Image
          source={{
            uri: 'https://storage.googleapis.com/flutterflow-io-6f20.appspot.com/projects/tikzy-logo.png'
          }}
          style={styles.headerLogo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.content}>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>
            Viaja inteligente, viaja Tikzy
          </Text>

          <Text style={styles.subtitle}>
            Tu marketplace de boletos de autobús con rastreo en tiempo real
          </Text>
        </View>

        {/* Search Card */}
        <View style={styles.card}>

          {/* ORIGEN */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>ORIGEN</Text>

            <View style={styles.inputWrapper}>
              <Feather
                name="map-pin"
                size={20}
                color="#1E3A8A"
                style={styles.icon}
              />

              <TextInput
                style={styles.input}
                placeholder="¿Desde dónde sales?"
                placeholderTextColor="#A5ADBA"
                value={origin}
                onChangeText={setOrigin}
              />
            </View>
          </View>

          {/* DESTINO */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>DESTINO</Text>

            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons
                name="bus"
                size={22}
                color="#1E3A8A"
                style={styles.icon}
              />

              <TextInput
                style={styles.input}
                placeholder="¿A dónde vas?"
                placeholderTextColor="#A5ADBA"
                value={destination}
                onChangeText={setDestination}
              />
            </View>
          </View>

          {/* FECHA */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>FECHA</Text>

            <View style={styles.inputWrapper}>
              <Feather
                name="calendar"
                size={20}
                color="#1E3A8A"
                style={styles.icon}
              />

              <TextInput
                style={styles.input}
                placeholder="Selecciona fecha"
                placeholderTextColor="#A5ADBA"
                value={date}
                onChangeText={setDate}
              />
            </View>
          </View>

          {/* BOTON BUSCAR */}
          <TouchableOpacity style={styles.searchButton}>
            <Text style={styles.searchButtonText}>Buscar rutas</Text>

            <Feather
              name="arrow-right"
              size={22}
              color="#FFF"
            />
          </TouchableOpacity>

        </View>
      </View>

      {/* Bottom Tab Bar */}
      <View style={styles.tabBar}>
        <TabItem icon="home-outline" label="Inicio" />
        <TabItem icon="search" label="Buscar" active />
        <TabItem icon="receipt-outline" label="Mis Viajes" />
        <TabItem icon="notifications-outline" label="Alertas" />
        <TabItem icon="person-outline" label="Perfil" />
      </View>

    </SafeAreaView>
  );
};

const TabItem = ({
  icon,
  label,
  active
}: {
  icon: any;
  label: string;
  active?: boolean;
}) => (

  <TouchableOpacity style={styles.tabItem}>
    
    <Ionicons
      name={icon}
      size={24}
      color={active ? "#1E3A8A" : "#7A869A"}
    />

    <Text style={[
      styles.tabLabel,
      active && styles.tabLabelActive
    ]}>
      {label}
    </Text>

  </TouchableOpacity>
);

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#E8F0FE',
  },

  headerBar: {
    height: 60,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },

  headerLogo: {
    width: 100,
    height: 40,
  },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },

  titleSection: {
    alignItems: 'center',
    marginBottom: 32,
  },

  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A202C',
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: '#4A5568',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 10,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },

  inputSection: {
    marginBottom: 20,
  },

  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#A0AEC0',
    marginBottom: 8,
    letterSpacing: 1,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7FAFC',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
  },

  icon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#2D3748',
  },

  searchButton: {
    backgroundColor: '#1E3A8A',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    borderRadius: 16,
    marginTop: 12,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },

  searchButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 10,
  },

  tabBar: {
    flexDirection: 'row',
    height: 80,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingBottom: 20,
  },

  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  tabLabel: {
    fontSize: 11,
    color: '#7A869A',
    marginTop: 4,
  },

  tabLabelActive: {
    color: '#1E3A8A',
    fontWeight: 'bold',
  },

});

export default SearchRoutesScreen;