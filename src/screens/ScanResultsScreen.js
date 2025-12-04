import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/colors';

export default function ScanResultsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={18} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Scan Results</Text>
        </View>
        <View style={styles.threatCount}>
          <Text style={styles.threatNumber}>2 Threats</Text>
          <Text style={styles.threatText}> found in System</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Critical Threat */}
        <View style={[styles.threatCard, { borderLeftColor: colors.primary }]}>
          <View style={styles.threatHeader}>
            <View style={styles.threatBadge}>
              <Ionicons name="bug-outline" size={16} color={colors.primary} />
              <Text style={[styles.threatLevel, { color: colors.primary }]}>HIGH RISK</Text>
            </View>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: 'rgba(255,59,48,0.1)' }]}>
              <Text style={[styles.actionBtnText, { color: colors.primary }]}>Quarantine</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.threatTitle}>Suspicious Keylogger</Text>
          <Text style={styles.threatDescription}>
            Process 'com.android.sys.log' attempting to record keystrokes.
          </Text>
        </View>

        {/* Medium Threat */}
        <View style={[styles.threatCard, { borderLeftColor: colors.warning }]}>
          <View style={styles.threatHeader}>
            <View style={styles.threatBadge}>
              <Ionicons name="eye-outline" size={16} color={colors.warning} />
              <Text style={[styles.threatLevel, { color: colors.warning }]}>MEDIUM RISK</Text>
            </View>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: 'rgba(245,158,11,0.1)' }]}>
              <Text style={[styles.actionBtnText, { color: colors.warning }]}>Fix</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.threatTitle}>Screen Overlay Detected</Text>
          <Text style={styles.threatDescription}>
            'Flashlight Pro' has permission to draw over other apps.
          </Text>
        </View>

        {/* Passed Checks */}
        <View style={styles.passedSection}>
          <Text style={styles.passedTitle}>PASSED CHECKS</Text>
          <View style={styles.passedList}>
            <View style={styles.passedItem}>
              <View style={styles.passedItemLeft}>
                <View style={styles.checkIcon}>
                  <Ionicons name="checkmark" size={12} color={colors.success} />
                </View>
                <Text style={styles.passedText}>Network Security</Text>
              </View>
              <Text style={styles.passedStatus}>Safe</Text>
            </View>

            <View style={styles.passedItem}>
              <View style={styles.passedItemLeft}>
                <View style={styles.checkIcon}>
                  <Ionicons name="checkmark" size={12} color={colors.success} />
                </View>
                <Text style={styles.passedText}>Root Access</Text>
              </View>
              <Text style={styles.passedStatus}>Not Detected</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.resolveButton}>
          <Text style={styles.resolveButtonText}>Resolve All Threats</Text>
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
  header: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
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
  threatCount: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  threatNumber: {
    fontSize: 30,
    fontWeight: '600',
    color: colors.primary,
  },
  threatText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  scrollView: {
    flex: 1,
    padding: 24,
  },
  threatCard: {
    backgroundColor: colors.darkGray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
  },
  threatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  threatBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  threatLevel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  actionBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  actionBtnText: {
    fontSize: 10,
    fontWeight: '500',
  },
  threatTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.white,
    marginBottom: 4,
  },
  threatDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
  passedSection: {
    paddingTop: 16,
  },
  passedTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  passedList: {
    gap: 8,
  },
  passedItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 8,
  },
  passedItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(56,211,159,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  passedText: {
    fontSize: 12,
    color: '#D1D5DB',
  },
  passedStatus: {
    fontSize: 10,
    color: colors.success,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  resolveButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#991b1b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  resolveButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.white,
  },
});
