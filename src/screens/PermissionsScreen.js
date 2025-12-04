import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/colors';

export default function PermissionsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={18} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>App Permissions</Text>
        </View>
        <Text style={styles.headerSubtitle}>AI analysis of app behavior</Text>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={14} color="#6B7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search apps..."
            placeholderTextColor="#4B5563"
          />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* High Risk App */}
        <TouchableOpacity style={styles.appCard}>
          <View style={styles.appInfo}>
            <View style={[styles.appIcon, { backgroundColor: '#9333EA' }]}>
              <Ionicons name="camera-outline" size={24} color={colors.white} />
            </View>
            <View style={styles.appDetails}>
              <Text style={styles.appName}>Beauty Cam</Text>
              <Text style={styles.appPermissions}>Access: Cam, Mic, Loc</Text>
            </View>
          </View>
          <View style={styles.highRiskBadge}>
            <Text style={styles.highRiskText}>HIGH RISK</Text>
          </View>
        </TouchableOpacity>

        {/* Medium Risk App */}
        <TouchableOpacity style={styles.appCard}>
          <View style={styles.appInfo}>
            <View style={[styles.appIcon, { backgroundColor: '#2563EB' }]}>
              <Ionicons name="logo-facebook" size={24} color={colors.white} />
            </View>
            <View style={styles.appDetails}>
              <Text style={styles.appName}>Social Connect</Text>
              <Text style={styles.appPermissions}>Access: Contacts, Storage</Text>
            </View>
          </View>
          <View style={styles.mediumRiskBadge}>
            <Text style={styles.mediumRiskText}>REVIEW</Text>
          </View>
        </TouchableOpacity>

        {/* Safe App */}
        <TouchableOpacity style={styles.appCard}>
          <View style={styles.appInfo}>
            <View style={[styles.appIcon, { backgroundColor: '#374151' }]}>
              <Ionicons name="calculator-outline" size={24} color={colors.white} />
            </View>
            <View style={styles.appDetails}>
              <Text style={styles.appName}>Calculator</Text>
              <Text style={styles.appPermissions}>Access: None</Text>
            </View>
          </View>
          <View style={styles.safeBadge}>
            <Text style={styles.safeText}>SAFE</Text>
          </View>
        </TouchableOpacity>

        {/* AI Recommendation */}
        <View style={styles.recommendationCard}>
          <View style={styles.recommendationHeader}>
            <Ionicons name="alert-circle-outline" size={16} color={colors.primary} />
            <Text style={styles.recommendationTitle}>AI Recommendation for Beauty Cam</Text>
          </View>
          <Text style={styles.recommendationText}>
            This app requests location data in background which is not required for its core functionality.
          </Text>
          <View style={styles.recommendationActions}>
            <TouchableOpacity style={styles.ignoreButton}>
              <Text style={styles.ignoreButtonText}>Ignore</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.revokeButton}>
              <Text style={styles.revokeButtonText}>Revoke Access</Text>
            </TouchableOpacity>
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
    backgroundColor: colors.dark,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 4,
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
  headerSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 16,
    marginLeft: 52,
  },
  searchContainer: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  appCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 4,
  },
  appInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  appIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appDetails: {
    flex: 1,
  },
  appName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#E5E7EB',
    marginBottom: 2,
  },
  appPermissions: {
    fontSize: 10,
    color: '#6B7280',
  },
  highRiskBadge: {
    backgroundColor: 'rgba(255,59,48,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,59,48,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  highRiskText: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 0.5,
  },
  mediumRiskBadge: {
    backgroundColor: 'rgba(245,158,11,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  mediumRiskText: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.warning,
    letterSpacing: 0.5,
  },
  safeBadge: {
    backgroundColor: 'rgba(56,211,159,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(56,211,159,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  safeText: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.success,
    letterSpacing: 0.5,
  },
  recommendationCard: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#151515',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  recommendationTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D1D5DB',
  },
  recommendationText: {
    fontSize: 10,
    color: '#6B7280',
    lineHeight: 15,
    marginBottom: 12,
  },
  recommendationActions: {
    flexDirection: 'row',
    gap: 8,
  },
  ignoreButton: {
    flex: 1,
    backgroundColor: colors.darkGray,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  ignoreButtonText: {
    fontSize: 10,
    color: '#D1D5DB',
  },
  revokeButton: {
    flex: 1,
    backgroundColor: colors.white,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  revokeButtonText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.dark,
  },
});
