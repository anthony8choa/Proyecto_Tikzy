import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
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
} from '@expo/vector-icons';

const SecurePaymentScreen: React.FC = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'card' | 'cash' | 'transfer'
  >('card');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Feather name="chevron-left" size={28} color="#1E3A8A" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Pago Seguro</Text>

        <View style={styles.sslBadge}>
          <MaterialCommunityIcons name="lock" size={14} color="#10B981" />
          <Text style={styles.sslText}>SSL</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Resumen */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <MaterialCommunityIcons name="bus" size={24} color="#1E3A8A" />
            <Text style={styles.summaryLabel}>RESUMEN DEL VIAJE</Text>
          </View>

          <View style={styles.summaryContent}>
            <Text style={styles.routeTitle}>TGU — SPS</Text>
            <Text style={styles.priceValue}>L. 235.00</Text>
          </View>
        </View>

        {/* Métodos */}
        <Text style={styles.sectionTitle}>MÉTODO DE PAGO</Text>

        <View style={styles.methodsRow}>
          <PaymentMethodItem
            icon="credit-card"
            label="Tarjeta"
            active={paymentMethod === 'card'}
            onPress={() => setPaymentMethod('card')}
          />
          <PaymentMethodItem
            icon="cash"
            label="Efectivo"
            active={paymentMethod === 'cash'}
            onPress={() => setPaymentMethod('cash')}
            isMCI
          />
          <PaymentMethodItem
            icon="bank-outline"
            label="Transf."
            active={paymentMethod === 'transfer'}
            onPress={() => setPaymentMethod('transfer')}
            isMCI
          />
        </View>

        {/* Formulario */}
        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>DETALLES DE TARJETA</Text>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Número de Tarjeta</Text>
            <View style={styles.inputWrapper}>
              <Feather name="credit-card" size={20} color="#7A869A" />
              <TextInput
                style={styles.input}
                placeholder="0000 0000 0000 0000"
                keyboardType="numeric"
                value={cardNumber}
                onChangeText={setCardNumber}
              />
              <Ionicons name="checkmark-circle" size={20} color="#10B981" />
            </View>
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Nombre en la Tarjeta</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="JUAN PEREZ"
                autoCapitalize="characters"
                value={cardName}
                onChangeText={setCardName}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputSection, { flex: 1, marginRight: 12 }]}>
              <Text style={styles.inputLabel}>Vencimiento</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="MM/YY"
                  keyboardType="numeric"
                  value={expiry}
                  onChangeText={setExpiry}
                />
              </View>
            </View>

            <View style={[styles.inputSection, { flex: 1 }]}>
              <Text style={styles.inputLabel}>CVV</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="***"
                  keyboardType="numeric"
                  secureTextEntry
                  maxLength={3}
                  value={cvv}
                  onChangeText={setCvv}
                />
              </View>
            </View>
          </View>
        </View>

        {/* Seguridad */}
        <View style={styles.securityNotice}>
          <MaterialCommunityIcons
            name="shield-check"
            size={24}
            color="#1E3A8A"
          />
          <Text style={styles.securityText}>
            Tus datos están protegidos con cifrado AES-256.
          </Text>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerSummary}>
          <View>
            <Text style={styles.totalLabel}>Total a pagar</Text>
            <Text style={styles.totalAmount}>L. 235.00</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.payButton}>
          <Text style={styles.payButtonText}>Pagar Ahora</Text>
          <Feather name="arrow-right" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// Subcomponente
const PaymentMethodItem = ({ icon, label, active, onPress, isMCI }: any) => (
  <TouchableOpacity
    style={[styles.methodItem, active && styles.methodItemActive]}
    onPress={onPress}
  >
    {isMCI ? (
      <MaterialCommunityIcons name={icon} size={24} color={active ? '#1E3A8A' : '#7A869A'} />
    ) : (
      <Feather name={icon} size={20} color={active ? '#1E3A8A' : '#7A869A'} />
    )}
    <Text style={[styles.methodLabel, active && styles.methodLabelActive]}>
      {label}
    </Text>
  </TouchableOpacity>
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },

  backButton: { padding: 8 },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A202C',
  },

  sslBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  sslText: {
    fontSize: 10,
    color: '#10B981',
    marginLeft: 4,
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 160,
  },

  summaryCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },

  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  summaryLabel: {
    marginLeft: 10,
    fontSize: 12,
    color: '#718096',
  },

  summaryContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  routeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  priceValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  methodsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  methodItem: {
    width: '30%',
    padding: 14,
    backgroundColor: '#FFF',
    alignItems: 'center',
    borderRadius: 12,
  },

  methodItemActive: {
    backgroundColor: '#E0E7FF',
  },

  methodLabel: {
    marginTop: 6,
    fontSize: 12,
  },

  methodLabelActive: {
    color: '#1E3A8A',
  },

  formContainer: {
    marginBottom: 20,
  },

  inputSection: {
    marginBottom: 12,
  },

  inputLabel: {
    fontSize: 12,
    marginBottom: 4,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
  },

  input: {
    flex: 1,
    marginLeft: 8,
  },

  row: {
    flexDirection: 'row',
  },

  securityNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
  },

  securityText: {
    marginLeft: 10,
    fontSize: 12,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
  },

  footerSummary: {
    marginBottom: 10,
  },

  totalLabel: {
    fontSize: 12,
  },

  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  payButton: {
    backgroundColor: '#1E3A8A',
    padding: 14,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },

  payButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    marginRight: 6,
  },
});

export default SecurePaymentScreen;