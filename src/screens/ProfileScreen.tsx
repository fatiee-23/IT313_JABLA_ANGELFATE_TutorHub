
import {
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { signOut } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import { useProfileStore } from '../store/profileStore';

export default function ProfileScreen() {
  const { session } = useAuth();
  const { width } = useWindowDimensions();
  const isWideScreen = width >= 700;

  const photoUri = useProfileStore((state) => state.photoUri);
  const setPhotoUri = useProfileStore((state) => state.setPhotoUri);

  const email = session?.user.email ?? 'No email available';

  const fullName =
    session?.user.user_metadata?.full_name ??
    session?.user.user_metadata?.name ??
    'Add your name';

  const handleChoosePhoto = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert(
        'Photo Error',
        'Unable to select a photo. Please try again.',
      );
    }
  };

  const handleTakePhoto = async () => {
    try {
      const permission =
        await ImagePicker.getCameraPermissionsAsync();

      let granted = permission.granted;

      if (!granted && permission.canAskAgain) {
        const requested =
          await ImagePicker.requestCameraPermissionsAsync();

        granted = requested.granted;
      }

      if (!granted) {
        Alert.alert(
          'Camera Permission Needed',
          'Allow camera access in your phone settings to take a profile photo.',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Open Settings',
              onPress: () => Linking.openSettings(),
            },
          ],
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert(
        'Camera Error',
        'Unable to take a photo. Please try again.',
      );
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              Alert.alert(
                'Log Out Failed',
                error instanceof Error
                  ? error.message
                  : 'Please try again.',
              );
            }
          },
        },
      ],
    );
  };

  const handleNotifications = () => {
    Alert.alert(
      'Booking Reminders',
      'TutorHub sends local reminders for your tutoring bookings. Allow notifications in your phone settings to receive them.',
    );
  };

  const handleSecurity = () => {
    Alert.alert(
      'Account Security',
      'Your TutorHub account uses Supabase authentication. Always keep your password private.',
    );
  };

  const InfoRow = ({
    label,
    value,
    icon,
  }: {
    label: string;
    value: string;
    icon: string;
  }) => (
    <View style={styles.infoRow}>
      <View style={styles.rowIcon}>
        <Text style={styles.rowIconText}>{icon}</Text>
      </View>
      <View style={styles.infoContent}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value}</Text>
      </View>
    </View>
  );

  const SettingRow = ({
    title,
    description,
    icon,
    onPress,
  }: {
    title: string;
    description: string;
    icon: string;
    onPress: () => void;
  }) => (
    <Pressable
      style={({ pressed }) => [
        styles.settingRow,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.rowIcon}>
        <Text style={styles.rowIconText}>{icon}</Text>
      </View>
      <View style={styles.infoContent}>
        <Text style={styles.rowValue}>{title}</Text>
        <Text style={styles.rowDescription}>{description}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.banner}>
        <View style={styles.brandMark}>
          <Text style={styles.brandIcon}>✦</Text>
        </View>
        <Text style={styles.brandName}>TutorHub</Text>
        <Text style={styles.bannerSubtitle}>
          Your learning journey, your profile
        </Text>
      </View>

      <View style={styles.profileHeader}>
        <View style={styles.avatarBorder}>
          {photoUri ? (
            <Image
              source={{ uri: photoUri }}
              style={styles.avatarImage}
            />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarInitial}>
                {email.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
        </View>

        <Text style={styles.profileName}>{fullName}</Text>
        <Text style={styles.profileEmail}>{email}</Text>

        <View style={styles.photoActions}>
          <Pressable
            style={({ pressed }) => [
              styles.primaryPhotoButton,
              pressed && styles.pressed,
            ]}
            onPress={handleChoosePhoto}
          >
            <Text style={styles.primaryPhotoButtonText}>
              {photoUri ? 'Change Photo' : 'Choose Photo'}
            </Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.secondaryPhotoButton,
              pressed && styles.pressed,
            ]}
            onPress={handleTakePhoto}
          >
            <Text style={styles.secondaryPhotoButtonText}>
              Take Photo
            </Text>
          </Pressable>
        </View>
      </View>

    <View style={styles.sections}>
  <View
    style={[
      styles.infoColumns,
      isWideScreen && styles.infoColumnsWide,
    ]}
  >
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>
        Basic Information
      </Text>

          <View style={styles.sectionCard}>
            <InfoRow
              label="Full Name"
              value={String(fullName)}
              icon="U"
            />
            <View style={styles.separator} />
            <InfoRow
              label="Email Address"
              value={email}
              icon="@"
            />
            <View style={styles.separator} />
            <InfoRow
              label="Profile Photo"
              value={photoUri ? 'Photo selected' : 'No photo selected'}
              icon="P"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            System Settings
          </Text>

          <View style={styles.sectionCard}>
            <SettingRow
              title="Notifications"
              description="Booking reminders and alerts"
              icon="N"
              onPress={handleNotifications}
            />
            <View style={styles.separator} />
            <SettingRow
              title="Account Security"
              description="Keep your account protected"
              icon="S"
              onPress={handleSecurity}
            />
          </View>
        </View>
      </View>

        <Pressable
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.pressed,
          ]}
          onPress={handleLogout}
        >
          <Text style={styles.logoutIcon}>↪</Text>
          <Text style={styles.logoutButtonText}>Log Out</Text>
        </Pressable>

        <Text style={styles.footer}>
          TutorHub • Your learning companion
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    infoColumns: {
    flexDirection: 'column',
    gap: 24,
  },
  infoColumnsWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 24,
  },
  screen: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  banner: {
    height: 155,
    backgroundColor: '#DCE5F5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
  },
  brandMark: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: '#3157A4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },
  brandIcon: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
  },
  brandName: {
    color: '#244681',
    fontSize: 23,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  bannerSubtitle: {
    color: '#536A8C',
    fontSize: 12,
    marginTop: 5,
  },
  profileHeader: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: -48,
  },
  avatarBorder: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 5,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    elevation: 3,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8EEFA',
  },
  avatarInitial: {
    color: '#3157A4',
    fontSize: 36,
    fontWeight: 'bold',
  },
  profileName: {
    color: '#263548',
    fontSize: 25,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 14,
  },
  profileEmail: {
    color: '#667085',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 5,
  },
  photoActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 18,
    marginBottom: 28,
  },
  primaryPhotoButton: {
    backgroundColor: '#3157A4',
    borderRadius: 22,
    paddingVertical: 11,
    paddingHorizontal: 18,
  },
  primaryPhotoButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  secondaryPhotoButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5DFF5',
    borderRadius: 22,
    paddingVertical: 11,
    paddingHorizontal: 18,
  },
  secondaryPhotoButtonText: {
    color: '#3157A4',
    fontSize: 13,
    fontWeight: '600',
  },
  sections: {
    paddingHorizontal: 18,
    gap: 24,
  },
    section: {
    gap: 11,
    flex: 1,
    minWidth: 0,
  },
  sectionTitle: {
    color: '#263548',
    fontSize: 19,
    fontWeight: '700',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E7EF',
    paddingHorizontal: 15,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  rowIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#E8EEFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowIconText: {
    color: '#3157A4',
    fontSize: 17,
    fontWeight: '700',
  },
  infoContent: {
    flex: 1,
    gap: 4,
  },
  rowLabel: {
    color: '#667085',
    fontSize: 12,
  },
  rowValue: {
    color: '#263548',
    fontSize: 14,
    fontWeight: '600',
  },
  rowDescription: {
    color: '#667085',
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#EDF0F5',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 15,
  },
  chevron: {
    color: '#3157A4',
    fontSize: 27,
    marginLeft: 4,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0C7C4',
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 2,
  },
  logoutIcon: {
    color: '#D92D20',
    fontSize: 20,
    fontWeight: 'bold',
  },
  logoutButtonText: {
    color: '#D92D20',
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    color: '#98A2B3',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 2,
  },
  pressed: {
    opacity: 0.75,
  },
});
