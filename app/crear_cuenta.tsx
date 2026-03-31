import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  Alert,
  Modal,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const RegisterScreen: React.FC = () => {
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const validarFormulario = () => {
    if (!fullName || !email || !phone || !password) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return false;
    }

    if (fullName.length < 3) {
      Alert.alert('Error', 'El nombre debe tener al menos 3 caracteres');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Correo electrónico inválido');
      return false;
    }

    const phoneRegex = /^[0-9]{8,}$/;
    if (!phoneRegex.test(phone)) {
      Alert.alert('Error', 'Teléfono inválido');
      return false;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return false;
    }

    if (!agreeTerms) {
      Alert.alert('Error', 'Debes aceptar los términos');
      return false;
    }

    return true;
  };

  const handleRegister = () => {
    if (!validarFormulario()) return;
    Alert.alert('Éxito', 'Registro válido');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/images/tikzy.jpeg')}
              style={styles.logoImage}
              resizeMode="contain"
            />
            <Text style={styles.subtitle}>Crea tu cuenta ahora</Text>
          </View>

          <View style={styles.formContainer}>
            
            {/* Nombre */}
            <Text style={styles.label}>Nombre completo</Text>
            <View style={styles.inputWrapper}>
              <Feather name="user" size={20} color="#7A869A" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="nombre completo"
                placeholderTextColor="#A5ADBA"
                value={fullName}
                onChangeText={setFullName}
              />
            </View>

            {/* Email */}
            <Text style={styles.label}>Correo electrónico</Text>
            <View style={styles.inputWrapper}>
              <Feather name="mail" size={20} color="#7A869A" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="ejemplo@correo.com"
                placeholderTextColor="#A5ADBA"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* Teléfono */}
            <Text style={styles.label}>Teléfono</Text>
            <View style={styles.inputWrapper}>
              <Feather name="smartphone" size={20} color="#7A869A" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder=" 9999 9999"
                placeholderTextColor="#A5ADBA"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            {/* Contraseña */}
            <Text style={styles.label}>Contraseña</Text>
            <View style={styles.inputWrapper}>
              <Feather name="lock" size={20} color="#7A869A" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="........"
                placeholderTextColor="#A5ADBA"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Feather
                  name={showPassword ? 'eye' : 'eye-off'}
                  size={20}
                  color="#7A869A"
                />
              </TouchableOpacity>
            </View>

            {/* Checkbox */}
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => setAgreeTerms(!agreeTerms)}
            >
              <View
                style={[
                  styles.checkbox,
                  agreeTerms && styles.checkboxActive,
                ]}
              >
                {agreeTerms && (
                  <Feather name="check" size={14} color="#FFF" />
                )}
              </View>

              <Text style={styles.checkboxLabel}>
                Acepto{' '}
                <Text
                  style={styles.linkText}
                  onPress={() => setShowModal(true)}
                >
                  términos y condiciones
                </Text>
              </Text>
            </TouchableOpacity>

            {/* Botón */}
            <TouchableOpacity style={styles.button} onPress={handleRegister}>
              <Text style={styles.buttonText}>Crear mi cuenta</Text>
              <Feather name="arrow-right" size={20} color="#FFF" />
            </TouchableOpacity>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>¿Ya tienes cuenta? </Text>
              <TouchableOpacity onPress={() => router.push('/')}>
                <Text style={styles.loginLink}>Iniciar sesión</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* MODAL */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>

            <Text style={styles.modalTitle}>Términos y condiciones</Text>

            <ScrollView style={styles.modalContent}>
              <Text style={styles.modalText}>
                
                Bienvenido a Tikzy. Al registrarte y utilizar esta aplicación,
                aceptas cumplir con los siguientes términos y condiciones.{"\n\n"}
                1. Uso de la aplicación{"\n"}
                Tikzy permite comprar tickets y seleccionar asientos en tiempo real.{"\n\n"}
                2. Registro de usuario{"\n"}
                Debes proporcionar información verídica.{"\n\n"}
                3. Protección de datos{"\n"}
                Tus datos serán protegidos y usados para el servicio.{"\n\n"}
                4. Responsabilidad{"\n"}
                No usar la app para actividades ilegales.{"\n\n"}
                5. Compras{"\n"}
                Sujetas a disponibilidad.{"\n\n"}
                6. Modificaciones{"\n"}
                Tikzy puede cambiar el servicio.{"\n\n"}
                7. Aceptación{"\n"}
                Confirmas que aceptas estos términos.
              </Text>
            </ScrollView>

            <TouchableOpacity
              style={styles.button}
              onPress={() => setShowModal(false)}
            >
              <Text style={styles.buttonText}>Cerrar</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E8F0FE' },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },

  logoContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
  },

  logoImage: { width: 200, height: 80 },

  subtitle: {
    fontSize: 16,
    color: '#42526E',
    marginTop: 8,
  },

  formContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    elevation: 5,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#42526E',
    marginBottom: 8,
    marginTop: 16,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F5F7',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 50,
  },

  icon: { marginRight: 10 },

  input: { flex: 1, fontSize: 16, color: '#172B4D' },

  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 24,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#C1C7D0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  checkboxActive: {
    backgroundColor: '#1E3A8A',
    borderColor: '#1E3A8A',
  },

  checkboxLabel: { fontSize: 14, color: '#42526E' },

  linkText: {
    color: '#1E3A8A',
    textDecorationLine: 'underline',
  },

  button: {
    backgroundColor: '#1E3A8A',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    borderRadius: 16,
    marginTop: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },

  footerText: { color: '#42526E', fontSize: 14 },

  loginLink: {
    color: '#1E3A8A',
    fontSize: 14,
    fontWeight: 'bold',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
  },

  modalContainer: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172B4D',
    marginBottom: 10,
  },

  modalContent: {
    marginBottom: 20,
  },

  modalText: {
    color: '#42526E',
    fontSize: 14,
  },
});

export default RegisterScreen;