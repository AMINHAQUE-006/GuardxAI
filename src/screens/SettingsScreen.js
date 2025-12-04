import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/colors';

export default function SettingsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={18} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Pro Banner */}
        <LinearGradient
          colors={['#FF3B30', '#b91c1c']}
          style={styles.proBanner}
        >
          <View style={styles.proGlow} />
          <Text style={styles.proTitle}>GuardX Premium</Text>
          <Text style={styles.proDescription}>
            Real-time VPN, Dark Web Monitoring active.
          </Text>
          <TouchableOpacity style={styles.proButton}>
            <Text style={styles.proButtonText}>Manage Subscription</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* General Section */}
        <Text style={styles.sectionTitle}>GENERAL</Text>
        <View style={styles.section}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications-outline" size={18} color="#9CA3AF" />
              <Text style={styles.settingText}>Notifications</Text>
            </View>
            <View style={styles.toggleOn}>
              <View style={styles.toggleKnobOn} />
            </View>
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="moon-outline" size={18} color="#9CA3AF" />
              <Text style={styles.settingText}>Dark Mode</Text>
            </View>
            <View style={styles.toggleOn}>
              <View style={styles.toggleKnobOn} />
            </View>
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="finger-print-outline" size={18} color="#9CA3AF" />
              <Text style={styles.settingText}>Biometric Login</Text>
            </View>
            <View style={styles.toggleOff}>
              <View style={styles.toggleKnobOff} />
            </View>
          </View>
        </View>

        {/* Support Section */}
        <Text style={styles.sectionTitle}>SUPPORT</Text>
        <View style={styles.section}>
          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="help-circle-outline" size={18} color="#9CA3AF" />
              <Text style={styles.settingText}>Help Center</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#4B5563" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="shield-outline" size={18} color="#9CA3AF" />
              <Text style={styles.settingText}>Privacy Policy</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#4B5563" />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.version}>Version 2.4.0 (Build 392)</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.logout}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.dark,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '500',
    color: colors.white,
  },
  content: {
    flex: 1,
  },
  proBanner: {
    margin: 24,
    padding: 16,
    borderRadius: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  proGlow: {
    position: 'absolute',
    top: -16,
    right: -16,
    width: 96,
    height: 96,
    backgroundColor: colors.white,
    opacity: 0.1,
    borderRadius: 48,
  },
  proTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 4,
    zIndex: 10,
  },
  proDescription: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 12,
    zIndex: 10,
  },
  proButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    zIndex: 10,
  },
  proButtonText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.primary,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 2,
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  section: {
    marginBottom: 24,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingText: {
    fontSize: 14,
    color: '#E5E7EB',
  },
  toggleOn: {
    width: 40,
    height: 20,
    backgroundColor: colors.primary,
    borderRadius: 10,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleKnobOn: {
    width: 12,
    height: 12,
    backgroundColor: colors.white,
    borderRadius: 6,
    alignSelf: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
  },
  toggleOff: {
    width: 40,
    height: 20,
    backgroundColor: '#374151',
    borderRadius: 10,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleKnobOff: {
    width: 12,
    height: 12,
    backgroundColor: colors.white,
    borderRadius: 6,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
  },
  footer: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    marginTop: 16,
  },
  version: {
    fontSize: 10,
    color: '#4B5563',
    marginBottom: 8,
  },
  logout: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.primary,
  },
});
