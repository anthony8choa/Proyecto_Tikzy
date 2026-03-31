import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons, Ionicons, Feather } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// --- Componente del Menú Inferior ---
interface TabItemProps {
  icon: any;
  label: string;
  active?: boolean;
  onPress?: () => void;
}

const TabItem: React.FC<TabItemProps> = ({ icon, label, active, onPress }) => (
  <TouchableOpacity style={styles.tabItem} onPress={onPress}>
    <Ionicons
      name={icon}
      size={24}
      color={active ? '#1E3A8A' : '#7A869A'}
    />
    <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
      {label}
    </Text>
  </TouchableOpacity>
);

export const BottomTab = () => {
  return (
    <View style={styles.tabBar}>
      <TabItem icon="home" label="Inicio" active />
      <TabItem icon="search-outline" label="Buscar" />
      <TabItem icon="receipt-outline" label="Mis Viajes" />
      <TabItem icon="notifications-outline" label="Alertas" />
      <TabItem icon="person-outline" label="Perfil" />
    </View>
  );
};

const OperatorBenefitsScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.headerBar}>
        <Image
          source={require('../assets/images/tikzy.jpeg')}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>
            Viaja inteligente,{"\n"}viaja Tikzy
          </Text>
          <Text style={styles.heroSubtitle}>
            Tu marketplace de boletos de autobús con rastreo en tiempo real
          </Text>
        </View>

        {/* Imagen placeholder */}
        <View style={styles.emptyCard}>
          <Text style={styles.placeholderText}>
            Espacio reservado para imagen
          </Text>
        </View>

        {/* Botón viaje */}
        <TouchableOpacity style={styles.viajeButton}>
          <MaterialCommunityIcons
            name="bus"
            size={24}
            color="#FFF"
            style={{ marginRight: 10 }}
          />
          <Text style={styles.viajeButtonText}>Viajar ahora</Text>
        </TouchableOpacity>

        {/* Beneficios */}
        <View style={styles.benefitsHeader}>
          <View style={styles.tag}>
            <MaterialCommunityIcons
              name="office-building"
              size={14}
              color="#1E3A8A"
            />
            <Text style={styles.tagText}>PARA EMPRESAS</Text>
          </View>

          <Text style={styles.sectionTitle}>
            Beneficios para Operadores
          </Text>

          <Text style={styles.sectionDescription}>
            Digitaliza tu flota, gestiona rutas y aumenta tus ventas con
            nuestra plataforma líder en el mercado.
          </Text>
        </View>

        {/* Cards */}
        <View style={styles.featureRow}>
          <TouchableOpacity style={styles.featureCard}>
            <View
              style={[
                styles.featureIconBg,
                { backgroundColor: '#E0E7FF' },
              ]}
            >
              <MaterialCommunityIcons
                name="view-dashboard-outline"
                size={24}
                color="#1E3A8A"
              />
            </View>
            <Text style={styles.featureTitle}>
              Dashboard de Ventas
            </Text>
            <Text style={styles.featureSubtitle}>
              Visualiza tus ingresos en tiempo real.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.featureCard}>
            <View
              style={[
                styles.featureIconBg,
                { backgroundColor: '#F0F4F8' },
              ]}
            >
              <MaterialCommunityIcons
                name="bus-clock"
                size={24}
                color="#1E3A8A"
              />
            </View>
            <Text style={styles.featureTitle}>
              Gestión de Flotas
            </Text>
            <Text style={styles.featureSubtitle}>
              Control total de tus unidades y rutas.
            </Text>
          </TouchableOpacity>
        </View>

        {/* Botones */}
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>
            Saber más
          </Text>
          <Feather name="trending-up" size={20} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>
            ¿Quienes Somos?
          </Text>
          <Feather name="arrow-right" size={20} color="#1E3A8A" />
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Tab */}
      <BottomTab />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F0FE',
    paddingTop:
      Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerBar: {
    height: 60,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  logoImage: {
    width: 120,
    height: 40,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 120,
    paddingTop: 24,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1E3A8A',
    textAlign: 'center',
    lineHeight: 38,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#4A5568',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
  },
  emptyCard: {
    backgroundColor: '#F1F5F9',
    borderRadius: 32,
    height: 220,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
  },
  placeholderText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  viajeButton: {
    backgroundColor: '#1E3A8A',
    height: 60,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    elevation: 3,
  },
  viajeButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  benefitsHeader: {
    marginBottom: 20,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  tagText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginLeft: 6,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 10,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 20,
  },
  featureRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  featureCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#E2E8F0',
  },
  featureIconBg: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 4,
  },
  featureSubtitle: {
    fontSize: 11,
    color: '#A0AEC0',
    lineHeight: 16,
  },
  primaryButton: {
    backgroundColor: '#1E3A8A',
    height: 60,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    height: 60,
    borderRadius: 20,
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
    marginRight: 10,
  },
  tabBar: {
    flexDirection: 'row',
    height: 80,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingBottom: 20,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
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

export default OperatorBenefitsScreen;