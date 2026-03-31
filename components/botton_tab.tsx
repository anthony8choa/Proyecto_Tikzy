import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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
      color={active ? "#1E3A8A" : "#7A869A"}
    />
    <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
      {label}
    </Text>
  </TouchableOpacity>
);

export const BottomTab = () => {
  return (
    <View style={styles.tabBar}>
      <TabItem icon="home-outline" label="Inicio" />
      <TabItem icon="search" label="Buscar" active />
      <TabItem icon="receipt-outline" label="Mis Viajes" />
      <TabItem icon="notifications-outline" label="Alertas" />
      <TabItem icon="person-outline" label="Perfil" />
    </View>
  );
};

const styles = StyleSheet.create({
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