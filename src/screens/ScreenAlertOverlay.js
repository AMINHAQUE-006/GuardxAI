import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/colors';

export default function ScreenAlertOverlay({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Blurred Background */}
      <View style={styles.blurredBackground}>
        <View style={styles.fakeHeader} />
        <View style={styles.fakeCard} />
        <View style={styles.fakeCard} />
      </View>

      {/* Modal */}
      <View style={styles.modal}>
        <View style={styles.handle} />

        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name="videocam-off" size={40} color={colors.primary} />
          </View>
          <Text style={styles.title}>Recording Detected</Text>
          <Text style={styles.description}>
            <Text style={styles.appName}>"ScreenRecorder Pro"</Text> is attempting to record your screen while you are in a banking app.
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.blockButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="shield-outline" size={18} color={colors.white} />
            <Text style={styles.blockButtonText}>Block Access</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.allowButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.allowButtonText}>Allow Once</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.darkGray,
    position: 'relative',
  },
  blurredBackground: {
    flex: 1,
    padding: 24,
    opacity: 0.1,
    gap: 16,
  },
  fakeHeader: {
    height: 32,
    width: '50%',
    backgroundColor: '#6B7280',
    borderRadius: 4,
  },
  fakeCard: {
    height: 128,
    backgroundColor: '#6B7280',
    borderRadius: 8,
  },
  modal: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(30,30,30,0.98)',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  handle: {
    width: 48,
    height: 4,
    backgroundColor: '#4B5563',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  content: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,59,48,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,59,48,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 21,
  },
  appName: {
    fontWeight: '600',
    color: colors.white,
  },
  actions: {
    gap: 12,
  },
  blockButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#991b1b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  blockButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.white,
  },
  allowButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  allowButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#D1D5DB',
  },
});
