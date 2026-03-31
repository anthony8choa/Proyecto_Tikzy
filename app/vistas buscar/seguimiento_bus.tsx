import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Feather, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

const { height } = Dimensions.get('window');

const TrackingScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <Feather name="arrow-left" size={24} color="#1E3A8A" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Seguimiento Tikzy</Text>

        <TouchableOpacity style={styles.iconButton}>
          <Feather name="help-circle" size={24} color="#1E3A8A" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* MAPA REAL */}
        <View style={styles.mapContainer}>
          <MapView
            style={{ flex: 1 }}
            initialRegion={{
              latitude: 14.0723, // Tegucigalpa
              longitude: -87.1921,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            {/* Marcador del bus */}
            <Marker
              coordinate={{
                latitude: 14.0723,
                longitude: -87.1921,
              }}
              title="Bus Tikzy"
              description="En camino"
            />
          </MapView>

          {/* Tarjeta flotante */}
          <View style={styles.statusCard}>
            <View>
              <Text style={styles.statusTitle}>Bus en camino</Text>

              <View style={styles.arrivalRow}>
                <Feather name="clock" size={14} color="#1E3A8A" />
                <Text style={styles.arrivalText}>
                  Llegada estimada:{' '}
                  <Text style={{ fontWeight: 'bold' }}>5 min</Text>
                </Text>
              </View>
            </View>

            <View style={styles.plateTag}>
              <Text style={styles.plateText}>HAA001</Text>
            </View>
          </View>
        </View>

        {/* DRIVER CARD */}
        <View style={styles.driverCard}>
          <View style={styles.driverInfoRow}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatarIconPlaceholder}>
                <Feather name="user" size={32} color="#A0AEC0" />
              </View>

              <View style={styles.verifiedBadge}>
                <MaterialCommunityIcons
                  name="check-decagram"
                  size={14}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <View style={styles.driverDetails}>
              <Text style={styles.driverName}>Carlos Ruiz</Text>
              <Text style={styles.busModel}>Mercedes Turismo Azul</Text>

              <View style={styles.ratingRow}>
                <Ionicons name="star" size={14} color="#FFB800" />
                <Text style={styles.ratingText}>4.9</Text>
              </View>
            </View>
          </View>

          {/* BOTONES */}
          <View style={styles.contactRow}>
            <TouchableOpacity style={styles.contactButton}>
              <Feather name="phone" size={20} color="#1E3A8A" />
              <Text style={styles.contactText}>Llamar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactButton}>
              <MaterialCommunityIcons
                name="chat-processing-outline"
                size={22}
                color="#1E3A8A"
              />
              <Text style={styles.contactText}>Chat</Text>
            </TouchableOpacity>
          </View>

          {/* STATS */}
          <View style={styles.statsRow}>
            <View style={[styles.statBox, { backgroundColor: '#1E3A8A' }]}>
              <MaterialCommunityIcons
                name="speedometer"
                size={20}
                color="#FFFFFF"
                opacity={0.7}
              />
              <Text style={styles.statLabelLight}>VELOCIDAD</Text>
              <Text style={styles.statValueLight}>65 km/h</Text>
            </View>

            <View style={[styles.statBox, { backgroundColor: '#F0F4F8' }]}>
              <Ionicons name="location-outline" size={20} color="#1E3A8A" />
              <Text style={styles.statLabelDark}>DISTANCIA</Text>
              <Text style={styles.statValueDark}>1.2 km</Text>
            </View>
          </View>
        </View>

        {/* ACCIONES */}
        <View style={styles.actionSection}>
          <TouchableOpacity style={styles.shareButton}>
            <Feather
              name="share-2"
              size={20}
              color="#FFFFFF"
              style={{ marginRight: 10 }}
            />
            <Text style={styles.shareButtonText}>Compartir viaje</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F8',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },

  iconButton: {
    padding: 8,
  },

  content: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  mapContainer: {
    height: height * 0.45,
    position: 'relative',
  },

  statusCard: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 5,
  },

  statusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },

  arrivalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  arrivalText: {
    fontSize: 13,
    color: '#4A5568',
    marginLeft: 6,
  },

  plateTag: {
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },

  plateText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },

  driverCard: {
    backgroundColor: '#FFFFFF',
    marginTop: -40,
    marginHorizontal: 20,
    borderRadius: 32,
    padding: 24,
    elevation: 8,
  },

  driverInfoRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  avatarContainer: {
    position: 'relative',
  },

  avatarIconPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FFB800',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  driverDetails: {
    marginLeft: 16,
  },

  driverName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },

  busModel: {
    fontSize: 13,
    color: '#718096',
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  ratingText: {
    marginLeft: 4,
  },

  contactRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },

  contactButton: {
    flex: 1,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#F0F4F8',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  contactText: {
    marginLeft: 8,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },

  statBox: {
    flex: 1,
    padding: 16,
    borderRadius: 24,
  },

  statLabelLight: {
    color: '#FFFFFF',
    marginTop: 8,
  },

  statValueLight: {
    color: '#FFFFFF',
    fontSize: 18,
  },

  statLabelDark: {
    color: '#718096',
    marginTop: 8,
  },

  statValueDark: {
    color: '#1E3A8A',
    fontSize: 18,
  },

  actionSection: {
    padding: 24,
  },

  shareButton: {
    backgroundColor: '#1E3A8A',
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    flexDirection: 'row',
  },

  shareButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  cancelButton: {
    alignItems: 'center',
  },

  cancelButtonText: {
    color: '#94A3B8',
  },
});

export default TrackingScreen;