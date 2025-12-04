import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/colors';

export default function HomeDashboard({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar} />
          <View>
            <Text style={styles.statusText}>STATUS: SECURE</Text>
            <Text style={styles.greeting}>Hello, Alex</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={20} color={colors.white} />
          <View style={styles.badge} />
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Safety Score Card */}
        <View style={styles.safetyCard}>
          <View style={styles.safetyHeader}>
            <View>
              <Text style={styles.safetyTitle}>Safety Score</Text>
              <Text style={styles.safetySubtitle}>Last scan: 2m ago</Text>
            </View>
            <View style={styles.activeTag}>
              <View style={styles.activeDot} />
              <Text style={styles.activeText}>Active</Text>
            </View>
          </View>

          <View style={styles.scoreContent}>
            {/* Score Circle */}
            <View style={styles.scoreCircle}>
              <View style={styles.circleBackground} />
              <View style={styles.circleProgress} />
              <View style={styles.scoreTextContainer}>
                <Text style={styles.scoreNumber}>
                  78<Text style={styles.scorePercent}>%</Text>
                </Text>
              </View>
            </View>

            <View style={styles.scoreInfo}>
              <Text style={styles.scoreDescription}>
                2 potential risks found. Optimize now to reach 100%.
              </Text>
              <TouchableOpacity
                style={styles.fixButton}
                onPress={() => navigation.navigate('Scan')}
              >
                <Text style={styles.fixButtonText}>Fix Issues</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Scan')}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(255,59,48,0.1)' }]}>
              <Ionicons name="scan-outline" size={24} color={colors.primary} />
            </View>
            <Text style={styles.actionText}>Smart Scan</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Network')}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(0,167,255,0.1)' }]}>
              <Ionicons name="wifi-outline" size={24} color={colors.info} />
            </View>
            <Text style={styles.actionText}>Network</Text>
          </TouchableOpacity>
        </View>

        {/* AI Insights */}
        <Text style={styles.sectionTitle}>AI Insights</Text>
        <View style={styles.insightsContainer}>
          <TouchableOpacity style={styles.insightCard}>
            <View style={styles.insightIcon}>
              <Ionicons name="warning-outline" size={20} color={colors.primary} />
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightTitle}>Malware Signature</Text>
              <Text style={styles.insightDescription}>New phishing pattern detected in SMS.</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#4B5563" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.insightCard}>
            <View style={styles.insightIcon}>
              <Ionicons name="shield-checkmark-outline" size={20} color={colors.success} />
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightTitle}>App Monitor</Text>
              <Text style={styles.insightDescription}>Camera access blocked for 'Flashlight'.</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#4B5563" />
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={24} color={colors.primary} />
          <Text style={[styles.navText, { color: colors.primary }]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Scan')}
        >
          <Ionicons name="pulse-outline" size={24} color="#6B7280" />
          <Text style={styles.navText}>Scan</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Family')}
        >
          <Ionicons name="people-outline" size={24} color="#6B7280" />
          <Text style={styles.navText}>Family</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Settings')}
        >
          <Ionicons name="settings-outline" size={24} color="#6B7280" />
          <Text style={styles.navText}>Settings</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#374151',
    borderWidth: 1,
    borderColor: '#4B5563',
  },
  statusText: {
    fontSize: 10,
    color: '#9CA3AF',
    letterSpacing: 1,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.white,
  },
  notificationButton: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.dark,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
  },
  safetyCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  safetyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  safetyTitle: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  safetySubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  activeTag: {
    backgroundColor: colors.lightGray,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
  },
  activeText: {
    fontSize: 10,
    color: colors.success,
    fontWeight: '500',
  },
  scoreContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  scoreCircle: {
    width: 96,
    height: 96,
    position: 'relative',
  },
  circleBackground: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 8,
    borderColor: colors.darkGray,
  },
  circleProgress: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 8,
    borderColor: colors.success,
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
    transform: [{ rotate: '-90deg' }],
  },
  scoreTextContainer: {
    position: 'absolute',
    width: 96,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreNumber: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.white,
  },
  scorePercent: {
    fontSize: 14,
    color: '#6B7280',
  },
  scoreInfo: {
    flex: 1,
  },
  scoreDescription: {
    fontSize: 12,
    color: '#D1D5DB',
    lineHeight: 18,
    marginBottom: 12,
  },
  fixButton: {
    backgroundColor: colors.white,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  fixButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.dark,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.white,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.white,
    marginBottom: 12,
  },
  insightsContainer: {
    gap: 12,
  },
  insightCard: {
    backgroundColor: '#151515',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  insightIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#1F2937',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.white,
    marginBottom: 2,
  },
  insightDescription: {
    fontSize: 10,
    color: '#6B7280',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'rgba(30,30,30,0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  navItem: {
    alignItems: 'center',
    gap: 4,
    padding: 8,
  },
  navText: {
    fontSize: 9,
    fontWeight: '500',
    color: '#6B7280',
  },
});
