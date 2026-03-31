import React, { useState } from 'react';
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
import { Feather } from '@expo/vector-icons';

// --- Tipos ---
interface Seat {
  id: string;
  label: string;
  status: 'libre' | 'ocupado' | 'elegido';
}

const SeatSelectionScreen: React.FC = () => {
  // Estado de asientos
  const [seats, setSeats] = useState<Seat[]>(
    Array.from({ length: 24 }, (_, i) => ({
      id: String(i + 1),
      label: `${Math.floor(i / 4) + 1}${['A', 'B', 'C', 'D'][i % 4]}`,
      status: Math.random() > 0.8 ? 'ocupado' : 'libre',
    }))
  );

  const [selectedSeat, setSelectedSeat] = useState<string | null>('2C');

  const handleSeatPress = (seat: Seat) => {
    if (seat.status === 'ocupado') return;

    setSelectedSeat(seat.id === selectedSeat ? null : seat.id);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Feather name="chevron-left" size={28} color="#1E3A8A" />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Selección de Asiento</Text>
          <Text style={styles.routeText}>
            TEGUCIGALPA → SAN PEDRO SULA
          </Text>
          <Text style={styles.headerSubtitle}>
            15 Oct • 13:00 • Bus 104
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Leyenda */}
        <View style={styles.legendContainer}>
          <LegendItem color="#FFF" borderColor="#E2E8F0" label="Libre" />
          <LegendItem color="#E2E8F0" label="Ocupado" />
          <LegendItem color="#FFB800" label="Elegido" />
        </View>

        {/* Bus */}
        <View style={styles.busCard}>
          <View style={styles.busHeader}>
            <View style={styles.divider} />
            <Text style={styles.busHeaderText}>FRENTE DEL BUS</Text>
            <View style={styles.divider} />
          </View>

          <View style={styles.cabinContainer}>
            {/* Conductor */}
            <View style={styles.driverSection}>
              <View style={styles.driverSeat}>
                <Feather name="user" size={24} color="#A0AEC0" />
                <Text style={styles.driverText}>CONDUCTOR</Text>
              </View>

              <View style={styles.stairsPlaceholder}>
                <Feather name="log-out" size={24} color="#E2E8F0" />
              </View>
            </View>

            {/* Asientos */}
            <View style={styles.seatsGrid}>
              {seats.map((seat) => {
                const isSelected = selectedSeat === seat.label;

                return (
                  <View key={seat.id} style={styles.seatContainer}>
                    <TouchableOpacity
                      onPress={() => handleSeatPress(seat)}
                      style={[
                        styles.seat,
                        seat.status === 'ocupado' && styles.seatOccupied,
                        isSelected && styles.seatSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.seatText,
                          (seat.status === 'ocupado' || isSelected) &&
                            styles.seatTextLight,
                        ]}
                      >
                        {seat.label}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.summaryInfo}>
          <View>
            <Text style={styles.summaryLabel}>VIAJE SELECCIONADO</Text>

            <View style={styles.selectedSeatTag}>
              <View style={styles.tagIcon}>
                <Text style={styles.tagText}>
                  {selectedSeat || '-'}
                </Text>
              </View>
              <Text style={styles.summaryRoute}>TGU → SPS</Text>
            </View>
          </View>

          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.totalLabel}>TOTAL</Text>
            <Text style={styles.priceText}>L. 150</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.continueButton}>
          <Text style={styles.continueButtonText}>Continuar</Text>
          <Feather name="arrow-right" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// --- Componentes ---
const LegendItem = ({
  color,
  borderColor,
  label,
}: {
  color: string;
  borderColor?: string;
  label: string;
}) => (
  <View style={styles.legendItem}>
    <View
      style={[
        styles.legendBox,
        {
          backgroundColor: color,
          borderColor: borderColor || color,
          borderWidth: borderColor ? 1 : 0,
        },
      ]}
    />
    <Text style={styles.legendLabel}>{label}</Text>
  </View>
);

// --- Estilos ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E8F0FE',
  },

  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  backButton: {
    padding: 8,
  },

  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
    marginRight: 40,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A202C',
  },

  routeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginTop: 8,
  },

  headerSubtitle: {
    fontSize: 12,
    color: '#718096',
    marginTop: 4,
  },

  scrollContent: {
    padding: 20,
  },

  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 20,
    marginBottom: 20,
  },

  legendItem: {
    alignItems: 'center',
  },

  legendBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    marginBottom: 8,
  },

  legendLabel: {
    fontSize: 12,
    color: '#718096',
  },

  busCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 40,
    padding: 24,
    minHeight: 500,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
  },

  busHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },

  busHeaderText: {
    marginHorizontal: 12,
    fontSize: 11,
    color: '#A0AEC0',
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  cabinContainer: {
    flex: 1,
  },

  driverSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
    paddingHorizontal: 10,
  },

  driverSeat: {
    alignItems: 'center',
  },

  driverText: {
    fontSize: 10,
    color: '#A0AEC0',
    fontWeight: 'bold',
    marginTop: 6,
  },

  stairsPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },

  seatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  seatContainer: {
    width: '22%',
    marginBottom: 12,
    alignItems: 'center',
  },

  seat: {
    width: 54,
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },

  seatOccupied: {
    backgroundColor: '#E2E8F0',
    borderColor: '#E2E8F0',
  },

  seatSelected: {
    backgroundColor: '#FFB800',
    borderColor: '#FFB800',
    shadowColor: '#FFB800',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  seatText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4A5568',
  },

  seatTextLight: {
    color: '#FFF',
  },

  footer: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 20,
  },

  summaryInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  summaryLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#A0AEC0',
    letterSpacing: 1,
  },

  selectedSeatTag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  tagIcon: {
    backgroundColor: '#FFB800',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },

  tagText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
  },

  summaryRoute: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A202C',
  },

  totalLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#A0AEC0',
    letterSpacing: 1,
  },

  priceText: {
    fontSize: 26,
    fontWeight: '900',
    color: '#1E3A8A',
  },

  continueButton: {
    backgroundColor: '#1E3A8A',
    height: 60,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },

  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 12,
  },
});

export default SeatSelectionScreen;