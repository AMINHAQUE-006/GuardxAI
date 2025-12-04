import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/colors';

export default function NetworkScreen({ navigation }) {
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
          <Text style={styles.headerTitle}>Network Guard</Text>
        </View>
        <View style={styles.monitoringTag}>
          <View style={styles.monitoringDot} />
          <Text style={styles.monitoringText}>Monitoring</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Graph */}
        <View style={styles.graphContainer}>
          <View style={styles.graph}>
            <View style={styles.bars}>
              <View style={[styles.bar, { height: '20%' }]} />
              <View style={[styles.bar, { height: '35%' }]} />
              <View style={[styles.bar, { height: '25%' }]} />
              <View style={[styles.bar, { height: '50%' }]} />
              <View style={[styles.barActive, { height: '80%' }]} />
              <View style={[styles.bar, { height: '45%' }]} />
              <View style={[styles.bar, { height: '30%' }]} />
              <View style={[styles.bar, { height: '20%' }]} />
            </View>
          </View>
          <View style={styles.spikeAlert}>
            <Ionicons name="pulse-outline" size={10} color={colors.primary} />
            <Text style={styles.spikeText}>Spike Detected</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Download</Text>
            <Text style={styles.statValue}>
              45.2 <Text style={styles.statUnit}>MB</Text>
            </Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Upload</Text>
            <Text style={styles.statValue}>
              12.8 <Text style={styles.statUnit}>MB</Text>
            </Text>
          </View>
        </View>

        {/* Connections */}
        <Text style={styles.sectionTitle}>LIVE CONNECTIONS</Text>
        <View style={styles.connections}>
          <View style={styles.connectionCard}>
            <View style={styles.connectionInfo}>
              <Ionicons name="globe-outline" size={16} color={colors.primary} />
              <View style={styles.connectionDetails}>
                <Text style={styles.connectionIP}>192.168.0.45</Text>
                <Text style={styles.connectionMeta}>Unknown Host • Port 8080</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.blockButton}>
              <Text style={styles.blockButtonText}>Block</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.connectionCard}>
            <View style={styles.connectionInfo}>
              <Ionicons name="server-outline" size={16} color={colors.success} />
              <View style={styles.connectionDetails}>
                <Text style={styles.connectionIP}>google.com</Text>
                <Text style={styles.connectionMeta}>SSL Encrypted</Text>
              </View>
            </View>
            <Ionicons name="checkmark-circle-outline" size={14} color="#4B5563" />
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
    paddingBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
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
    flex: 1,
  },
  monitoringTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  monitoringDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
  },
  monitoringText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  graphContainer: {
    height: 192,
    backgroundColor: '#111',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    padding: 16,
    marginBottom: 24,
    position: 'relative',
  },
  graph: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: '100%',
    gap: 2,
  },
  bar: {
    flex: 1,
    backgroundColor: '#333',
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  barActive: {
    flex: 1,
    backgroundColor: colors.primary,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  spikeAlert: {
    position: 'absolute',
    top: 16,
    left: '50%',
    transform: [{ translateX: -50 }],
    backgroundColor: 'rgba(255,59,48,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,59,48,0.3)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  spikeText: {
    fontSize: 9,
    color: colors.primary,
    fontWeight: '500',
  },
  stats: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    padding: 16,
    backgroundColor: '#151515',
    borderRadius: 12,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.white,
  },
  statUnit: {
    fontSize: 12,
    fontWeight: '400',
    color: '#6B7280',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  connections: {
    gap: 8,
  },
  connectionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#151515',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    borderRadius: 8,
  },
  connectionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  connectionDetails: {
    flex: 1,
  },
  connectionIP: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.white,
    marginBottom: 2,
  },
  connectionMeta: {
    fontSize: 9,
    color: '#6B7280',
  },
  blockButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  blockButtonText: {
    fontSize: 9,
    color: colors.white,
    fontWeight: '500',
  },
});
