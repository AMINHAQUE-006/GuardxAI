import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/colors';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Background Effect */}
      <LinearGradient
        colors={['#FF3B30', 'transparent']}
        style={styles.backgroundGlow}
      />

      <View style={styles.content}>
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationCircle} />
          <LinearGradient
            colors={['#FF3B30', '#FF8580']}
            style={styles.iconBox}
          >
            <Ionicons name="eye-outline" size={64} color={colors.white} />
          </LinearGradient>
        </View>

        <Text style={styles.title}>
          AI-Powered{'\n'}Threat Detection
        </Text>
        <Text style={styles.description}>
          GuardX analyzes millions of data points in real-time to detect zero-day malware, keyloggers, and network spying before they act.
        </Text>

        {/* Pagination */}
        <View style={styles.pagination}>
          <View style={styles.dotActive} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.buttonText}>Get Protected</Text>
          <Ionicons name="arrow-forward" size={20} color={colors.dark} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.dark,
  },
  backgroundGlow: {
    position: 'absolute',
    top: -80,
    right: -80,
    width: 256,
    height: 256,
    borderRadius: 128,
    opacity: 0.2,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 24,
    paddingBottom: 40,
  },
  illustrationContainer: {
    width: '100%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 48,
  },
  illustrationCircle: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: width / 2,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  iconBox: {
    width: 128,
    height: 128,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '12deg' }],
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 40,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 16,
    lineHeight: 48,
  },
  description: {
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 21,
    marginBottom: 32,
  },
  pagination: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 32,
  },
  dotActive: {
    width: 32,
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  dot: {
    width: 8,
    height: 4,
    backgroundColor: '#374151',
    borderRadius: 2,
  },
  button: {
    backgroundColor: colors.white,
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    color: colors.dark,
    fontSize: 16,
    fontWeight: '600',
  },
});
