import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';
import { Feather, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

const ConfirmationScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <Feather name="x" size={24} color="#1E3A8A" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Confirmación</Text>

        <TouchableOpacity style={styles.iconButton}>
          <Feather name="more-vertical" size={24} color="#1E3A8A" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Icon Section */}
        <View style={styles.successSection}>
          <View style={styles.successCircle}>
            <Ionicons name="checkmark-sharp" size={44} color="#FFFFFF" />
          </View>

          <Text style={styles.mainTitle}>¡Viaje Confirmado!</Text>
          <Text style={styles.subtitle}>
            Tu reserva ha sido procesada con éxito.
          </Text>
        </View>

        {/* Ticket Card */}
        <View style={styles.ticketCard}>
          <View style={styles.ticketHeader}>
            <View style={styles.routeSection}>
              <Text style={styles.routeLabel}>ORIGEN</Text>
              <Text style={styles.routeCity}>Tegucigalpa</Text>
            </View>

            <View style={styles.busIconContainer}>
              <View style={styles.line} />
              <MaterialCommunityIcons name="bus" size={24} color="#A0AEC0" />
              <View style={styles.line} />
            </View>

            <View style={[styles.routeSection, { alignItems: 'flex-end' }]}>
              <Text style={styles.routeLabel}>DESTINO</Text>
              <Text style={styles.routeCity}>SPS</Text>
            </View>
          </View>

          <View style={styles.dateTimeContainer}>
            <View style={styles.infoRow}>
              <Feather name="calendar" size={16} color="#1E3A8A" />
              <Text style={styles.infoText}>15 Oct, 2023</Text>
            </View>

            <View style={styles.infoRow}>
              <Feather name="clock" size={16} color="#1E3A8A" />
              <Text style={styles.infoText}>13:00 AM</Text>
            </View>
          </View>

          <View style={styles.dashedDivider} />

          {/* Confirmation Code Section */}
          <View style={styles.codeSection}>
            <Text style={styles.codeLabel}>
              CÓDIGO DE CONFIRMACIÓN
            </Text>

            <View style={styles.codeBox}>
              <Text style={styles.confirmationCode}>TKZ-8821</Text>
            </View>
          </View>

          {/* Bus and Seat Details */}
          <View style={styles.detailsRow}>
            <View style={styles.detailItem}>
              <View style={styles.detailIconBg}>
                <MaterialCommunityIcons
                  name="bus-side"
                  size={22}
                  color="#1E3A8A"
                />
              </View>

              <View>
                <Text style={styles.detailLabel}>BUS</Text>
                <Text style={styles.detailValue}>#42</Text>
              </View>
            </View>

            <View style={styles.detailItem}>
              <View style={styles.detailIconBg}>
                <MaterialCommunityIcons
                  name="seat-recline-extra"
                  size={22}
                  color="#1E3A8A"
                />
              </View>

              <View>
                <Text style={styles.detailLabel}>ASIENTO</Text>
                <Text style={styles.detailValue}>2C</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Security Alert */}
        <View style={styles.alertBox}>
          <Feather name="alert-triangle" size={20} color="#B45309" />
          <Text style={styles.alertText}>
            Te recomendamos tomar una captura de pantalla de este ticket por si
            te quedas sin conexión en la terminal.
          </Text>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity style={styles.primaryButton}>
          <Feather
            name="eye"
            size={20}
            color="#FFFFFF"
            style={{ marginRight: 10 }}
          />
          <Text style={styles.primaryButtonText}>Ver viaje</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <Feather
            name="download"
            size={20}
            color="#1E3A8A"
            style={{ marginRight: 10 }}
          />
          <Text style={styles.secondaryButtonText}>Descargar PDF</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E8F0FE',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  header: {
    height: 60,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },

  iconButton: {
    padding: 8,
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },

  successSection: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 10,
  },

  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1E3A8A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 8,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },

  mainTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    paddingHorizontal: 20,
  },

  ticketCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },

  ticketHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  routeSection: {
    flex: 1,
  },

  routeLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#94A3B8',
    letterSpacing: 0.5,
  },

  routeCity: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginTop: 4,
  },

  busIconContainer: {
    flex: 0.6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 6,
  },

  dateTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginLeft: 8,
  },

  dashedDivider: {
    height: 1,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    marginVertical: 20,
  },

  codeSection: {
    alignItems: 'center',
    marginBottom: 24,
  },

  codeLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#94A3B8',
    marginBottom: 12,
    letterSpacing: 1,
  },

  codeBox: {
    backgroundColor: '#FFB800',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 16,
    elevation: 6,
    shadowColor: '#FFB800',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },

  confirmationCode: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1E3A8A',
    letterSpacing: 1.5,
  },

  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  detailIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  detailLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#94A3B8',
  },

  detailValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },

  alertBox: {
    flexDirection: 'row',
    backgroundColor: '#FEF3C7',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
  },

  alertText: {
    flex: 1,
    fontSize: 12,
    color: '#92400E',
    marginLeft: 12,
    lineHeight: 18,
    fontWeight: '500',
  },

  primaryButton: {
    backgroundColor: '#1E3A8A',
    height: 60,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 5,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  secondaryButton: {
    backgroundColor: '#FFFFFF',
    height: 60,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  secondaryButtonText: {
    color: '#1E3A8A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ConfirmationScreen;