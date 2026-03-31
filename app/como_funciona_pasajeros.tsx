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
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const HowItWorksScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pasajeros' | 'operadores'>('pasajeros');

  const passengerSteps = [
    {
      id: 1,
      icon: 'map-search-outline',
      title: '1. Busca tu ruta',
      description:
        'Ingresa tu origen y destino para encontrar las mejores opciones disponibles en tiempo real.',
    },
    {
      id: 2,
      icon: 'bus-clock',
      title: '2. Elige horario y asiento',
      description:
        'Selecciona el horario que más te convenga y reserva tu lugar favorito en el mapa del bus.',
    },
    {
      id: 3,
      icon: 'ticket-confirmation-outline',
      title: '3. Compra tu ticket digital',
      description:
        'Paga de forma segura y recibe un código de confirmación de números y letras al instante en tu celular.',
    },
    {
      id: 4,
      icon: 'bus-marker',
      title: '4. Sigue el curso del bus',
      description:
        'Monitorea la ubicación de tu transporte en vivo para llegar justo a tiempo a la parada.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <Feather name="arrow-left" size={24} color="#1E3A8A" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Cómo Funciona Tikzy</Text>

        <TouchableOpacity style={styles.iconButton}>
          <Feather name="help-circle" size={22} color="#1E3A8A" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'pasajeros' && styles.activeTab]}
            onPress={() => setActiveTab('pasajeros')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'pasajeros' && styles.activeTabText,
              ]}
            >
              Pasajeros
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'operadores' && styles.activeTab]}
            onPress={() => setActiveTab('operadores')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'operadores' && styles.activeTabText,
              ]}
            >
              Operadores
            </Text>
          </TouchableOpacity>
        </View>

        {/* Steps */}
        <View style={styles.stepsContainer}>
          {passengerSteps.map((step, index) => (
            <View key={step.id} style={styles.stepRow}>
              <View style={styles.leftColumn}>
                <View style={styles.iconCircle}>
                  <MaterialCommunityIcons
                    name={step.icon as any}
                    size={26}
                    color="#FFFFFF"
                  />
                </View>

                {index !== passengerSteps.length - 1 && (
                  <View style={styles.verticalLine} />
                )}
              </View>

              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDescription}>
                  {step.description}
                </Text>

                {step.id === 3 && (
                  <View style={styles.codeBadge}>
                    <MaterialCommunityIcons
                      name="ticket-percent"
                      size={18}
                      color="#1E3A8A"
                    />
                    <Text style={styles.codeValue}>TKZ-99-AF7</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* CTA */}
        <View style={styles.ctaCard}>
          <View style={styles.ctaIconBg}>
            <MaterialCommunityIcons
              name="rocket-launch"
              size={32}
              color="#1E3A8A"
            />
          </View>

          <Text style={styles.ctaTitle}>¿Listo para viajar?</Text>

          <Text style={styles.ctaSubtitle}>
            Tu próximo destino está a solo unos clics de distancia.
            Empieza tu experiencia hoy.
          </Text>

          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>
              Comenzar ahora
            </Text>
            <Feather
              name="chevron-right"
              size={20}
              color="#FFFFFF"
              style={{ marginLeft: 8 }}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop:
      Platform.OS === 'android' ? StatusBar.currentHeight : 0,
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
    padding: 4,
  },

  scrollContent: {
    padding: 24,
    paddingBottom: 60,
  },

  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 16,
    padding: 4,
    marginBottom: 40,
  },

  tab: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeTab: {
    backgroundColor: '#1E3A8A',
    elevation: 2,
  },

  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64748B',
  },

  activeTabText: {
    color: '#FFFFFF',
  },

  stepsContainer: {
    paddingLeft: 4,
  },

  stepRow: {
    flexDirection: 'row',
  },

  leftColumn: {
    alignItems: 'center',
    width: 50,
  },

  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1E3A8A',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },

  verticalLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 4,
  },

  stepContent: {
    flex: 1,
    paddingLeft: 20,
    paddingBottom: 40,
  },

  stepTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 8,
  },

  stepDescription: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 22,
  },

  codeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },

  codeValue: {
    marginLeft: 8,
    fontWeight: '900',
    color: '#92400E',
    letterSpacing: 1,
  },

  ctaCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    padding: 30,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
  },

  ctaIconBg: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  ctaTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 8,
  },

  ctaSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 24,
  },

  primaryButton: {
    backgroundColor: '#1E3A8A',
    width: '100%',
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HowItWorksScreen;