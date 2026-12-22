

import {
  Alert,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { signOut } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import { useProfileStore } from '../store/profileStore';


export default function ProfileScreen() {
  const { session } = useAuth();

const photoUri = useProfileStore((state) => state.photoUri);
const setPhotoUri = useProfileStore((state) => state.setPhotoUri);

const handleChoosePhoto = async () => {
  try {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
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

    if (!result.canceled) {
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
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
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
    ]);
  };

  return (
    
<View style={styles.container}>
  <View style={styles.avatar}>
    {photoUri ? (
      <Image source={{ uri: photoUri }} style={styles.avatarImage} />
    ) : (
      <Text style={styles.avatarPlaceholder}>TH</Text>
    )}
  </View>

  <Text style={styles.title}>My Profile</Text>

<Pressable
  style={styles.photoButton}
  onPress={handleChoosePhoto}
>
  <Text style={styles.photoButtonText}>
    {photoUri ? 'Change Photo' : 'Choose Photo'}
  </Text>
</Pressable>


<Pressable
  style={styles.photoButton}
  onPress={handleTakePhoto}
>
  <Text style={styles.photoButtonText}>Take Photo</Text>
</Pressable>


      <Text style={styles.message}>
        {session?.user.email ?? 'No email available'}
      </Text>

      <Pressable
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutButtonText}>Log Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({


  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#E8EEFA',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#D5DFF5',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3157A4',
  },
  photoButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#E8EEFA',
    marginBottom: 20,
  },
  photoButtonText: {
    color: '#3157A4',
    fontSize: 14,
    fontWeight: '600',
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F5F7FB',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3157A4',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: '#667085',
    textAlign: 'center',
    marginBottom: 24,
  },
  logoutButton: {
    backgroundColor: '#D92D20',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
