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
} from 'react-native';
import { Feather, FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const LoginScreen: React.FC = () => {

  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    console.log('Iniciando sesión con:', { email, password });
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
            <Text style={styles.title}>Bienvenido de nuevo</Text>
          </View>

          <View style={styles.card}>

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

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>
                ¿Olvidé mi contraseña?
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>
                Iniciar sesión
              </Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                ¿No tienes una cuenta?
              </Text>

              <TouchableOpacity
                onPress={() => router.push('/crear_cuenta')}
              >
                <Text style={styles.signupLink}>
                  Crear una cuenta
                </Text>
              </TouchableOpacity>
            </View>

          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#E8F0FE',
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },

  logoImage: {
    width: 180,
    height: 70,
    marginBottom: 10,
    alignSelf: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A202C',
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 24,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A5568',
    marginBottom: 8,
    marginTop: 16,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7FAFC',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
  },

  icon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 16,
  },

  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 10,
  },

  forgotPasswordText: {
    color: '#1E3A8A',
    fontSize: 14,
    fontWeight: '600',
  },

  loginButton: {
    backgroundColor: '#1E3A8A',
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },

  loginButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },

  footerText: {
    color: '#4A5568',
    fontSize: 14,
  },

  signupLink: {
    color: '#1E3A8A',
    fontSize: 14,
    fontWeight: 'bold',
  },

});

export default LoginScreen;