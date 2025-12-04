import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/colors';

export default function FamilyScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#151515', colors.dark]}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={18} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Family Safety</Text>
        </View>

        {/* Child Selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.childSelector}>
          <View style={styles.childItem}>
            <LinearGradient
              colors={['#FF3B30', '#fb923c']}
              style={styles.childAvatarRing}
            >
              <LinearGradient
                colors={['#60A5FA', '#3B82F6']}
                style={styles.childAvatar}
              />
            </LinearGradient>
            <Text style={styles.childName}>Leo</Text>
          </View>

          <View style={[styles.childItem, { opacity: 0.5 }]}>
            <View style={styles.childAvatarRingInactive}>
              <LinearGradient
                colors={['#F472B6', '#EC4899']}
                style={styles.childAvatar}
              />
            </View>
            <Text style={styles.childNameInactive}>Mia</Text>
          </View>

          <View style={styles.childItem}>
            <View style={styles.addChild}>
              <Ionicons name="add" size={24} color="#9CA3AF" />
            </View>
            <Text style={styles.addText}>Add</Text>
          </View>
        </ScrollView>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Text style={styles.statusTitle}>DEVICE HEALTH</Text>
            <View style={styles.safeTag}>
              <Text style={styles.safeText}>Safe</Text>
            </View>
          </View>

          <View style={styles.healthStats}>
            <View style={styles.healthItem}>
              <View style={styles.healthRow}>
                <Text style={styles.healthLabel}>Battery</Text>
                <Text style={styles.healthValue}>42%</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '42%', backgroundColor: colors.success }]} />
              </View>
            </View>

            <View style={styles.healthItem}>
              <View style={styles.healthRow}>
                <Text style={styles.healthLabel}>Screen Time</Text>
                <Text style={[styles.healthValue, { color: colors.primary }]}>3h 12m</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '70%', backgroundColor: colors.primary }]} />
              </View>
            </View>
          </View>
        </View>

        {/* Activity Feed */}
        <Text style={styles.sectionTitle}>TODAY'S ALERTS</Text>
        <View style={styles.timeline}>
          <View style={styles.timelineItem}>
            <View style={[styles.timelineDot, { backgroundColor: colors.primary }]} />
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTime}>14:30 PM</Text>
              <Text style={styles.timelineTitle}>Blocked Adult Content</Text>
              <View style={styles.timelineDetail}>
                <Text style={styles.timelineText}>
                  Chrome attempted access to restricted domain.
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.timelineItem}>
            <View style={[styles.timelineDot, { backgroundColor: '#3B82F6' }]} />
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTime}>12:15 PM</Text>
              <Text style={styles.timelineTitle}>New App Installed</Text>
              <Text style={styles.timelineSubtext}>"Roblox" was installed.</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 40 }} />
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
  childSelector: {
    flexDirection: 'row',
    paddingBottom: 8,
  },
  childItem: {
    alignItems: 'center',
    marginRight: 16,
    gap: 8,
  },
  childAvatarRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  childAvatarRingInactive: {
    width: 64,
    height: 64,
    borderRadius: 32,
    padding: 2,
    backgroundColor: '#374151',
    alignItems: 'center',
    justifyContent: 'center',
  },
  childAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: colors.dark,
  },
  childName: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.white,
  },
  childNameInactive: {
    fontSize: 12,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  addChild: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#4B5563',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {
    fontSize: 12,
    color: '#6B7280',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  statusCard: {
    backgroundColor: '#151515',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    letterSpacing: 1,
  },
  safeTag: {
    backgroundColor: 'rgba(56,211,159,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  safeText: {
    fontSize: 10,
    color: colors.success,
  },
  healthStats: {
    gap: 16,
  },
  healthItem: {
    flex: 1,
  },
  healthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  healthLabel: {
    fontSize: 12,
    color: '#D1D5DB',
  },
  healthValue: {
    fontSize: 12,
    color: colors.white,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#1F2937',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  timeline: {
    paddingLeft: 16,
    borderLeftWidth: 1,
    borderLeftColor: '#1F2937',
    gap: 24,
  },
  timelineItem: {
    position: 'relative',
  },
  timelineDot: {
    position: 'absolute',
    left: -21,
    top: 4,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 4,
    borderColor: colors.dark,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTime: {
    fontSize: 10,
    color: '#6B7280',
    marginBottom: 2,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.white,
    marginBottom: 4,
  },
  timelineDetail: {
    backgroundColor: colors.darkGray,
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    marginTop: 4,
  },
  timelineText: {
    fontSize: 12,
    color: '#6B7280',
  },
  timelineSubtext: {
    fontSize: 12,
    color: '#6B7280',
  },
});
