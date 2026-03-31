import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  ImageBackground,
  Dimensions,
  Platform,
} from 'react-native';
import {
  Feather,
  MaterialCommunityIcons,
  Ionicons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const AboutTikzyScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#1E3A8A" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>SOBRE TIKZY</Text>

        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>
              Impulsando el{"\n"}Mañana
            </Text>

            <Text style={styles.heroDescription}>
              Creamos puentes entre la tecnología más avanzada y las
              personas que cambian el mundo.
            </Text>
          </View>

          <MaterialCommunityIcons
            name="rocket-launch"
            size={80}
            color="#FFFFFF"
            style={styles.heroIcon}
            opacity={0.3}
          />
        </View>

        {/* Nuestra Historia */}
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons
            name="history"
            size={24}
            color="#1E3A8A"
          />
          <Text style={styles.sectionTitle}>Nuestra Historia</Text>
        </View>

        <View style={styles.timelineContainer}>
          <TimelineItem
            year="2021"
            title="El Comienzo"
            description="Tikzy nace en un pequeño garage con la idea de democratizar el acceso a servicios digitales premium."
            color="#1E3A8A"
          />

          <TimelineItem
            year="2022"
            title="Crecimiento"
            description="Lanzamos nuestra primera beta pública alcanzando los primeros 10,000 usuarios activos en tiempo récord."
            color="#A78BFA"
          />

          <TimelineItem
            year="Hoy"
            title="El Futuro"
            description="Consolidados como referentes en la industria, operando en 5 países y transformando el ecosistema digital."
            color="#FFB800"
            isLast
          />
        </View>

        {/* Misión y Visión */}
        <View style={styles.mvCard}>
          <View style={styles.mvItem}>
            <View
              style={[
                styles.mvIconBg,
                { backgroundColor: '#E0E7FF' },
              ]}
            >
              <MaterialCommunityIcons
                name="target"
                size={24}
                color="#1E3A8A"
              />
            </View>

            <Text style={styles.mvTitle}>MISIÓN</Text>

            <Text style={styles.mvDescription}>
              Facilitar la vida digital de las personas a través de
              interfaces intuitivas y procesos transparentes.
            </Text>
          </View>

          <View style={[styles.mvItem, { marginTop: 24 }]}>
            <View
              style={[
                styles.mvIconBg,
                { backgroundColor: '#F0F4F8' },
              ]}
            >
              <Ionicons
                name="eye"
                size={24}
                color="#1E3A8A"
              />
            </View>

            <Text style={styles.mvTitle}>VISIÓN</Text>

            <Text style={styles.mvDescription}>
              Ser la plataforma líder global en experiencias de
              usuario centradas en la simplicidad y la seguridad.
            </Text>
          </View>
        </View>

        {/* Valores */}
        <Text style={styles.centeredSectionTitle}>
          Nuestros Valores
        </Text>

        <View style={styles.valuesGrid}>
          <ValueCard icon="lightbulb-outline" label="Innovación" />
          <ValueCard
            icon="account-group-outline"
            label="Colaboración"
            isMCI
          />
          <ValueCard
            icon="shield-check-outline"
            label="Integridad"
            isMCI
          />
          <ValueCard
            icon="flash-outline"
            label="Agilidad"
            isMCI
          />
        </View>

        {/* Únete */}
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1522071823991-b19c77663c17?q=80&w=2069&auto=format&fit=crop',
          }}
          style={styles.joinCard}
          imageStyle={{ borderRadius: 24 }}
        >
          <View style={styles.joinOverlay}>
            <Text style={styles.joinTitle}>
              ¿Quieres ser parte?
            </Text>

            <TouchableOpacity style={styles.joinButton}>
              <Text style={styles.joinButtonText}>
                Únete al equipo
              </Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

// --- Sub-componentes ---
const TimelineItem = ({
  year,
  title,
  description,
  color,
  isLast,
}: any) => (
  <View style={styles.timelineItem}>
    <View style={styles.timelineLeft}>
      <View
        style={[
          styles.timelineDot,
          { backgroundColor: color },
        ]}
      />
      {!isLast && <View style={styles.timelineLine} />}
    </View>

    <View style={styles.timelineContent}>
      <Text style={[styles.timelineYear, { color }]}>
        {year}: {title}
      </Text>
      <Text style={styles.timelineDescription}>
        {description}
      </Text>
    </View>
  </View>
);

const ValueCard = ({ icon, label, isMCI }: any) => (
  <View style={styles.valueCard}>
    {isMCI ? (
      <MaterialCommunityIcons
        name={icon}
        size={24}
        color="#1E3A8A"
      />
    ) : (
      <Ionicons name={icon} size={24} color="#1E3A8A" />
    )}

    <Text style={styles.valueLabel}>{label}</Text>
  </View>
);

// --- Estilos ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E8F0FE',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight
        : 0,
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

  backButton: {
    padding: 8,
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E3A8A',
    letterSpacing: 1,
  },

  scrollContent: {
    padding: 20,
  },

  heroCard: {
    backgroundColor: '#1E3A8A',
    borderRadius: 32,
    padding: 30,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    overflow: 'hidden',
    elevation: 5,
  },

  heroContent: {
    flex: 1,
    zIndex: 1,
  },

  heroTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: 38,
  },

  heroDescription: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 12,
    lineHeight: 22,
  },

  heroIcon: {
    position: 'absolute',
    right: -15,
    bottom: -15,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginLeft: 10,
  },

  timelineContainer: {
    paddingLeft: 10,
    marginBottom: 32,
  },

  timelineItem: {
    flexDirection: 'row',
    minHeight: 100,
  },

  timelineLeft: {
    alignItems: 'center',
    marginRight: 20,
  },

  timelineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },

  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginVertical: 4,
    opacity: 0.5,
  },

  timelineContent: {
    flex: 1,
    paddingBottom: 24,
  },

  timelineYear: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  timelineDescription: {
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 22,
  },

  mvCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    elevation: 2,
  },

  mvItem: {
    flex: 1,
  },

  mvIconBg: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  mvTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 8,
  },

  mvDescription: {
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 22,
  },

  centeredSectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
    textAlign: 'center',
    marginBottom: 24,
  },

  valuesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 32,
  },

  valueCard: {
    width: (width - 52) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#F0F4F8',
  },

  valueLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginTop: 12,
  },

  joinCard: {
    height: 200,
    marginBottom: 10,
  },

  joinOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 38, 166, 0.4)',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  joinTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },

  joinButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 20,
  },

  joinButtonText: {
    color: '#1E3A8A',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default AboutTikzyScreen;