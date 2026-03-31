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
import {
  Feather,
  MaterialCommunityIcons,
  Ionicons,
  FontAwesome5,
} from '@expo/vector-icons';

const TripDetailScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      {/* Barra de Encabezado */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#1A202C" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Detalle del Viaje</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>TIKZY</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Tarjeta de Ruta */}
        <View style={styles.card}>
          <View style={styles.routeHeader}>
            <View style={styles.locationIcon}>
              <Ionicons name="location" size={24} color="#FFFFFF" />
            </View>

            <View style={styles.routeTextContainer}>
              <Text style={styles.label}>ORIGEN</Text>
              <Text style={styles.locationTitle}>
                Terminal Blvd. Fuerzas Armadas
              </Text>
              <Text style={styles.locationSubtitle}>
                Tegucigalpa, Honduras
              </Text>
            </View>
          </View>

          <View style={styles.dottedLineContainer}>
            <View style={styles.dottedLine} />
            <MaterialCommunityIcons
              name="bus-side"
              size={48}
              color="#E2E8F0"
            />
          </View>

          <View style={styles.routeHeader}>
            <View
              style={[
                styles.locationIcon,
                { backgroundColor: '#FFB800' },
              ]}
            >
              <Ionicons name="flag" size={20} color="#FFFFFF" />
            </View>

            <View style={styles.routeTextContainer}>
              <Text style={styles.label}>DESTINO</Text>
              <Text style={styles.locationTitle}>
                Terminal San Pedro Sula
              </Text>
              <Text style={styles.locationSubtitle}>
                San Pedro Sula, Cortés
              </Text>
            </View>
          </View>
        </View>

        {/* Tarjeta del Operador */}
        <View style={styles.card}>
          <View style={styles.operatorInfo}>
            <View style={{ flex: 1 }}>
              <Text style={styles.operatorName}>
                Transportes Cristina
              </Text>
              <Text style={styles.operatorSubtitle}>
                Servicio Premium • Bus #42
              </Text>
            </View>

            <View style={styles.verifiedTag}>
              <MaterialCommunityIcons
                name="check-decagram"
                size={16}
                color="#1E3A8A"
              />
              <Text style={styles.verifiedText}>
                OPERADOR VERIFICADO
              </Text>
            </View>
          </View>

          <View style={styles.amenitiesRow}>
            <Amenity icon="wifi" label="WiFi" />
            <Amenity icon="snowflake" label="Aire Acond." isMCI />
            <Amenity icon="usb" label="USB" isMCI />
          </View>
        </View>

        {/* Información del Asiento */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            ASIENTOS SELECCIONADOS
          </Text>

          <View style={styles.seatRow}>
            <View style={styles.seatIconBg}>
              <MaterialCommunityIcons
                name="seat"
                size={24}
                color="#1E3A8A"
              />
            </View>

            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={styles.seatName}>Asiento 2C</Text>
              <Text style={styles.seatDetail}>
                Piso 1 - Ventana
              </Text>
            </View>

            <Text style={styles.seatPrice}>L 200.00</Text>
          </View>
        </View>

        {/* Resumen de Pago */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            RESUMEN DE PAGO
          </Text>

          <SummaryRow
            label="Pasaje (1x Adulto)"
            value="L 200.00"
          />
          <SummaryRow
            label="Cargos por servicio"
            value="L 25.00"
          />
          <SummaryRow
            label="Impuestos (ISV 15%)"
            value="L 30.00"
          />

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text >
              Total a Pagar
            </Text>
            <Text style={styles.totalValue}>
              L 255.00
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.payButton}>
          <MaterialCommunityIcons
            name="wallet-outline"
            size={24}
            color="#FFFFFF"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.payButtonText}>
            Realizar Pago
          </Text>
        </TouchableOpacity>

        <Text style={styles.termsText}>
          Al continuar, aceptas nuestros términos y condiciones
          de servicio y políticas de privacidad.
        </Text>
      </View>
    </SafeAreaView>
  );
};

// Sub-componentes
const Amenity = ({
  icon,
  label,
  isMCI,
}: {
  icon: string;
  label: string;
  isMCI?: boolean;
}) => (
  <View style={styles.amenityChip}>
    {isMCI ? (
      <MaterialCommunityIcons
        name={icon as any}
        size={16}
        color="#1E3A8A"
      />
    ) : (
      <FontAwesome5
        name={icon}
        size={14}
        color="#1E3A8A"
      />
    )}
    <Text style={styles.amenityLabel}>{label}</Text>
  </View>
);

const SummaryRow = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => (
  <View style={styles.summaryRow}>
    <Text style={styles.summaryLabel}>{label}</Text>
    <Text style={styles.summaryValue}>{value}</Text>
  </View>
);

// Estilos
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
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A202C',
  },
  badge: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 140,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
  },
  routeHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  locationIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1E3A8A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  routeTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A202C',
  },
  locationSubtitle: {
    fontSize: 14,
    color: '#64748B',
  },
  dottedLineContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  dottedLine: {
    width: 2,
    height: 40,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 8,
  },
  operatorInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  operatorName: {
    fontSize: 16,
    fontWeight: '600',
  },
  operatorSubtitle: {
    fontSize: 12,
    color: '#64748B',
  },
  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifiedText: {
    fontSize: 10,
    marginLeft: 4,
    color: '#1E3A8A',
  },
  amenitiesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  amenityChip: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amenityLabel: {
    marginLeft: 6,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 12,
  },
  seatRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seatIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatName: {
    fontSize: 16,
    fontWeight: '600',
  },
  seatDetail: {
    fontSize: 12,
    color: '#64748B',
  },
  seatPrice: {
    fontWeight: '700',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A202C',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalValue: {
    fontWeight: '700',
    color: '#1E3A8A',
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    paddingBottom: Platform.OS === 'android' ? 30 : 20,
  },
  payButton: {
    backgroundColor: '#1E3A8A',
    padding: 14,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  payButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  termsText: {
    textAlign: 'center',
    marginTop: 10,
  },
});

export default TripDetailScreen;